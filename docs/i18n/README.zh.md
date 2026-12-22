<!-- METARANG-7LANG-HEADER-START -->
<!-- METARANG-DOC-REV: 2026-12-20T20:34:06Z | 8276ab61f370 -->
<div dir="ltr" lang="zh-CN" itemscope itemtype="https://schema.org/SoftwareSourceCode">
  <meta itemprop="name" content="WORLD-OF-METARANG / i18n-engine" />
  <meta itemprop="codeRepository" content="https://github.com/WORLD-OF-METARANG/i18n-engine" />
  <meta itemprop="programmingLanguage" content="Node.js 22 ESM, TypeScript Declarations, JSON, SVG" />
  <meta itemprop="license" content="https://www.gnu.org/licenses/agpl-3.0" />
  <meta itemprop="version" content="AUDIT-v2026.12.19-R3" />
  <meta itemprop="inLanguage" content="zh-CN" />

![Audit Version](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-audit-version.svg) ![40-Repo Readiness](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-stability.svg) ![8 Operational Flows](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-operational-flows.svg)

**官方语言 (7/7):** [English](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/README.md) · [فارسی](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/docs/i18n/README.fa.md) · [العربية](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/docs/i18n/README.ar.md) · [Русский](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/docs/i18n/README.ru.md) · [简体中文](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/docs/i18n/README.zh.md) · [Türkçe](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/docs/i18n/README.tr.md) · [日本語](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/docs/i18n/README.ja.md)

> **架构角色 (`ui-ux-design-systems` · `REPO-024`)：** **Metarang 国际开源元宇宙**（`WORLD-OF-METARANG`）40 仓库生态的权威 7 语言本地化注册表（以 `fa-IR` RTL 为基准，并覆盖 `en-US`、`ar-SA`、`ru-RU`、`zh-CN`、`tr-TR`、`ja-JP`）、确定性键一致性同步器、`SHA-256` 契约清单引擎（`bundle_sha256`）与 SVG 国旗资产仓库。
<!-- METARANG-7LANG-HEADER-END -->

# WORLD-OF-METARANG / `i18n-engine` (`REPO-024`)

**Metarang 国际开源元宇宙**官方 **7 语言本地化注册表、确定性键一致性同步器与加密清单引擎**（`@world-of-metarang/i18n-engine@1.1.0`，`GNU AGPL-3.0-only`）。基于零外部运行时依赖的 **Node.js 22 ESM** 构建，统一管理全部 7 种官方语言中的 `1,819` 个同步翻译键，将 **波斯语（`fa-IR`，RTL）** 锁定为主默认基准语言（`default_locale: "fa"`），并与 `shared-contracts` 及 `shared-sdk` 保持 `100%` 逐字节一致的 `bundle_sha256` 哈希校验。

---

## 1. 架构角色与四维治理分类法 (4D Taxonomy)

`WORLD-OF-METARANG/i18n-engine` (`REPO-024`) 是 Metarang 六大 Web 前端（`web-nextjs`、`app-reactjs`、`sso-web`、`admin-panel`、`shop-3d-web`、`faqhub-web`）、契约网格（`shared-contracts`、`shared-sdk`）与治理审计引擎（`audit-engine`）的多语言 UI 文案、区域元数据（`bcp47`、`dir`、`flag`、`isDefault`）及 `SHA-256` 摘要的唯一事实来源。以下所有指标均针对基线提交 `6ad6bca3cdce71ce09eab2c80c6aa106544b5541`（`AUDIT-v2026.12.19-R3`）核验。

| 治理维度 | 核验真值 | 证据来源 |
| :--- | :--- | :--- |
| **仓库 ID 与标识** | `REPO-024` · `WORLD-OF-METARANG/i18n-engine` | `audit-engine/catalog/index-40-repos.json` |
| **包名与版本** | `@world-of-metarang/i18n-engine@1.1.0` (`AGPL-3.0-only`, ESM) | `package.json`, `LICENSE` |
| **科学分支** | `ui-ux-design-systems` (`stage4-ui-i18n`，波次 `MR-README-02-WAVE2`) | `technical-analysis.json` (`2.3.0`) |
| **执行平面** | `AI-Governance-Specs` · `npm-package-and-contract-registry` | `package.json`, `scripts/sync-i18n-keys.mjs` |
| **关键等级与就绪度** | `Tier-1-Mission-Critical` · **`89%`** (`AUDIT-v2026.12.19-R3`) | `FORENSIC_DOSSIER.md` |
| **基线提交 SHA** | `6ad6bca3cdce71ce09eab2c80c6aa106544b5541` (`origin/main`) | `git rev-parse origin/main` |
| **代码库规模** | `293` 个受控文件（`272` 个 SVG 计 `1.84 MB`、`7` 个 JSON 词典计 `678.9 KB`、`0` 个 `.pyc`）· `313` 行脚本/配置/工作流代码（总计 `339` 行代码） | 确定性 Git + AST 扫描 |
| **符号与测试** | **`11`** 个已索引符号 · **`1`** 个测试文件中的 **`2`** 项 `node:test` 断言（`26` 行，`100%` 通过） | `i18n-engine.symbols.json` |
| **原子锁对等仓库** | `shared-contracts`, `shared-sdk`, `ui-ux`, `web-nextjs`, `app-reactjs`, `sso-web`, `admin-panel`, `shop-3d-web`, `faqhub-web`, `audit-engine`, `ci-actions` | 跨仓库契约审计 |

---

## 2. 跨仓库架构与数据流图

### 2.1 本地化契约传播流程图

```mermaid
flowchart LR
    REG["registry/locales.json<br/>(7 种语言 · fa-IR RTL 默认基准)"] --> SYNC["scripts/sync-i18n-keys.mjs<br/>(键一致性校验 + SHA-256)"]
    DICT["lang/{fa,en,ar,ru,zh,tr,ja}.json<br/>(每种语言 1,819 个同步键)"] --> SYNC
    FLAGS["flags/*.svg<br/>(7 个注册表活跃国旗)"] --> SYNC
    SYNC --> DIST["dist/i18n-manifest.json<br/>dist/index.mjs + dist/index.d.ts"]
    DIST -->|"bundle_sha256:<br/>dce100d2e74e3609..."| SC["WORLD-OF-METARANG/shared-contracts<br/>i18n/locales-manifest.json"]
    SC -->|"sync-contracts.mjs"| SDK["WORLD-OF-METARANG/shared-sdk<br/>src/i18n/locales.ts"]
    SDK --> FE["6 大 Web 前端<br/>web-nextjs · app-reactjs · sso-web<br/>admin-panel · shop-3d-web · faqhub-web"]
    REG --> UI["WORLD-OF-METARANG/ui-ux<br/>7 语言排版与 RTL/LTR 规范"]
    REG --> AUD["WORLD-OF-METARANG/audit-engine<br/>7 语言 README 治理"]
```

### 2.2 确定性键一致性与契约同步时序图

```mermaid
sequenceDiagram
    autonumber
    participant Dev as 开发者 / AI 代理
    participant I18N as i18n-engine (sync-i18n-keys.mjs)
    participant Test as node:test (i18n-parity.test.mjs)
    participant SC as shared-contracts (locales-manifest.json)
    participant SDK as shared-sdk (src/i18n/locales.ts)
    participant CI as ci-actions@v2 (四重零妥协门禁)

    Dev->>I18N: 更新 lang/*.json 或 registry/locales.json
    Dev->>I18N: 执行 npm run build（校验 7 语言、1,819 键、禁止空键 ""）
    I18N->>I18N: 计算各语言 SHA-256 及总清单 bundle_sha256
    I18N-->>Dev: 输出 dist/i18n-manifest.json、dist/index.mjs 与 dist/index.d.ts
    Dev->>Test: 运行 npm test && npm run lint (--check)
    Test-->>Dev: 2/2 键一致性与 RTL/LTR 方向测试通过
    Dev->>SC: 将 bundle_sha256 同步至 i18n/locales-manifest.json
    SC->>SDK: 通过 sync-contracts.mjs 重新生成 src/i18n/locales.ts
    Dev->>CI: 提交 PR（Task-UID + Citizen-ID + DCO -s）
    CI-->>Dev: governance + auto-ci + security-gate + ai-spec-gate 全部通过
```

---

## 3. 代码库解剖与完整导出符号表

### 3.1 仓库目录结构
- `registry/locales.json`（`71` 行）— 权威 7 语言元数据注册表（`schema_version: "1.1.0"`、`default_locale: "fa"`、BCP-47 标签、`rtl`/`ltr` 方向及 SVG 国旗路径）。
- `lang/{fa,en,ar,ru,zh,tr,ja}.json`（各 `1,819` 键，合计 `678.9 KB`）— 扁平数字键 JSON 词典（`"1"`–`"1929"`，零空键 `""`，零原始重复键，严格 LF 换行）。
- `scripts/sync-i18n-keys.mjs`（`149` 行）— 零依赖 Node.js 22 ESM 键一致性校验器、SHA-256 清单生成器与 `--check` 漂移检测门禁。
- `dist/i18n-manifest.json`、`dist/index.mjs`（`113` 行）、`dist/index.d.ts`（`30` 行）— 自动生成的 ESM 运行时包、TypeScript 声明与哈希清单。
- `flags/*.svg`（`272` 个文件，`1.84 MB`）— 国旗图标（`7` 个活跃注册表图标：`ir.svg`、`gb.svg`、`arab.svg`、`ru.svg`、`cn.svg`、`tr.svg`、`jp.svg`；`265` 个未引用历史文件已纳入 `MR-I18N-05` 清理计划）。
- `tests/i18n-parity.test.mjs`（`26` 行）— 内置 `node:test` 键一致性与 RTL/LTR 方向测试套件。
- `.github/workflows/metarang-core.yml`（`61` 行）与 `.github/CODEOWNERS`（`35` 行）— `ci-actions@v2` 调用工作流与 `@hosseinqadiri` 代码所有权策略。

### 3.2 完整已索引符号表 (`code-graph/snapshots/repos/i18n-engine.symbols.json`)

| 符号名称 | 类型 | 导出 | 文件与行号 | 签名 / 职责 |
| :--- | :--- | :---: | :--- | :--- |
| `I18N_MANIFEST` | `const` | 是 | `dist/index.mjs:6` | 冻结清单对象（`schema_version`、`bundle_sha256`、`locales[]`） |
| `SUPPORTED_LOCALES` | `const` | 是 | `dist/index.mjs:99` | `Object.freeze(["fa", "en", "ar", "ru", "zh", "tr", "ja"])` |
| `RTL_LOCALES` | `const` | 是 | `dist/index.mjs:100` | `Object.freeze(["fa", "ar"])` |
| `isRtlLocale` | `function` | 是 | `dist/index.mjs:105` | `(code: string): boolean` — 将 `fa`/`ar` 判定为 RTL |
| `loadLocaleDictionary` | `function` | 是 | `dist/index.mjs:108` | `(code: LocaleCode): Record<string, string>` — 加载经校验的 `lang/<code>.json` |
| `LocaleCode` | `type` | 是 | `dist/index.d.ts:1` | `"fa" \| "en" \| "ar" \| "ru" \| "zh" \| "tr" \| "ja"` |
| `LocaleManifestEntry` | `interface` | 是 | `dist/index.d.ts:2` | 单语言条目（含 `bcp47`、`dir`、`flag`、`keyCount`、`sha256`） |
| `I18nManifest` | `interface` | 是 | `dist/index.d.ts:14` | 根清单接口契约（`bundle_sha256`、`total_locales`、`locales[]`） |
| `LOCALE_FILES` | `const` | 内部 | `scripts/sync-i18n-keys.mjs:9` | 7 个语言代码到 `lang/*.json` 路径的冻结映射 |
| `sha256Hex` | `function` | 内部 | `scripts/sync-i18n-keys.mjs:19` | `(s: string): string` — 确定性 UTF-8 SHA-256 十六进制摘要 |
| `MetaRang Unified Governance & CI` | `workflow` | CI | `.github/workflows/metarang-core.yml:1` | `ci-actions@v2` 统一治理、auto-ci、安全与 AI 规范门禁 |

---

## 4. 契约 SHA-256 一致性矩阵与使用示例

### 4.1 三仓库加密一致性核验矩阵 (`bundle_sha256 = dce100d2e74e3609a89bb7e4de4b044de8bc044cde9c78950c698ea9f91b06f9`)

以下每一项 SHA-256 摘要在 `i18n-engine/dist/i18n-manifest.json`、`shared-contracts/i18n/locales-manifest.json` 与 `shared-sdk/src/i18n/locales.ts` 中均达到 **100% 完全一致**：

| 代码 | BCP-47 | 语言 | 原生名称 | 方向 | 默认 | 国旗资产 | 键数 | 已核验 SHA-256 摘要 |
| :---: | :---: | :--- | :--- | :---: | :---: | :--- | :---: | :--- |
| `fa` | `fa-IR` | Persian | فارسی | **RTL** | **是** | `flags/ir.svg` | `1,819` | `5a15534b574d107817e48adf4497d05f0c5dd407d141e84349d415df3c141738` |
| `en` | `en-US` | English | English | LTR | 否 | `flags/gb.svg` | `1,819` | `5870d8bd04d149865d73f830be0c26aa65519da1fd9b97cd2156b2b4d1d53e5d` |
| `ar` | `ar-SA` | Arabic | العربية | **RTL** | 否 | `flags/arab.svg` | `1,819` | `90cc31a3238e6d0d4b8f1c16c45a7c793198a1280898328826bb274f02b2baa3` |
| `ru` | `ru-RU` | Russian | Русский | LTR | 否 | `flags/ru.svg` | `1,819` | `d0d1aac5c2af076f0840e20481d711ef4a541f6aad3c996384633d9750f44825` |
| `zh` | `zh-CN` | Chinese (Simplified) | 简体中文 | LTR | 否 | `flags/cn.svg` | `1,819` | `fd921d439c6de4c0dea06dfdb2e2aa59a7a29fe0d4f0a63c768c9dc2a7451ac9` |
| `tr` | `tr-TR` | Turkish | Türkçe | LTR | 否 | `flags/tr.svg` | `1,819` | `4a4492edc69cf019d40c0e7a8d887bd0b2c20f51cef3a64a71ed2b161e44e3bf` |
| `ja` | `ja-JP` | Japanese | 日本語 | LTR | 否 | `flags/jp.svg` | `1,819` | `bcb605a2612fc8d018be11d5aea7dac347098470c87614af527e2f91ff17a585` |

### 4.2 ESM 包使用示例

```javascript
import {
  I18N_MANIFEST,
  SUPPORTED_LOCALES,
  isRtlLocale,
  loadLocaleDictionary,
} from "@world-of-metarang/i18n-engine";

const locale = "zh";
const dir = isRtlLocale(locale) ? "rtl" : "ltr"; // "ltr"
const dict = loadLocaleDictionary(locale);

console.log({
  locales: SUPPORTED_LOCALES.length,                 // 7
  keysPerLocale: I18N_MANIFEST.key_count_per_locale, // 1819
  bundleSha256: I18N_MANIFEST.bundle_sha256,         // dce100d2e74e3609...
  dir,
  sampleLoginLabel: dict["1"],
});
```

> **安全审计提示 (`SEC-I18N-01` / `PERF-I18N-01`)：** 在 `MR-I18N-01` 与 `MR-I18N-04` 合并前，调用 `loadLocaleDictionary(code)` 之前必须先使用 `SUPPORTED_LOCALES.includes(code)` 校验用户输入（防止 `"constructor"` 等原型链查找异常），并在服务端/SSR 中缓存已加载的词典。

---

## 5. 精确安装、同步、构建与测试命令

`i18n-engine` **零外部 npm 运行时依赖**，直接运行于 **Node.js `>= 22.0.0`**：

```bash
# 1. 验证 Node.js 版本 (>= 22.0.0)
node -v

# 2. 不修改 dist/ 的前提下验证键一致性与 SHA-256 清单
npm run lint
npm run typecheck

# 3. 重新生成 dist/i18n-manifest.json、dist/index.mjs 与 dist/index.d.ts
npm run build

# 4. 运行内置 Node.js 键一致性与 RTL/LTR 测试套件
npm test
```

---

## 6. 环境与运行时配置矩阵

| 参数 / 导出路径 | 值 / 要求 | 作用域 | 说明 |
| :--- | :--- | :--- | :--- |
| **Node.js 运行时** | `>= 22.0.0` (`"type": "module"`) | 构建 / 测试 / 服务端 | 使用 `node:crypto`、`node:fs`、`node:path`、`node:url`、`node:test` |
| **环境变量** | 无需配置（`0` 个环境变量） | 全局 | 纯确定性文件系统/JSON 包，无任何密钥 |
| **主入口 `.`** | `./dist/index.mjs` + `./dist/index.d.ts` | ESM 消费方 | 由 `scripts/sync-i18n-keys.mjs` 生成 |
| **子路径 `./manifest`** | `./dist/i18n-manifest.json` | 契约审计器 | 由 `shared-contracts` 与 `shared-sdk` 消费 |
| **子路径 `./locales`** | `./registry/locales.json` | 工具链 / `audit-engine` | 7 语言主描述符注册表 |
| **默认语言基准** | `fa` (`fa-IR`, `dir="rtl"`, `isDefault: true`) | 全平台 | 与 Metarang 深色模式 + 波斯语 RTL 基准保持一致 |

---

## 7. `ci-actions@v2` 四重零妥协质量门禁

所有面向 `main` 或 `staging` 的 Pull Request 均受 `.github/workflows/metarang-core.yml` 调用的 `WORLD-OF-METARANG/ci-actions@v2` 管控：

1. **`governance` (`reusable-pr-governance.yml@v2`)：** 强制检查 Conventional Commit 标题、`Task-UID`、`Citizen-ID`、DCO 签名（`git commit -s`）、关联 Issue 关闭声明及 DCO/许可证勾选框。
2. **`auto-ci` (`reusable-auto-ci.yml@v2`)：** 执行 JSON 语法校验、`npm run lint` 与 `npm test`（`tests/i18n-parity.test.mjs`）。
3. **`security-gate` (`reusable-security-gate.yml@v2`)：** 执行 Gitleaks 密钥扫描、Semgrep SAST、Trivy 依赖检查、严格 LF 换行与 40 位 Commit SHA 锁定，禁止任何内联绕过指令。
4. **`ai-spec-gate` (`reusable-ai-spec-gate.yml@v2`)：** 校验 PR 验收标准、双语交付文档 `docs/tasks/<TASK-UID>/README.md` 及 7 语言文档一致性。

> **已登记基线 CI 技术债 (`MR-I18N-02`)：** `origin/main` 中 `.github/workflows/metarang-core.yml:37` 当前配置 `ai-spec-gate.needs: [governance]`（缺少 `security-gate`）并授予全局写权限，已在 `WORLD-OF-METARANG/task-hub` 登记后续加固任务。

---

## 8. `task-hub` Issue-First 流程、XP 积分归属与五大治理金库

所有贡献遵循 **Metarang 国际开源元宇宙** 单点入口治理规范：

1. 在推送分支之前，于 `WORLD-OF-METARANG/task-hub` 确认所属波次父任务（史诗 `#97` / 波次 `#101` 对应 `MR-README-02-WAVE2`），并通过 GitHub Sub-Issues API 关联本仓库子任务（`WORLD-OF-METARANG/i18n-engine#<num>`）。
2. 使用 `git commit -s` 签署每次提交，提供双语交付说明 `docs/tasks/<TASK-UID>/README.md`，并完整填写 4 段式双语 PR 模板（`Task-UID`、`Citizen-ID`、`Parent Hub Issue`、`Closes WORLD-OF-METARANG/i18n-engine#<num>`）。
3. 经核验的贡献将自动计入 `WORLD-OF-METARANG/task-hub` 的 **XP 积分账本与国际开源履历**。

### 五大治理金库同步链接 (`AUDIT-v2026.12.19-R3`)
- **金库 1 (`audit-engine`)：** `catalog/ui-ux-design-systems/i18n-engine/FORENSIC_DOSSIER.md` 与 `technical-analysis.json` (`schema_version: 2.3.0`)
- **金库 2 (`code-graph`)：** `snapshots/repos/i18n-engine.symbols.json`
- **金库 3 (`repo-topology`)：** `topology/agents-guides/i18n-engine.GEMINI.md`
- **金库 4 (`executive-specs`)：** `architecture/dossiers/ui-ux-design-systems/i18n-engine-charter.md`
- **金库 5 (`metarang-media`)：** `geo-dossiers/i18n-engine.md`

</div>

---

<!-- METARANG-GOV-GRAPH:START -->
## 实时治理、跨仓库拓扑与主表（Master Sheet）图谱

![GOV-STAGE-11](https://img.shields.io/badge/Governance-PR_%E2%86%92_main_(ci--actions%40v2)-10b981)

- **规范角色与架构层:** `i18n-engine` · `backend` / `backend-distributed` (`ci_profile: i18n-json`) — 7-locale canonical localization dictionary & SHA-256 integrity bundle engine | موتور ترجمه ۷زبانه و بسته یکپارچگی SHA-256 واژگان متارنگ
- **GOV-STAGE-11 交付路径:** 标准受控 `PR -> main` 流程 (`dokploy_stage_enabled: false`)
- **治理控制平面仓库:** [`.github`](https://github.com/WORLD-OF-METARANG/.github) · [`task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) · [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) · [`repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) · [`code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) · [`audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) · [`ai-mcp-server`](https://github.com/WORLD-OF-METARANG/ai-mcp-server) · [`github-bale-router`](https://github.com/WORLD-OF-METARANG/github-bale-router) · [`core-algorithms`](https://github.com/WORLD-OF-METARANG/core-algorithms) · [动态治理宪章 `v2.3.0`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/constitution/governance-constitution.json)
- **上游提供方:** [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions)
- **下游消费方（`LOCKSTEP` 协同节点）:** 无（独立节点或控制平面）
- **已编目核心算法（`GOV-ALGO-10`）:** [`ALG-MFL-07`](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/scripts/sync-i18n-keys.mjs#L19-L21) (sha256Hex) · [中央注册表](https://github.com/WORLD-OF-METARANG/core-algorithms/blob/main/catalog/algorithms-registry.json)
- **10 标签页主 Google Sheet 实时公开链接（Commenter 权限）:** [1. `Discussions_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1003#gid=1003) · [2. `Repo_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=0#gid=0) · [3. `Issues_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1002#gid=1002) · [4. `Dashboard_Summary`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1001#gid=1001) · [5. `Repo_Readmes_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=656180027#gid=656180027) · [6. `Org_Audit_Snapshots`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1005#gid=1005) · [7. `Contributors_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=483767247#gid=483767247) · [8. `Forensic_Bugs_Tracker`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=491700838#gid=491700838) · [9. `Historical_Tasks_Catalog`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=25717900#gid=25717900) · [10. `Core_Algorithms_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1804485187#gid=1804485187)
<!-- METARANG-GOV-GRAPH:END -->
