---
name: garden-engine-implementer
description: Quartz v5.2.2 engine implementation workflow for garden.hevel.ca. Use when modifying quartz-engine/quartz.config.yaml, building local plugins in quartz-engine/plugins/, updating Cyber Monk glassmorphism SCSS, editing SEO/GEO JSON-LD in Head.tsx, or previewing locally with --serve.
---

# Garden Engine Implementer (Quartz v5.2.2)

Standardized engineering harness for [`quartz-engine/`](file:///c:/Users/Hevel/Lab/Mobile/BRAND/Garden/quartz-engine).

---

## 1. Engine Architecture & Configuration
- **Engine:** Quartz v5.2.2 (`Node >= 22`, ESM, Preact) located in `quartz-engine/`.
- **Configuration:** [`quartz-engine/quartz.config.yaml`](file:///c:/Users/Hevel/Lab/Mobile/BRAND/Garden/quartz-engine/quartz.config.yaml) controls site metadata, typography (`Fira Code`, `Inter`), theme colors, `ignorePatterns`, plugin declarations, and `layout` slots/groups (`toolbar`, `byPageType`).
- **Asset & Markdown Standards:**
  - `publishAssets: referenced` (only bundle assets referenced in published notes).
  - Obsidian Reading View parity (`strictLineBreaks: false`), native `.canvas` rendering (`@quartz-community/canvas-page`), and `.base` database support (`@quartz-community/bases-page`).

---

## 2. Local Plugin Development (`quartz-engine/plugins/`)
Custom UI and behavior extensions live as local ESM packages under `quartz-engine/plugins/<plugin-name>/`:
- Each plugin requires:
  - `package.json` with `"type": "module"`, `"exports"`, and `"quartz"` manifest (`name`, `displayName`, `category: "component"`, `quartzVersion: ">=5.0.0"`, `components`).
  - `index.js` exporting the Preact component (with optional `.beforeDOMLoaded`, `.afterDOMLoaded`, and `.css`).
- Register the plugin in `quartz-engine/quartz.config.yaml` using `source: "./plugins/<plugin-name>"`.
- **Windows Symlink Note:** [`quartz-engine/quartz/plugins/loader/gitLoader.ts`](file:///c:/Users/Hevel/Lab/Mobile/BRAND/Garden/quartz-engine/quartz/plugins/loader/gitLoader.ts) includes a `cpSync` fallback when Windows `symlinkSync` hits `EPERM`. If editing a local plugin, clear `.quartz/plugins/<plugin-name>` if needed or rebuild cleanly.
- **Linux CI Compatibility:** Never commit platform-specific native binaries (like `@napi-rs/simple-git-win32-x64-msvc`) to `quartz-engine/package.json` `dependencies`; `.github/workflows/deploy.yml` runs on `ubuntu-latest`.

---

## 3. Protected Features & Aesthetic Invariants
Every engine or CSS change MUST preserve these four protected features:
1. **Cyber Monk Glassmorphism ([`custom.scss`](file:///c:/Users/Hevel/Lab/Mobile/BRAND/Garden/quartz-engine/quartz/styles/custom.scss)):** `border-radius: 0px !important`, translucent `--glass-background`, `--glass-border`, and `--glow-color`.
2. **Bilingual Toggle ([`plugins/language-toggle/index.js`](file:///c:/Users/Hevel/Lab/Mobile/BRAND/Garden/quartz-engine/plugins/language-toggle/index.js)):** Clean `EN / FR` toggle in the left `toolbar` group (`priority: 38`), suppressing Google Translate banners and binding on both `nav` and `render` events.
3. **SEO / GEO JSON-LD ([`Head.tsx`](file:///c:/Users/Hevel/Lab/Mobile/BRAND/Garden/quartz-engine/quartz/components/Head.tsx)):** Structured Schema.org graphs (`WebSite`, `ProfilePage`, `Person` for Jason G., `TechArticle`) and `llms.txt` parity.
4. **Ecosystem Footer & Lead Capture:** Persistent footer links (`Hevel`, `Pinterest`, `Instagram`, `YouTube`, `TikTok`) and newsletter capture (`https://www.hevel.ca/api/newsletter`, `group: 'hevel'`).

---

## 4. Verification & Local Preview
- **Build Gate (Mandatory before commit):**
  ```powershell
  cd quartz-engine
  node ./quartz/bootstrap-cli.mjs build
  ```
- **Local Browser Preview (Windows):**
  Start `node ./quartz/bootstrap-cli.mjs build --serve` inside `quartz-engine/` with `BypassSandbox: true` and `IsDaemon: true` so `http://localhost:8080/` is reachable from the user's browser.
