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

---

<!-- METARANG-GOV-GRAPH:START -->
## Live Governance Graph & Agent Preflight (`v2.3.0`)
- **Preflight CLI:** `python3 ../task-hub/scripts/metarang_preflight.py --repos i18n-engine --format markdown --live-leases`
- **Edge MCP Tool:** `metarang_get_live_governance_context({ "repos": ["i18n-engine"] })`
- **Living Constitution:** [`governance-constitution.json`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/constitution/governance-constitution.json) (`v2.3.0` · `AE-MOD-01`, `AE-HC-02`, `GOV-STAGE-11`, `GOV-RCA-12`)
- **GOV-STAGE-11 Branch Rule:** Non-Dokploy repository (`dokploy_stage_enabled: false`): open DCO-signed PRs directly against `main` with `ci-actions@v2` gates.
- **Upstream Providers:** `ci-actions` · **Downstream `LOCKSTEP` Consumers:** None
- **Cataloged `ALG-*` Guards (`CG-ALGO-01`):** `ALG-MFL-07` ([registry](https://github.com/WORLD-OF-METARANG/core-algorithms/blob/main/catalog/algorithms-registry.json))
- **Local Verification Commands:** `npm run typecheck` && `npm run lint` && `npm test`
- **Master Google Sheet (10 Live Commenter Tabs):** [Discussions_Queue](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1003#gid=1003) · [Repo_Registry](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=0#gid=0) · [Issues_Queue](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1002#gid=1002) · [Dashboard_Summary](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1001#gid=1001) · [Repo_Readmes_Master](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=656180027#gid=656180027) · [Org_Audit_Snapshots](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1005#gid=1005) · [Contributors_Master](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=483767247#gid=483767247) · [Forensic_Bugs_Tracker](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=491700838#gid=491700838) · [Historical_Tasks_Catalog](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=25717900#gid=25717900) · [Core_Algorithms_Registry](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1804485187#gid=1804485187)
<!-- METARANG-GOV-GRAPH:END -->
