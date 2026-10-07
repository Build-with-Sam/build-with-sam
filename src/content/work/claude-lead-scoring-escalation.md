---
title: Claude Lead Scoring with Human Escalation
headline: New leads are scored, answered and written to the CRM automatically. People only hear about the ones that need a decision.
summary: An n8n workflow that sends each new lead to Claude for scoring against defined criteria, drafts personalised follow-up, writes the result into GoHighLevel, and escalates exceptions by email and SMS with the exact issue to resolve.
tier: sanitized
category: crm-lead-capture
industry: Marketing team handling inbound leads
order: 4
stack: [n8n, Claude API, GoHighLevel API, Webhooks, Email, SMS]
problem: Every lead was scored by hand, every follow-up email written from scratch, and scores, tags and status had to be kept in sync in the CRM manually.
result: A direct path from new lead to AI score, drafted follow-up and CRM update, with human attention reserved for cases outside the rules.
cover:
  src: /images/work/lead-scoring-output.webp
  alt: Claude lead scoring output with a score of 87, reasoning and an email draft, next to escalation notifications by email and SMS.
trace:
  - { label: New lead, detail: Webhook receives the lead details }
  - { label: Claude scores, detail: Criteria applied, reasoning written, follow-up drafted }
  - { label: CRM updated, detail: Score, tags and status written to GoHighLevel }
  - { label: Exception check, detail: Anything outside the criteria is flagged }
  - { label: Escalation, detail: Email + SMS with lead details, current tag and the exact issue }
evidence:
  - src: /images/work/lead-scoring-output.webp
    alt: Claude configuration, lead score and email draft, plus escalation email and SMS.
    caption: AI output and the escalation path side by side. Synthetic lead data; confidentiality-safe representation of the delivered system.
  - src: /images/work/lead-scoring-crm.webp
    alt: GoHighLevel contact with lead score 87, qualified status, AI-qualified tag and pipeline stage.
    caption: The resulting GoHighLevel record with score, tags, custom fields and pipeline stage. Synthetic data.
faq:
  - q: Does every lead need a human review?
    a: No. Only leads outside the defined criteria trigger a notification; everything else is scored, drafted and updated automatically.
  - q: How does a person know something needs attention?
    a: They get an email and SMS with the lead's details, current GoHighLevel tag and the specific issue, so there's no dashboard to watch.
  - q: Does it only work with GoHighLevel?
    a: The scoring and escalation logic isn't tied to GoHighLevel. Another CRM needs its own integration and testing.
cta: Drowning in leads to score by hand?
---

## The problem

Marketing teams handling lead generation, outreach and CRM updates can end up scoring every lead by hand, writing near-identical follow-ups from the same details, and keeping scores, tags and status consistent across tools manually.

## The approach

One orchestration layer connects qualification, communication and CRM state. n8n carries each lead from the incoming webhook through Claude-based qualification and personalised email drafting, then writes the result back into GoHighLevel.

The key design decision is the **escalation boundary**. Routine leads continue on the automated path. Exceptions trigger a focused email and text containing the lead's details, current tag and the exact issue that needs a human decision.

## Two paths

**Automated path:** score against defined criteria → draft personalised follow-up → write the result to GoHighLevel.

**Escalation path:** detect a case outside the criteria → notify by email and SMS immediately → include everything needed to decide.

## The result

A working end-to-end path where the human role is focused on the decisions automation can't safely make within its rules, rather than monitoring and processing the whole queue.

*Shown as a sanitized rebuild: the logic is the delivered system's, the data is synthetic.*
