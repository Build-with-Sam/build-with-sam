---
title: AI Agents for Automated YouTube Publishing
headline: Finished videos go from raw file to published, with metadata, thumbnail and schedule, without the team touching each step.
summary: Specialised AI agents, built and configured with Claude Code on the open-source Hermes Agent framework, that generate metadata, create thumbnails, schedule and publish every finished video to YouTube.
tier: client
category: operations-reporting
industry: Content production team
order: 6
stack: [Claude Code, Hermes Agent, YouTube API, AI agent development, Self-hosted infrastructure]
problem: Every finished video still needed uploading, scheduling, titles, descriptions, tags and a custom thumbnail before it could go live.
result: Publishing became an automated hand-off. A finished video goes in and a published, fully described YouTube video comes out.
cover:
  src: /images/work/hermes-orchestration.webp
  alt: Agent orchestration view with Metadata, Thumbnail and Scheduler agents feeding a YouTube Publisher agent.
trace:
  - { label: Footage received, detail: Finished video enters the pipeline }
  - { label: Metadata agent, detail: Title, description, tags and chapters generated }
  - { label: Thumbnail agent, detail: Custom thumbnail created }
  - { label: Scheduler agent, detail: Publish time set }
  - { label: Publisher agent, detail: Uploaded, metadata applied, published }
evidence:
  - src: /images/work/hermes-orchestration.webp
    alt: Hermes Agent orchestration with four specialised agents and their roles.
    caption: Each agent owns one responsibility in the publishing pipeline. Confidentiality-safe representation.
  - src: /images/work/hermes-run-log.webp
    alt: Agent run log with timestamps from footage received to pipeline completed, next to a published YouTube preview.
    caption: Execution log of a completed run, stage by stage. Representative visual.
  - src: /images/work/hermes-pipeline.webp
    alt: Six-step publishing flow from raw footage to published.
    caption: End-to-end flow from raw footage to a live video.
faq:
  - q: Did you build Hermes Agent?
    a: No. Hermes Agent is an open-source, self-hosted agent framework by Nous Research. I used Claude Code to build and configure the specific agents for this client's pipeline.
  - q: Does it only work for YouTube?
    a: This engagement was scoped to YouTube. The same agent architecture could extend to other platforms.
  - q: Does it need its own server?
    a: Hermes runs on your infrastructure, from a small VPS to an existing server, depending on volume.
cta: Repetitive publishing or admin work?
---

## The problem

The client's content team produced video regularly, but each finished video still needed several manual steps before going live: upload and scheduling, titles, descriptions and tags, and a custom thumbnail.

The goal wasn't to automate one upload; it was to have agents reliably carry every finished video through the whole publishing process.

## The system

I used Claude Code to build and configure specialised agents on Hermes Agent, an open-source, self-hosted autonomous agent framework. Each agent owns one part of the job:

- **Metadata agent:** titles, descriptions, tags and chapters.
- **Thumbnail agent:** a custom thumbnail for each video.
- **Scheduler agent:** the publishing schedule.
- **YouTube publisher:** upload, apply metadata, publish.

Separating responsibilities keeps the pipeline understandable and lets each stage succeed or fail on its own.

## The result

A finished video goes in, and a published YouTube video with metadata and a generated thumbnail comes out, without the team coordinating each step by hand.
