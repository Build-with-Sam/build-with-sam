"""
Sync the Systems Library from the Google Sheet.

    python scripts/sync-library.py            # fetch sheet, write JSON, download missing images
    python scripts/sync-library.py --force    # re-download every image
    python scripts/sync-library.py --offline  # use _source/workflows-sheet.xlsx

Reads the public sheet (tabs "Workflows" and "Claude Code"), drops the
student-facing columns, writes src/data/library.json and saves each diagram /
code / run image to public/library/ as WebP (via ffmpeg, if installed).

Per-item overrides (e.g. marking an n8n community template) live in
src/data/library-overrides.json and are merged on every sync.
Only the Python standard library is used.
"""
import json
import re
import shutil
import subprocess
import sys
import http.cookiejar
import urllib.request
import xml.etree.ElementTree as ET
import zipfile
from io import BytesIO
from pathlib import Path

SHEET_ID = "1r243laFq8fdgg1xHSU6TOTkGBCYQW400BIQ7xj4eNbw"
ROOT = Path(__file__).resolve().parent.parent
OUT_JSON = ROOT / "src" / "data" / "library.json"
OVERRIDES = ROOT / "src" / "data" / "library-overrides.json"
IMG_DIR = ROOT / "public" / "library"
OPENER = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(http.cookiejar.CookieJar()))
OPENER.addheaders = [("User-Agent", "Mozilla/5.0 (build-with-sam library sync)")]
NS = {"m": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}

CATEGORY = {
    "AI Receptionist": "ai-receptionist",
    "CRM Lead Capture": "crm-lead-capture",
    "E-commerce Support": "ecommerce",
    "E-commerce Leads": "ecommerce",
    "Inventory": "inventory",
    "Follow-up & Tracking": "follow-up-tracking",
    "Reporting": "operations-reporting",
}


LOCAL_XLSX = ROOT / "_source" / "workflows-sheet.xlsx"


def fetch_xlsx() -> zipfile.ZipFile:
    """Download the sheet; fall back to the local copy in _source/ if Google refuses."""
    if "--offline" in sys.argv:
        return zipfile.ZipFile(LOCAL_XLSX)
    try:
        data = _download_xlsx()
        LOCAL_XLSX.parent.mkdir(exist_ok=True)
        LOCAL_XLSX.write_bytes(data)
        return zipfile.ZipFile(BytesIO(data))
    except Exception as exc:  # network error, 401 from Google, etc.
        print(f"Sheet download failed ({exc}); using {LOCAL_XLSX.relative_to(ROOT)}")
        return zipfile.ZipFile(LOCAL_XLSX)


def _download_xlsx() -> bytes:
    url = f"https://docs.google.com/spreadsheets/d/{SHEET_ID}/export?format=xlsx"
    with OPENER.open(url, timeout=60) as r:
        return r.read()


def read_tabs(z: zipfile.ZipFile) -> dict:
    shared = []
    if "xl/sharedStrings.xml" in z.namelist():
        for si in ET.fromstring(z.read("xl/sharedStrings.xml")).findall("m:si", NS):
            shared.append("".join(t.text or "" for t in si.iter(f"{{{NS['m']}}}t")))
    names = [s.get("name") for s in ET.fromstring(z.read("xl/workbook.xml")).find("m:sheets", NS)]
    tabs = {}
    for i, name in enumerate(names, 1):
        root = ET.fromstring(z.read(f"xl/worksheets/sheet{i}.xml"))
        rows = []
        for row in root.iter(f"{{{NS['m']}}}row"):
            cells = {}
            for c in row.findall("m:c", NS):
                col = re.match(r"[A-Z]+", c.get("r")).group(0)
                v, f = c.find("m:v", NS), c.find("m:f", NS)
                if c.get("t") == "s" and v is not None:
                    val = shared[int(v.text)]
                else:
                    val = (v.text or "") if v is not None else ""
                cells[col] = {"value": val.strip(), "formula": f.text if f is not None else ""}
            rows.append(cells)
        tabs[name] = rows
    return tabs


def drive_id(formula: str):
    m = re.search(r"id=([\w-]+)", formula or "") or re.search(r"/d/([\w-]+)", formula or "")
    return m.group(1) if m else None


def split_flow(text: str) -> list:
    parts = re.split(r"\s*(?:->|→)\s*", text)
    return [p.strip().rstrip(".") for p in parts if p.strip()]


def split_tools(text: str) -> list:
    return [t.strip() for t in text.split(",") if t.strip()]


def slugify(text: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")[:60]


def save_image(file_id: str, name: str, force: bool):
    if not file_id:
        return None
    IMG_DIR.mkdir(parents=True, exist_ok=True)
    webp = IMG_DIR / f"{name}.webp"
    png = IMG_DIR / f"{name}.png"
    if not force and (webp.exists() or png.exists()):
        return f"/library/{webp.name if webp.exists() else png.name}"
    url = f"https://drive.google.com/thumbnail?id={file_id}&sz=w1800"
    with OPENER.open(url, timeout=60) as r:
        png.write_bytes(r.read())
    if shutil.which("ffmpeg"):
        subprocess.run(
            ["ffmpeg", "-v", "error", "-y", "-i", str(png), "-c:v", "libwebp", "-quality", "82", str(webp)],
            check=True,
        )
        png.unlink()
        return f"/library/{webp.name}"
    return f"/library/{png.name}"


def main():
    force = "--force" in sys.argv
    tabs = read_tabs(fetch_xlsx())
    overrides = json.loads(OVERRIDES.read_text(encoding="utf-8")) if OVERRIDES.exists() else {}
    items = []

    for row in tabs["Workflows"][1:]:
        code = row.get("A", {}).get("value", "")
        if not code.startswith("WF-"):
            continue
        g = lambda col: row.get(col, {}).get("value", "")
        img_id = drive_id(row.get("J", {}).get("value", "")) or drive_id(row.get("C", {}).get("formula", ""))
        title = g("D")
        items.append({
            "id": f"{code.lower()}-{slugify(title)}",
            "code": code,
            "kind": "n8n",
            "category": CATEGORY.get(g("B"), slugify(g("B"))),
            "title": title,
            "problem": g("E"),
            "flow": split_flow(g("F")),
            "flowText": g("F"),
            "tools": split_tools(g("G")),
            "origin": "own",
            "images": {"diagram": save_image(img_id, code.lower(), force)},
        })

    for row in tabs["Claude Code"][1:]:
        code = row.get("A", {}).get("value", "")
        if not code.startswith("CC-"):
            continue
        g = lambda col: row.get(col, {}).get("value", "")
        f = lambda col: row.get(col, {}).get("formula", "")
        title = g("C")
        items.append({
            "id": f"{code.lower()}-{slugify(title)}",
            "code": code,
            "kind": "claude-code",
            "category": CATEGORY.get(g("B"), slugify(g("B"))),
            "title": title,
            "problem": g("G"),
            "flow": split_flow(g("H")),
            "flowText": g("H"),
            "claudeRole": g("I"),
            "tools": split_tools(g("J")),
            "related": [c.strip() for c in g("M").split(",") if c.strip()],
            "origin": "own",
            "images": {
                "diagram": save_image(drive_id(f("D")), f"{code.lower()}-diagram", force),
                "code": save_image(drive_id(f("E")), f"{code.lower()}-code", force),
                "run": save_image(drive_id(f("F")), f"{code.lower()}-run", force),
            },
        })

    for item in items:
        item.update(overrides.get(item["code"], {}))

    OUT_JSON.parent.mkdir(parents=True, exist_ok=True)
    OUT_JSON.write_text(json.dumps(items, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"Wrote {len(items)} items to {OUT_JSON.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
