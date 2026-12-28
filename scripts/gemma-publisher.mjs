#!/usr/bin/env node

/**
 * Shared Garden Publisher for garden.hevel.ca (Quartz v5.2.2)
 * Used by both the always-warm Gemma 4 e2b daemon and the `garden-publisher` skill.
 *
 * Modes:
 *   --audit-only    Scan notes for missing YAML frontmatter, publish:true, and BRAND/Garden/ prefixes
 *   --sync-only     Sync published notes & assets into quartz-engine/content and run local build gate
 *   --check-deploy  Check latest GitHub Actions workflow run status on `main`
 *   (default)       Full end-to-end: audit -> sync -> build gate -> git commit -> git push origin main
 */

import { execSync } from "child_process"
import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const GARDEN_ROOT = path.resolve(__dirname, "..")
const ENGINE_ROOT = path.resolve(GARDEN_ROOT, "quartz-engine")
const CONTENT_ROOT = path.resolve(ENGINE_ROOT, "content")

const args = new Set(process.argv.slice(2))
const AUDIT_ONLY = args.has("--audit-only")
const SYNC_ONLY = args.has("--sync-only") || args.has("--build-only")
const CHECK_DEPLOY = args.has("--check-deploy")

const EXCLUDE_DIRS = new Set([
  ".git",
  ".github",
  ".obsidian",
  ".agents",
  ".gemini",
  "node_modules",
  "quartz-engine",
  "scripts",
  "skills",
  ".quartz-cache",
])

const SKIP_ROOT_FILES = new Set([
  "AGENTS.md",
  "CONTEXT.md",
  "garden_snippets.md",
  ".gitignore",
  ".gitattributes",
  "Deploy-Garden.ps1",
  "Push-To-Main.ps1",
  "sync_diagnostics.txt",
])

function scanFiles() {
  const files = []
  function walk(dir, relBase = "") {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (EXCLUDE_DIRS.has(entry.name)) continue
      if (!relBase && SKIP_ROOT_FILES.has(entry.name)) continue
      const fullPath = path.join(dir, entry.name)
      const relPath = relBase ? path.join(relBase, entry.name) : entry.name
      if (entry.isDirectory()) {
        walk(fullPath, relPath)
      } else if (entry.isFile()) {
        files.push({ fullPath, relPath })
      }
    }
  }
  walk(GARDEN_ROOT)
  return files
}

function auditNotes(files) {
  const issues = []
  for (const { fullPath, relPath } of files) {
    if (!relPath.endsWith(".md")) continue
    const text = fs.readFileSync(fullPath, "utf8")
    const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/)
    if (!m) {
      issues.push({ file: relPath, issue: "Missing YAML frontmatter" })
      continue
    }
    const fm = m[1]
    if (!/^\s*publish\s*:\s*true\s*$/m.test(fm)) {
      issues.push({ file: relPath, issue: "Unpublished (missing publish: true)" })
      continue
    }
    if (/BRAND\/Garden\//.test(text)) {
      issues.push({ file: relPath, issue: "Contains BRAND/Garden/ prefix in wikilink or cover" })
    }
  }
  if (issues.length > 0) {
    console.log("⚠ [Garden Publisher] Audit findings:")
    for (const item of issues) {
      console.log(`  - ${item.file}: ${item.issue}`)
    }
  } else {
    console.log("✓ [Garden Publisher] Audit passed: 0 YAML or prefix issues.")
  }
  return issues
}

function syncContent(files) {
  fs.rmSync(CONTENT_ROOT, { recursive: true, force: true })
  fs.mkdirSync(CONTENT_ROOT, { recursive: true })

  let publishedCount = 0
  for (const { fullPath, relPath } of files) {
    if (relPath.endsWith(".md")) {
      const text = fs.readFileSync(fullPath, "utf8")
      const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/)
      if (!m || !/^\s*publish\s*:\s*true\s*$/m.test(m[1])) continue
      publishedCount++
    }
    const destPath = path.join(CONTENT_ROOT, relPath)
    fs.mkdirSync(path.dirname(destPath), { recursive: true })
    fs.copyFileSync(fullPath, destPath)
  }

  const homePath = path.join(CONTENT_ROOT, "Home.md")
  const indexPath = path.join(CONTENT_ROOT, "index.md")
  if (fs.existsSync(homePath)) {
    fs.renameSync(homePath, indexPath)
  }

  console.log(`✓ [Garden Publisher] Synchronized ${publishedCount} published notes into quartz-engine/content.`)
}

function runBuild() {
  console.log("⚙ [Garden Publisher] Executing Quartz v5.2.2 build verification gate...")
  try {
    execSync("node ./quartz/bootstrap-cli.mjs build", {
      cwd: ENGINE_ROOT,
      stdio: "inherit",
    })
    console.log("✓ [Garden Publisher] Local build passed with 0 errors.")
    return true
  } catch (err) {
    console.error("❌ [Garden Publisher] Build gate failed! Aborting git publish.", err.message)
    return false
  }
}

function publishGit() {
  console.log("🚀 [Garden Publisher] Checking git working tree...")
  const status = execSync("git status --porcelain", { cwd: GARDEN_ROOT }).toString()
  if (!status.trim()) {
    console.log("✨ [Garden Publisher] No modified notes. Workspace is up-to-date.")
    return
  }

  const timestamp = new Date().toISOString().replace("T", " ").substring(0, 19)
  const commitMsg = `feat(garden): autonomous publication (${timestamp})`

  execSync("git add -A", { cwd: GARDEN_ROOT, stdio: "inherit" })
  execSync(`git commit -m "${commitMsg}"`, { cwd: GARDEN_ROOT, stdio: "inherit" })
  execSync("git push origin main", { cwd: GARDEN_ROOT, stdio: "inherit" })
  console.log("✓ [Garden Publisher] Successfully pushed changes to origin/main.")
}

async function checkDeploy() {
  const res = await fetch(
    "https://api.github.com/repos/Eendekst/hevel-digital-garden/actions/runs?branch=main&per_page=1",
    { headers: { "User-Agent": "hevel-garden-publisher" } },
  )
  const data = await res.json()
  const run = data.workflow_runs?.[0]
  if (!run) {
    console.log("No GitHub Actions runs found for main.")
    return
  }
  console.log(
    JSON.stringify(
      {
        id: run.id,
        sha: run.head_sha?.slice(0, 7),
        status: run.status,
        conclusion: run.conclusion,
        url: run.html_url,
      },
      null,
      2,
    ),
  )
}

async function main() {
  if (CHECK_DEPLOY) {
    await checkDeploy()
    return
  }

  const files = scanFiles()
  auditNotes(files)
  if (AUDIT_ONLY) return

  syncContent(files)
  const ok = runBuild()
  if (!ok) process.exit(1)

  if (!SYNC_ONLY) {
    publishGit()
    await checkDeploy()
  }
}

main().catch((err) => {
  console.error("Fatal publisher error:", err)
  process.exit(1)
})
