---
title: AI Recruiting Automation with Voice Outreach
headline: Candidates move from first call to booked interview automatically, and recruiters only step in where judgement is needed.
summary: A Claude-powered recruiting workflow connecting AI voice outreach (Retell), SMS follow-up (Twilio), qualification, interview scheduling and ATS synchronisation through n8n, with state tracking, retries and duplicate prevention.
tier: client
category: ai-receptionist
industry: Recruiting / staffing
order: 3
featured: true
stack: [Claude API, n8n, Retell AI, Twilio, Supabase, PostgreSQL, ATS API, Webhooks]
problem: Recruiters ran outreach, follow-ups, qualification and scheduling one candidate at a time, exposed to duplicate contacts, missed follow-ups and failures nobody noticed.
result: A reusable recruiting workflow where routine outreach, qualification, follow-up and status updates run on their own, and recruiters manage exceptions and decisions.
cover:
  src: /images/work/recruiting-workflow.webp
  alt: End-to-end recruiting workflow from candidate selection through AI voice outreach, Claude qualification, SMS follow-up, interview scheduling and ATS update.
trace:
  - { label: Candidate selected, detail: New or active candidates enter from the ATS }
  - { label: AI voice call, detail: Retell AI calls the candidate and captures responses }
  - { label: Claude qualifies, detail: Responses scored against criteria; next step decided }
  - { label: SMS follow-up, detail: Twilio sends reminders, details and two-way messages }
  - { label: Interview booked, detail: Calendar availability moves qualified candidates forward }
  - { label: ATS updated, detail: Status and outcomes synced; recruiters notified at key events }
evidence:
  - src: /images/work/recruiting-workflow.webp
    alt: Six-stage recruiting workflow with qualified and not-qualified branches.
    caption: The six-stage candidate journey, including the not-qualified branch that archives cleanly instead of dropping candidates. Confidentiality-safe visual.
  - src: /images/work/recruiting-architecture.webp
    alt: System architecture with Retell and Twilio channels, n8n orchestrator, Claude decision logic, Supabase state and ATS.
    caption: Architecture. n8n orchestrates; Claude decides; Supabase holds workflow state so no candidate is contacted twice. Confidentiality-safe visual.
faq:
  - q: What happens if a call or message fails?
    a: Retries and failure handling are built in, so a failed call, SMS or API request is caught and retried instead of silently dropping the candidate.
  - q: How does it avoid contacting the same candidate twice?
    a: Workflow state lives in Supabase/PostgreSQL. The system always knows where each candidate is, and duplicate prevention stops re-entry into outreach.
  - q: Does the ATS update itself?
    a: Yes. Qualification and scheduling outcomes are written back automatically, so recruiters see current status without manual entry.
cta: Want calls like these handled for your business?
---

## The problem

Recruiters were managing the pipeline one candidate at a time. Outreach, follow-ups, qualification and scheduling were all manual, which meant heavy recruiter workload, duplicate contacts, missed follow-ups, and campaigns that could break partway through without anyone noticing.

## The approach

The important part wasn't connecting the tools; it was designing for the messy parts of a real campaign. n8n coordinates the workflow and Claude handles qualification and decision logic. Supabase/PostgreSQL tracks exactly where each candidate is, and external services handle voice, SMS, scheduling, ATS sync and recruiter notifications.

The workflow understands each candidate's state, prevents duplicate outreach, respects opt-outs, and recovers from failed calls, messages or API requests instead of silently losing people.

## How it runs

1. **Candidate selected:** new or active candidates are pulled from the ATS.
2. **AI voice outreach:** Retell AI places the call and captures responses.
3. **AI qualification:** Claude evaluates answers and determines the next step.
4. **SMS follow-up:** Twilio sends reminders, extra information and two-way messages.
5. **Interview scheduling:** calendar availability moves qualified candidates forward.
6. **ATS and recruiter update:** outcomes sync back and key events trigger notifications.

## The result

Candidates progress from first contact through qualification and scheduling automatically. Recruiters manage exceptions and decisions, not every step, and the process stays observable through workflow state, notifications, retries and ATS sync.

**Why it matters for voice AI:** this is the same production pattern behind an AI receptionist: a voice agent that talks naturally, a model that decides, and a backend that books, logs and notifies reliably.
