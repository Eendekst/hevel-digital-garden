---
name: garden-publisher
description: End-to-end publishing workflow for garden.hevel.ca (Quartz v5.2.2). Use when publishing new or modified Obsidian notes, auditing YAML frontmatter and wikilinks, running the local Quartz build gate via scripts/gemma-publisher.mjs, pushing to main, and verifying GitHub Actions deployment.
---

# Garden Publisher (`garden.hevel.ca`)

Standardized publishing harness for **Hevel's Digital Garden** (`c:\Users\Hevel\Lab\Mobile\BRAND\Garden`).

---

## 1. Pre-Publish Audit & Auto-Fix Policy
Before syncing or building, inspect `git status -s` and run the shared audit:
```powershell
node scripts/gemma-publisher.mjs --audit-only
```

- **Auto-fix safe mechanical issues:**
  - Update `modified: YYYY-MM-DD` in YAML frontmatter on any edited `.md` note to the current local date.
  - Strip any `BRAND/Garden/` vault path prefix from `[[wikilinks]]` and `cover:` frontmatter (e.g., `[[BRAND/Garden/Assets/...]]` → `[[Assets/...]]`).
  - Ensure `Home.md` retains `- Home` in `aliases:` so `[[Home]]` links resolve after `Home.md` is mapped to `index.md`.
- **Pause and ask the user** before editing if a note has:
  - A semantic broken link to a deleted or moved note (e.g., `Projects/Project Library` or `Officiel/`).
  - Missing `publish: true` on a newly requested note (confirm intent before adding `publish: true`).

---

## 2. Shared Sync & Local Build Gate
Never push directly without a clean local Quartz v5.2.2 build. Run the shared publisher script in `--sync-only` mode:
```powershell
node scripts/gemma-publisher.mjs --sync-only
```
This script:
1. Excludes `.agents`, `.gemini`, `.git`, `.github`, `.obsidian`, `node_modules`, `quartz-engine`, `scripts`, and non-garden docs (`AGENTS.md`, `CONTEXT.md`, `garden_snippets.md`).
2. Filters `.md` files to include **only** notes with `publish: true` in YAML frontmatter.
3. Maps `Home.md` → `index.md`.
4. Executes `node ./quartz/bootstrap-cli.mjs build` inside `quartz-engine/`.

Verify the build exits with code `0`, zero layout warnings, and no unexpected unresolved links (`node ./quartz/bootstrap-cli.mjs build --verbose` if diagnosing links).

---

## 3. Git Commit, Push & CI Verification
1. Stage the modified/new notes and `quartz-engine/content/` (excluding any untracked private folders).
2. Commit with a semantic message (`feat(garden): ...` or `fix(garden): ...`).
3. Push to `origin main` (outside sandbox if `.git/index.lock` or network requires `BypassSandbox: true`; authentication uses Windows Credential Manager for `https://github.com/Eendekst/hevel-digital-garden.git`).
4. Monitor the GitHub Actions workflow run until completion (`status: completed`, `conclusion: success`):
   ```powershell
   node scripts/gemma-publisher.mjs --check-deploy
   ```
   If `status` is `in_progress` or `queued`, schedule a short timer (`schedule`) rather than polling in a loop.

---

## 4. Autonomous Daemon Mode
To run the full end-to-end pipeline (audit → sync → build gate → commit → push → deploy check) in one pass:
```powershell
node scripts/gemma-publisher.mjs
```
