---
title: "Stack Officiel"
publish: true
created: 2026-12-24
modified: 2026-12-24
author: Jason
description: "The official digital stack powering Hevel: Obsidian as the sovereign knowledge core, an always-warm local AI daemon, Google Antigravity, Gemini Agent, and Tailscale."
tags: [sovereign-tech, ai, obsidian, architecture]
aliases:
  - "Official Development Stack"
  - "Official Stack"
type: stack
---

# The Official Hevel Stack
___
Building a sovereign, AI-augmented operation requires 

* **separating where knowledge lives** ([OBSIDIAN](https://obsidian.md/))
* **how background automation runs** ([OLLAMA](https://ollama.com/))
* **where deep engineering happens** ([ANTIGRAVITY](https://antigravity.google/))
* **how real-world cloud tasks execute** ([GEMINI](https://gemini.google.com/app))
* **how devices connect securely** ([TAILSCALE](https://tailscale.com/))

The official Hevel stack is composed of five tightly integrated layers:

---

## 1. Obsidian — The Knowledge & Command Core

[[Obsidian/Obsidian note|Obsidian]] is the single source of truth for the entire operation. Every project, research dossier, and architectural decision lives as local-first Markdown files enriched with structured [[Obsidian/YAML|YAML]] frontmatter forming a living [[Obsidian/digital brain|second brain]].

- **Software Development:** Specs, architecture logs, and implementation plans live right beside the codebase.
- **Administration:** Operational checklists, SOPs, and recurring workflows are tracked as queryable notes.
- **Scientific Research:** Literature notes, structured extractions, and empirical observations stay interconnected.
- **Journalism:** Briefings, dossiers, and publication drafts flow directly from vault notes to public channels.
- **Brand Conception:** Positioning, voice guidelines, and creative assets are curated in one unified graph.

---

## 2. Local Daemon — A "Freeway" to Always-Warm AI

An always-warm [[AI/Local Daemon|Local Daemon]] is an AI that runs quietly in the background of your device, keeping lightweight language and embedding models active in memory over a local API endpoint.

- **Zero-Friction Inference:** Background scripts, note classifiers, and autonomous publishing pipelines run locally via Ollama models without cloud rate limits or cold-start delays.
- **Continuous Embeddings:** Local embedding models stay available to index vault changes into semantic vectors, unloading gracefully whenever system RAM is needed by heavier applications.
*Embedding models are a family of AI models that act as librarians and archivists other models. You cannot query them, they're mute.*

## 3. Google Antigravity — The Agentic Development Workspace

[Google Antigravity](https://antigravity.google/) is the agentic IDE layer where ideas inside the Obsidian vault are turned into working software, automations, and published systems.

- **[[AI/Agentic AI|Agentic AI]] Execution:** Autonomous agents plan multi-step edits, run verification gates, and ship changes with full workspace awareness.
- **[[Obsidian/Agentic Harness & AI Context|Agentic Harness]] Flexibility:** Custom skills, workspace rules, and MCP integrations adapt the harness to each domain—from web engineering and SEO/GEO optimization to vault curation and research.
- **AI-Assisted Development:** Rapid prompt iteration, live architectural discussions, and interactive UI workflows accelerate delivery without sacrificing code quality or sovereignty.

---

## 4. Gemini Agent — Real-World Grounding & Cloud Orchestration

While local agents excel inside the filesystem and codebase, [Gemini Agent](https://gemini.google/overview/agent/) serves as the real-world [[AI/JARVIS|JARVIS]] layer—natively connected to Google's cloud ecosystem (Calendar, Gmail, Maps, Tasks, and Drive).

Instead of reinventing cloud integrations from scratch, Gemini Agent handles daily communication, scheduling, and real-world information gathering. To bridge the gap between the local Obsidian vault and cloud execution, local IDE agents and the cloud assistant exchange context through a **Shared Cloud Bridge (Google Drive)**—visualized in [[Hevel/Agentic Trio.canvas|Agentic Trio]].

> I am well aware that this layer is not consistent with my data sovereignty principles, however, Gemini Agent  is set up as an **External Tool** in our system. Since Gemini Agent's only communication bridge with my local system is a cloud google drive folder that doesn't live in my vault, Gemini Agent is completely dependable to this setup, and,  a simple add-on for free front tier intelligence.

### Why Use Gemini Agent as the Main Personal Assistant?
- **Native Cloud Grounding:** Direct access to emails, calendar events, maps, and tasks without brittle custom OAuth glue.
- **Clean Separation of Concerns:** Local IDE agents focus on deep engineering, vault context, and operations; the cloud assistant handles real-time personal logistics.
- **Shared Bridge Pattern:** Both worlds stay synchronized through structured handoffs in a shared Drive folder, keeping the local vault sovereign while remaining connected to the real world.

---

## 5. Tailscale — The Sovereign Mesh Security Layer

[Tailscale](https://tailscale.com) forms the encrypted peer-to-peer mesh network connecting workstations, servers, and mobile devices over WireGuard. It keeps local endpoints, private dashboards, and development environments accessible across devices without exposing services to the public internet.
