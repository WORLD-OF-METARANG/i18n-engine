<!-- METARANG-7LANG-HEADER-START -->
<!-- METARANG-DOC-REV: 2026-12-20T20:34:06Z | 8276ab61f370 -->
<div itemscope itemtype="https://schema.org/SoftwareSourceCode">
  <meta itemprop="name" content="WORLD-OF-METARANG / i18n-engine" />
  <meta itemprop="codeRepository" content="https://github.com/WORLD-OF-METARANG/i18n-engine" />
  <meta itemprop="programmingLanguage" content="Node.js 22 ESM, TypeScript Declarations, JSON, SVG" />
  <meta itemprop="license" content="https://www.gnu.org/licenses/agpl-3.0" />
  <meta itemprop="version" content="AUDIT-v2026.12.19-R3" />
  <meta itemprop="inLanguage" content="en-US" />
</div>

![Audit Version](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-audit-version.svg) ![40-Repo Readiness](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-stability.svg) ![8 Operational Flows](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-operational-flows.svg)

**Official Languages (7/7):** [English](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/README.md) · [فارسی](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/docs/i18n/README.fa.md) · [العربية](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/docs/i18n/README.ar.md) · [Русский](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/docs/i18n/README.ru.md) · [简体中文](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/docs/i18n/README.zh.md) · [Türkçe](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/docs/i18n/README.tr.md) · [日本語](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/docs/i18n/README.ja.md)

> **Architectural Role (`ui-ux-design-systems` · `REPO-024`):** Canonical 7-language localization registry (`fa-IR` RTL baseline + `en-US`, `ar-SA`, `ru-RU`, `zh-CN`, `tr-TR`, `ja-JP`), deterministic key-parity synchronizer, SHA-256 contract manifest engine (`bundle_sha256`), and SVG flag asset repository for the 40-repository **WORLD-OF-METARANG** ecosystem.
<!-- METARANG-7LANG-HEADER-END -->

# WORLD-OF-METARANG / `i18n-engine` (`REPO-024`)

Official **7-Language Localization Registry, Deterministic Key-Parity Synchronizer & Cryptographic Manifest Engine** (`@world-of-metarang/i18n-engine@1.1.0`, `GNU AGPL-3.0-only`) for the 40-repository **WORLD-OF-METARANG** open-source 3D parallel world metaverse. Built on zero-dependency **Node.js 22 ESM**, it governs `1,819` synchronized translation keys across all 7 official locales with **Persian (`fa-IR`, RTL)** locked as the primary reference baseline (`default_locale: "fa"`) and verified `100%` byte-for-byte `bundle_sha256` parity across `shared-contracts` and `shared-sdk`.

---

## 1. Architectural Role & 4D Governance Taxonomy

`WORLD-OF-METARANG/i18n-engine` (`REPO-024`) is the single source of truth for multilingual UI copy, locale metadata (`bcp47`, `dir`, `flag`, `isDefault`), and cryptographic bundle digests (`SHA-256`) consumed across MetaRang's web frontends (`web-nextjs`, `app-reactjs`, `sso-web`, `admin-panel`, `shop-3d-web`, `faqhub-web`), contract mesh (`shared-contracts`, `shared-sdk`), and governance engine (`audit-engine`). Every metric below is verified against baseline commit `6ad6bca3cdce71ce09eab2c80c6aa106544b5541` (`AUDIT-v2026.12.19-R3`).

| Governance Dimension | Verified Ground-Truth Value | Evidence Source |
| :--- | :--- | :--- |
| **Repository ID & Slug** | `REPO-024` · `WORLD-OF-METARANG/i18n-engine` | `audit-engine/catalog/index-40-repos.json` |
| **Package & Version** | `@world-of-metarang/i18n-engine@1.1.0` (`AGPL-3.0-only`, ESM) | `package.json`, `LICENSE` |
| **Science Branch** | `ui-ux-design-systems` (`stage4-ui-i18n`, Wave `MR-README-02-WAVE2`) | `technical-analysis.json` (`2.3.0`) |
| **Execution Plane** | `AI-Governance-Specs` · `npm-package-and-contract-registry` | `package.json`, `scripts/sync-i18n-keys.mjs` |
| **Criticality & Readiness** | `Tier-1-Mission-Critical` · **`89%`** (`AUDIT-v2026.12.19-R3`) | `FORENSIC_DOSSIER.md` |
| **Baseline Commit SHA** | `6ad6bca3cdce71ce09eab2c80c6aa106544b5541` (`origin/main`) | `git rev-parse origin/main` |
| **Codebase Footprint** | `293` tracked files (`272` SVGs = `1.84 MB`, `7` JSON dicts = `678.9 KB`, `0` `.pyc`) · `313` script/config/workflow LOC (`339` total code LOC) | Deterministic Git + AST scan |
| **Symbols & Tests** | **`11`** indexed symbols · **`2`** `node:test` parity tests in **`1`** test file (`26` LOC, `100%` pass) | `i18n-engine.symbols.json` |
| **Atomic-Lock Peers** | `shared-contracts`, `shared-sdk`, `ui-ux`, `web-nextjs`, `app-reactjs`, `sso-web`, `admin-panel`, `shop-3d-web`, `faqhub-web`, `audit-engine`, `ci-actions` | Cross-repo contract audit |

---

## 2. Cross-Repository Architecture & Data-Flow Diagrams

### 2.1 Localization Contract Propagation Flowchart

```mermaid
flowchart LR
    REG["registry/locales.json<br/>(7 Locales · fa-IR RTL Default)"] --> SYNC["scripts/sync-i18n-keys.mjs<br/>(Key Parity + SHA-256)"]
    DICT["lang/{fa,en,ar,ru,zh,tr,ja}.json<br/>(1,819 Synchronized Keys Each)"] --> SYNC
    FLAGS["flags/*.svg<br/>(7 Active Registry Flags)"] --> SYNC
    SYNC --> DIST["dist/i18n-manifest.json<br/>dist/index.mjs + dist/index.d.ts"]
    DIST -->|"bundle_sha256:<br/>dce100d2e74e3609..."| SC["WORLD-OF-METARANG/shared-contracts<br/>i18n/locales-manifest.json"]
    SC -->|"sync-contracts.mjs"| SDK["WORLD-OF-METARANG/shared-sdk<br/>src/i18n/locales.ts"]
    SDK --> FE["6 Web Frontends<br/>web-nextjs · app-reactjs · sso-web<br/>admin-panel · shop-3d-web · faqhub-web"]
    REG --> UI["WORLD-OF-METARANG/ui-ux<br/>RTL/LTR & 7-Locale Typography"]
    REG --> AUD["WORLD-OF-METARANG/audit-engine<br/>7-Language README Governance"]
```

### 2.2 Deterministic Key-Parity & Contract Sync Sequence

```mermaid
sequenceDiagram
    autonumber
    participant Dev as Contributor / Agent
    participant I18N as i18n-engine (sync-i18n-keys.mjs)
    participant Test as node:test (i18n-parity.test.mjs)
    participant SC as shared-contracts (locales-manifest.json)
    participant SDK as shared-sdk (src/i18n/locales.ts)
    participant CI as ci-actions@v2 (4 Hard Gates)

    Dev->>I18N: Update lang/*.json or registry/locales.json
    Dev->>I18N: npm run build (validate 7 locales, 1,819 keys, zero empty key "")
    I18N->>I18N: Compute per-locale SHA-256 & bundle_sha256
    I18N-->>Dev: Emit dist/i18n-manifest.json, dist/index.mjs, dist/index.d.ts
    Dev->>Test: npm test && npm run lint (--check)
    Test-->>Dev: 2/2 parity & RTL/LTR assertions PASS
    Dev->>SC: Sync bundle_sha256 to i18n/locales-manifest.json
    SC->>SDK: Regenerate src/i18n/locales.ts via sync-contracts.mjs
    Dev->>CI: Open PR (Task-UID + Citizen-ID + DCO -s)
    CI-->>Dev: governance + auto-ci + security-gate + ai-spec-gate PASS
```

---

## 3. Codebase Anatomy & Complete Exported Symbols Table

### 3.1 Repository Tree
- `registry/locales.json` (`71` LOC) — Authoritative 7-locale descriptor registry (`schema_version: "1.1.0"`, `default_locale: "fa"`, BCP-47 tags, `rtl`/`ltr` directionality, and SVG flag paths).
- `lang/{fa,en,ar,ru,zh,tr,ja}.json` (`1,819` keys each, `678.9 KB` combined) — Flat numeric-key JSON translation dictionaries (`"1"`–`"1929"`, zero empty key `""`, zero raw JSON duplicate keys, strict LF endings).
- `scripts/sync-i18n-keys.mjs` (`149` LOC) — Zero-dependency Node.js 22 ESM parity validator, SHA-256 manifest builder, and `--check` drift gate.
- `dist/i18n-manifest.json`, `dist/index.mjs` (`113` LOC), `dist/index.d.ts` (`30` LOC) — Auto-generated ESM package runtime, TypeScript declarations, and cryptographic hash manifest.
- `flags/*.svg` (`272` files, `1.84 MB`) — Flag icons (`7` active registry flags: `ir.svg`, `gb.svg`, `arab.svg`, `ru.svg`, `cn.svg`, `tr.svg`, `jp.svg`; `265` unreferenced legacy SVGs tracked for cleanup under `MR-I18N-05`).
- `tests/i18n-parity.test.mjs` (`26` LOC) — Built-in `node:test` parity and RTL/LTR directionality test suite.
- `.github/workflows/metarang-core.yml` (`61` LOC) & `.github/CODEOWNERS` (`35` LOC) — `ci-actions@v2` caller workflow and `@hosseinqadiri` code ownership policy.

### 3.2 Complete Indexed Symbols Table (`code-graph/snapshots/repos/i18n-engine.symbols.json`)

| Symbol Name | Kind | Exported | File & Line | Signature / Role |
| :--- | :--- | :---: | :--- | :--- |
| `I18N_MANIFEST` | `const` | Yes | `dist/index.mjs:6` | Frozen manifest object (`schema_version`, `bundle_sha256`, `locales[]`) |
| `SUPPORTED_LOCALES` | `const` | Yes | `dist/index.mjs:99` | `Object.freeze(["fa", "en", "ar", "ru", "zh", "tr", "ja"])` |
| `RTL_LOCALES` | `const` | Yes | `dist/index.mjs:100` | `Object.freeze(["fa", "ar"])` |
| `isRtlLocale` | `function` | Yes | `dist/index.mjs:105` | `(code: string): boolean` — Classifies `fa`/`ar` as RTL |
| `loadLocaleDictionary` | `function` | Yes | `dist/index.mjs:108` | `(code: LocaleCode): Record<string, string>` — Loads validated `lang/<code>.json` |
| `LocaleCode` | `type` | Yes | `dist/index.d.ts:1` | `"fa" \| "en" \| "ar" \| "ru" \| "zh" \| "tr" \| "ja"` |
| `LocaleManifestEntry` | `interface` | Yes | `dist/index.d.ts:2` | Per-locale descriptor with `bcp47`, `dir`, `flag`, `keyCount`, `sha256` |
| `I18nManifest` | `interface` | Yes | `dist/index.d.ts:14` | Root manifest contract (`bundle_sha256`, `total_locales`, `locales[]`) |
| `LOCALE_FILES` | `const` | Internal | `scripts/sync-i18n-keys.mjs:9` | Frozen map of 7 locale codes to `lang/*.json` paths |
| `sha256Hex` | `function` | Internal | `scripts/sync-i18n-keys.mjs:19` | `(s: string): string` — Deterministic UTF-8 SHA-256 hex digest |
| `MetaRang Unified Governance & CI` | `workflow` | CI | `.github/workflows/metarang-core.yml:1` | Unified `ci-actions@v2` governance, auto-CI, security & AI spec gates |

---

## 4. Contracts, SHA-256 Parity Matrix & Usage Snippet

### 4.1 Verified 3-Repo Cryptographic Parity Matrix (`bundle_sha256 = dce100d2e74e3609a89bb7e4de4b044de8bc044cde9c78950c698ea9f91b06f9`)

Every locale digest below is verified **100% identical** across `i18n-engine/dist/i18n-manifest.json`, `shared-contracts/i18n/locales-manifest.json`, and `shared-sdk/src/i18n/locales.ts`:

| Code | BCP-47 | Language | Native Name | Dir | Default | Flag Asset | Keys | Verified SHA-256 Digest |
| :---: | :---: | :--- | :--- | :---: | :---: | :--- | :---: | :--- |
| `fa` | `fa-IR` | Persian | فارسی | **RTL** | **Yes** | `flags/ir.svg` | `1,819` | `5a15534b574d107817e48adf4497d05f0c5dd407d141e84349d415df3c141738` |
| `en` | `en-US` | English | English | LTR | No | `flags/gb.svg` | `1,819` | `5870d8bd04d149865d73f830be0c26aa65519da1fd9b97cd2156b2b4d1d53e5d` |
| `ar` | `ar-SA` | Arabic | العربية | **RTL** | No | `flags/arab.svg` | `1,819` | `90cc31a3238e6d0d4b8f1c16c45a7c793198a1280898328826bb274f02b2baa3` |
| `ru` | `ru-RU` | Russian | Русский | LTR | No | `flags/ru.svg` | `1,819` | `d0d1aac5c2af076f0840e20481d711ef4a541f6aad3c996384633d9750f44825` |
| `zh` | `zh-CN` | Chinese (Simplified) | 简体中文 | LTR | No | `flags/cn.svg` | `1,819` | `fd921d439c6de4c0dea06dfdb2e2aa59a7a29fe0d4f0a63c768c9dc2a7451ac9` |
| `tr` | `tr-TR` | Turkish | Türkçe | LTR | No | `flags/tr.svg` | `1,819` | `4a4492edc69cf019d40c0e7a8d887bd0b2c20f51cef3a64a71ed2b161e44e3bf` |
| `ja` | `ja-JP` | Japanese | 日本語 | LTR | No | `flags/jp.svg` | `1,819` | `bcb605a2612fc8d018be11d5aea7dac347098470c87614af527e2f91ff17a585` |

### 4.2 ESM Package Subpath Exports & Usage Snippet

```javascript
import {
  I18N_MANIFEST,
  SUPPORTED_LOCALES,
  isRtlLocale,
  loadLocaleDictionary,
} from "@world-of-metarang/i18n-engine";

// Primary baseline: Persian (fa-IR, RTL)
const locale = "fa";
const dir = isRtlLocale(locale) ? "rtl" : "ltr"; // "rtl"
const dict = loadLocaleDictionary(locale);

console.log({
  locales: SUPPORTED_LOCALES.length,          // 7
  keysPerLocale: I18N_MANIFEST.key_count_per_locale, // 1819
  bundleSha256: I18N_MANIFEST.bundle_sha256,  // dce100d2e74e3609...
  dir,
  sampleLoginLabel: dict["1"],
});
```

> **Forensic Security Advisory (`SEC-I18N-01` / `PERF-I18N-01`):** Until `MR-I18N-01` and `MR-I18N-04` land, always validate user-supplied locale strings against `SUPPORTED_LOCALES.includes(code)` before invoking `loadLocaleDictionary(code)` (preventing prototype-chain lookup like `"constructor"`), and cache loaded dictionaries in server/SSR runtimes rather than calling `loadLocaleDictionary` per request.

---

## 5. Exact Install, Sync, Build & Test Commands

`i18n-engine` has **zero external npm runtime dependencies** and runs natively on **Node.js `>= 22.0.0`**:

```bash
# 1. Verify Node.js version (>= 22.0.0)
node -v

# 2. Validate key parity and manifest SHA-256 without mutating dist/
npm run lint
npm run typecheck

# 3. Rebuild dist/i18n-manifest.json, dist/index.mjs, and dist/index.d.ts
npm run build

# 4. Run built-in Node.js parity & RTL/LTR test suite
npm test
```

---

## 6. Environment & Runtime Configuration Matrix

| Parameter / Export | Value / Requirement | Scope | Notes |
| :--- | :--- | :--- | :--- |
| **Node.js Runtime** | `>= 22.0.0` (`"type": "module"`) | Build / Test / Server | Uses `node:crypto`, `node:fs`, `node:path`, `node:url`, `node:test` |
| **Environment Variables** | None required (`0` runtime env vars) | All | Pure deterministic filesystem/JSON package; zero secrets |
| **Package Entrypoint `.`** | `./dist/index.mjs` + `./dist/index.d.ts` | ESM Consumers | Generated by `scripts/sync-i18n-keys.mjs` |
| **Subpath `./manifest`** | `./dist/i18n-manifest.json` | Contract Auditors | Consumed by `shared-contracts` & `shared-sdk` |
| **Subpath `./locales`** | `./registry/locales.json` | Tooling / `audit-engine` | Master 7-locale descriptor registry |
| **Default Locale Baseline** | `fa` (`fa-IR`, `dir="rtl"`, `isDefault: true`) | Platform-wide | Aligned with MetaRang Dark Mode + RTL Persian baseline |

---

## 7. Zero-Override 4-Gate `ci-actions@v2` Governance

Every Pull Request against `main` or `staging` is governed by `.github/workflows/metarang-core.yml` invoking `WORLD-OF-METARANG/ci-actions@v2`:

1. **`governance` (`reusable-pr-governance.yml@v2`):** Enforces Conventional Commit PR title, `Task-UID`, `Citizen-ID`, DCO `Signed-off-by` commits (`git commit -s`), linked issue closure, and checked DCO/License boxes.
2. **`auto-ci` (`reusable-auto-ci.yml@v2`):** Runs JSON syntax validation, `npm run lint`, and `npm test` (`tests/i18n-parity.test.mjs`).
3. **`security-gate` (`reusable-security-gate.yml@v2`):** Enforces Gitleaks secret scanning, Semgrep SAST, Trivy dependency checks, strict LF endings, and 40-char Commit SHA pinning with zero inline scanner bypasses.
4. **`ai-spec-gate` (`reusable-ai-spec-gate.yml@v2`):** Verifies PR acceptance criteria, bilingual `docs/tasks/<TASK-UID>/README.md`, and 7-language parity against the linked repository sub-issue.

> **Tracked Baseline CI Remediation (`MR-I18N-02`):** `origin/main`'s `.github/workflows/metarang-core.yml:37` currently sets `ai-spec-gate.needs: [governance]` without `security-gate` and grants broad top-level write permissions; tracked for zero-disruption hardening in `WORLD-OF-METARANG/task-hub`.

---

## 8. `task-hub` Issue-First Workflow, XP Attribution & Governance Vaults

All contributions follow the **WORLD-OF-METARANG** single-point-of-entry issue-first workflow:

1. Resolve or open a tracked issue in `WORLD-OF-METARANG/task-hub` (under Epic `#97` / Wave Hub `#101` for `MR-README-02-WAVE2`) and link the per-repository sub-issue (`WORLD-OF-METARANG/i18n-engine#<num>`) via GitHub's native Sub-Issues API **before** pushing any branch.
2. Commit every change with DCO sign-off (`git commit -s`), include bilingual handoff documentation in `docs/tasks/<TASK-UID>/README.md`, and populate the 4-section bilingual PR template (`Task-UID`, `Citizen-ID`, `Parent Hub Issue`, `Closes WORLD-OF-METARANG/i18n-engine#<num>`).
3. Verified contributions automatically accrue **XP Equity** in the `WORLD-OF-METARANG/task-hub` international open-source resume ledger.

### Synchronized 5-Vault Governance Links (`AUDIT-v2026.12.19-R3`)
- **Vault 1 (`audit-engine`):** `catalog/ui-ux-design-systems/i18n-engine/FORENSIC_DOSSIER.md` & `technical-analysis.json` (`schema_version: 2.3.0`)
- **Vault 2 (`code-graph`):** `snapshots/repos/i18n-engine.symbols.json`
- **Vault 3 (`repo-topology`):** `topology/agents-guides/i18n-engine.GEMINI.md`
- **Vault 4 (`executive-specs`):** `architecture/dossiers/ui-ux-design-systems/i18n-engine-charter.md`
- **Vault 5 (`metarang-media`):** `geo-dossiers/i18n-engine.md`

---

<!-- METARANG-GOV-GRAPH:START -->
## Live Governance, Cross-Repo Topology & Master Sheet Graph

![GOV-STAGE-11](https://img.shields.io/badge/Governance-PR_%E2%86%92_main_(ci--actions%40v2)-10b981)

- **Canonical Role & Layer:** `i18n-engine` · `backend` / `backend-distributed` (`ci_profile: i18n-json`) — 7-locale canonical localization dictionary & SHA-256 integrity bundle engine | موتور ترجمه ۷زبانه و بسته یکپارچگی SHA-256 واژگان متارنگ
- **GOV-STAGE-11 Delivery Route:** Direct governance-gated `PR -> main` (`dokploy_stage_enabled: false`)
- **Governance Control Plane:** [`.github`](https://github.com/WORLD-OF-METARANG/.github) · [`task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) · [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) · [`repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) · [`code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) · [`audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) · [`ai-mcp-server`](https://github.com/WORLD-OF-METARANG/ai-mcp-server) · [`github-bale-router`](https://github.com/WORLD-OF-METARANG/github-bale-router) · [`core-algorithms`](https://github.com/WORLD-OF-METARANG/core-algorithms) · [Living Constitution `v2.3.0`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/constitution/governance-constitution.json)
- **Upstream Providers:** [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions)
- **Downstream Consumers (`LOCKSTEP` Peers):** None (independent leaf/control-plane node)
- **Cataloged Core Algorithms (`GOV-ALGO-10`):** [`ALG-MFL-07`](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/scripts/sync-i18n-keys.mjs#L19-L21) (sha256Hex) · [Central Registry](https://github.com/WORLD-OF-METARANG/core-algorithms/blob/main/catalog/algorithms-registry.json)
- **Live 10-Tab Master Google Sheet (Public Commenter Deep-Links):** [1. `Discussions_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1003#gid=1003) · [2. `Repo_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=0#gid=0) · [3. `Issues_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1002#gid=1002) · [4. `Dashboard_Summary`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1001#gid=1001) · [5. `Repo_Readmes_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=656180027#gid=656180027) · [6. `Org_Audit_Snapshots`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1005#gid=1005) · [7. `Contributors_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=483767247#gid=483767247) · [8. `Forensic_Bugs_Tracker`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=491700838#gid=491700838) · [9. `Historical_Tasks_Catalog`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=25717900#gid=25717900) · [10. `Core_Algorithms_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1804485187#gid=1804485187)
<!-- METARANG-GOV-GRAPH:END -->
