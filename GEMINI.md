# GEMINI.md — Canonical AI Agent & Gemini CLI Context (`WORLD-OF-METARANG/i18n-engine`)

> **Audit Baseline:** `AUDIT-v2026.12.19-R3` · **Baseline SHA:** `6ad6bca3cdce71ce09eab2c80c6aa106544b5541`  
> **4D Taxonomy:** `REPO-024` · `ui-ux-design-systems` · `AI-Governance-Specs` · `Tier-1-Mission-Critical` · Readiness `89%`

## 1. Repository Role, Stack & Cross-Repo Topology
- **Repository:** `WORLD-OF-METARANG/i18n-engine` (`REPO-024`, `@world-of-metarang/i18n-engine@1.1.0`, `AGPL-3.0-only`)
- **Primary Stack:** Node.js 22 ESM (`scripts/sync-i18n-keys.mjs`), JSON Localization Registry (`registry/locales.json`), 7 Flat JSON Dictionaries (`lang/*.json`, `1,819` keys each), SVG Flag Assets (`flags/*.svg`)
- **Contract Parity Baseline:** `bundle_sha256: dce100d2e74e3609a89bb7e4de4b044de8bc044cde9c78950c698ea9f91b06f9` — verified `100%` byte-for-byte against `shared-contracts/i18n/locales-manifest.json` and `shared-sdk/src/i18n/locales.ts`.
- **Atomic-Lock Peers:** `shared-contracts`, `shared-sdk`, `ui-ux`, `web-nextjs`, `app-reactjs`, `sso-web`, `admin-panel`, `shop-3d-web`, `faqhub-web`, `audit-engine`, `ci-actions`.

## 2. Active Forensic Guardrails & Security Invariants (`AUDIT-v2026.12.19-R3`)
- **`SEC-I18N-01` (HIGH):** `SAFE_PATHS` in `scripts/sync-i18n-keys.mjs` / `dist/index.mjs` inherits `Object.prototype`; harden with `Object.create(null)` + `Object.hasOwn()` and validate against XSS/HTML/ICU drift.
- **`SEC-I18N-02` (HIGH):** `.github/workflows/metarang-core.yml` must enforce `ai-spec-gate.needs: [governance, security-gate]` and least-privilege job permissions; `.github/CODEOWNERS:11` references non-existent `/CODEOWNERS`.
- **`SEC-I18N-03` (HIGH):** `--check` must verify `dist/index.mjs` and `dist/index.d.ts` byte parity in addition to `dist/i18n-manifest.json`; decouple mutating `pretest`.
- **`SEC-I18N-04` (MEDIUM):** `265/272` flag SVGs (`1.83 MB`) are unreferenced and `flags/svg.svg` is a corrupted `1-byte` file.
- **`SEC-I18N-05` (MEDIUM):** Key `"1000"` (`"انتخاب کنید"`) is untranslated Persian across `en/ar/ru/zh/tr/ja`, and `lang/fa.json` has `29` untranslated English strings (`"1859"`..`"1895"`).
- **`PERF-I18N-01` (HIGH):** `loadLocaleDictionary()` performs uncached synchronous `fs.readFileSync()`, incompatible with browsers and Cloudflare Workers.

## 3. Mandatory Verification & Governance Workflow
- **No Direct Main Commits:** Every change requires an approved `WORLD-OF-METARANG/task-hub` `Task-UID`, DCO sign-off (`git commit -s`), valid `Citizen-ID`, and `Closes WORLD-OF-METARANG/i18n-engine#<issue>`.
- **Mandatory Local Verification Commands:**
  ```bash
  npm run lint
  npm run build
  npm test
  ```
- **Contract Sync Rule:** Any edit to `registry/locales.json` or `lang/*.json` changes `bundle_sha256` and MUST be synced atomically with `shared-contracts` (`i18n/locales-manifest.json`) and `shared-sdk` (`src/i18n/locales.ts`).
- **7-Language Parity & Task Handoff:** Keep root `README.md` synchronized with `docs/i18n/README.{fa,ar,ru,zh,tr,ja}.md` (`dir="rtl"` for `fa`/`ar`) and document deliverables in bilingual `docs/tasks/<TASK-UID>/README.md`.
