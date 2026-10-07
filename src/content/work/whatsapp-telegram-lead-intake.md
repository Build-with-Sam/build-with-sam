---
title: WhatsApp & Telegram Lead Intake
headline: Every WhatsApp and Telegram enquiry is screened, logged in GoHighLevel and handed to a person at the right moment.
summary: A webhook-driven n8n system that captures inbound WhatsApp and Telegram messages, asks the client's qualifying questions with an AI agent, creates or updates the GoHighLevel contact, applies tags and pipeline stage, and routes qualified leads to a human.
tier: client
category: crm-lead-capture
industry: Service business with messaging-first leads
order: 2
featured: true
stack: [n8n, GoHighLevel, OpenAI API, WhatsApp, Telegram, Webhooks, Error handling & retries]
problem: Each enquiry had to be read, entered into the CRM, tagged, staged and qualified by hand, so response time and qualification depended on who happened to pick up the message.
result: One consistent intake path. Contacts, tags and pipeline stages update automatically, and people only see leads that have already been screened.
cover:
  src: /images/work/intake-workflow.webp
  alt: Four-stage intake workflow. Capture from WhatsApp and Telegram, qualify with an AI agent, update GoHighLevel, route to a human.
trace:
  - { label: Message arrives, detail: WhatsApp or Telegram webhook triggers n8n }
  - { label: AI screening, detail: Agent asks the client's predefined qualifying questions }
  - { label: Decision, detail: Qualified or not qualified against the criteria }
  - { label: CRM updated, detail: Contact created or updated, tagged and staged in GoHighLevel }
  - { label: Human handoff, detail: Qualified lead routed and the team notified }
evidence:
  - src: /images/work/intake-workflow.webp
    alt: Capture, qualify, update CRM and route stages with an error-handling loop.
    caption: The intake path, with an error-handling and retry loop so messages aren't lost partway through. Representative visual.
  - src: /images/work/intake-conversation.webp
    alt: Example WhatsApp conversation where the AI agent asks about service, budget and timing, then marks the lead qualified.
    caption: The same questions every time, regardless of channel or who's on shift. Representative conversation.
  - src: /images/work/intake-pipeline.webp
    alt: GoHighLevel pipeline stages from New Lead to AI Qualified, Contacted, Qualified, Closed Won and Closed Lost.
    caption: Pipeline stages the workflow moves contacts through automatically.
faq:
  - q: Does the AI replace the salesperson?
    a: No. It handles the first exchange and the qualifying questions, then hands qualified leads to a person.
  - q: What if a message fails partway through?
    a: Error handling and retries are built in so a failed step doesn't silently lose the lead.
  - q: Can it work with other channels?
    a: The same webhook-based intake can extend to SMS, Instagram or Facebook Messenger while reusing the existing GoHighLevel routing.
cta: Leads arriving on WhatsApp? Let's talk.
---

## The problem

Leads were arriving through WhatsApp and Telegram, but intake wasn't connected end to end. Someone had to read every message, create or update the GoHighLevel contact, apply the right tags and pipeline stage, and ask the same qualifying questions over and over.

That slowed responses and made qualification depend on whoever happened to handle the conversation.

## The system

n8n is the orchestration layer connecting the messaging channels, qualification logic and GoHighLevel:

- **Capture:** inbound WhatsApp and Telegram messages enter through webhook-based routing.
- **Qualify:** an AI agent asks the client's predefined questions and evaluates the answers against their criteria.
- **Update:** the contact is created or updated, tagged and moved to the right pipeline stage.
- **Route:** qualified conversations are handed to a person with the context they need.

## Design principle

The person isn't removed from the process. The workflow removes repetitive intake and screening, so the human handoff happens at a more useful point in the conversation.

## The result

A consistent path from inbound message to human follow-up. Contacts are created and updated automatically, tags and stages are applied without manual handling, initial qualification happens before a lead reaches the team, and error handling keeps messages from disappearing.
