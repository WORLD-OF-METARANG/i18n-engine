<!-- METARANG-7LANG-HEADER-START -->
<!-- METARANG-DOC-REV: 2026-12-20T20:34:06Z | 8276ab61f370 -->
<div dir="ltr" lang="ja-JP" itemscope itemtype="https://schema.org/SoftwareSourceCode">
  <meta itemprop="name" content="WORLD-OF-METARANG / i18n-engine" />
  <meta itemprop="codeRepository" content="https://github.com/WORLD-OF-METARANG/i18n-engine" />
  <meta itemprop="programmingLanguage" content="Node.js 22 ESM, TypeScript Declarations, JSON, SVG" />
  <meta itemprop="license" content="https://www.gnu.org/licenses/agpl-3.0" />
  <meta itemprop="version" content="AUDIT-v2026.12.19-R3" />
  <meta itemprop="inLanguage" content="ja-JP" />

![Audit Version](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-audit-version.svg) ![40-Repo Readiness](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-stability.svg) ![8 Operational Flows](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-operational-flows.svg)

**公式言語 (7/7):** [English](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/README.md) · [فارسی](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/docs/i18n/README.fa.md) · [العربية](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/docs/i18n/README.ar.md) · [Русский](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/docs/i18n/README.ru.md) · [简体中文](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/docs/i18n/README.zh.md) · [Türkçe](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/docs/i18n/README.tr.md) · [日本語](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/docs/i18n/README.ja.md)

> **アーキテクチャ上の役割 (`ui-ux-design-systems` · `REPO-024`):** 40 リポジトリ構成の **Metarang オープンソースメタバース**（`WORLD-OF-METARANG`）における公式 7 言語ローカライズレジストリ（`fa-IR` RTL ベースライン + `en-US`, `ar-SA`, `ru-RU`, `zh-CN`, `tr-TR`, `ja-JP`）、決定的キー整合性同期エンジン、`SHA-256` 契約マニフェスト生成器（`bundle_sha256`）および SVG 国旗アセットリポジトリ。
<!-- METARANG-7LANG-HEADER-END -->

# WORLD-OF-METARANG / `i18n-engine` (`REPO-024`)

**Metarang オープンソースメタバース**公式の **7 言語ローカライズレジストリ・決定的キー整合性同期ツール・暗号マニフェストエンジン**（`@world-of-metarang/i18n-engine@1.1.0`, `GNU AGPL-3.0-only`）です。外部ランタイム依存ゼロの **Node.js 22 ESM** で構築され、**ペルシア語（`fa-IR`, RTL）**を一次基準ロケール（`default_locale: "fa"`）として固定しつつ、全 7 公式言語にわたり `1,819` 個の同期済み翻訳キーを管理し、`shared-contracts` および `shared-sdk` と `100%` バイト単位で一致する `bundle_sha256` 整合性を保証します。

---

## 1. アーキテクチャ上の役割と 4 次元ガバナンス分類 (4D Taxonomy)

`WORLD-OF-METARANG/i18n-engine`（`REPO-024`）は、Metarang の 6 つの Web フロントエンド（`web-nextjs`, `app-reactjs`, `sso-web`, `admin-panel`, `shop-3d-web`, `faqhub-web`）、契約メッシュ（`shared-contracts`, `shared-sdk`）、監査エンジン（`audit-engine`）が参照する多言語 UI テキスト、ロケールメタデータ（`bcp47`, `dir`, `flag`, `isDefault`）、`SHA-256` ダイジェストの唯一の信頼源です。下記の数値はすべてベースラインコミット `6ad6bca3cdce71ce09eab2c80c6aa106544b5541`（`AUDIT-v2026.12.19-R3`）に対して検証済みです。

| ガバナンス次元 | 検証済み実測値 | 根拠ソース |
| :--- | :--- | :--- |
| **リポジトリ ID / スラッグ** | `REPO-024` · `WORLD-OF-METARANG/i18n-engine` | `audit-engine/catalog/index-40-repos.json` |
| **パッケージ / バージョン** | `@world-of-metarang/i18n-engine@1.1.0` (`AGPL-3.0-only`, ESM) | `package.json`, `LICENSE` |
| **科学ブランチ** | `ui-ux-design-systems` (`stage4-ui-i18n`, Wave `MR-README-02-WAVE2`) | `technical-analysis.json` (`2.3.0`) |
| **実行プレーン** | `AI-Governance-Specs` · `npm-package-and-contract-registry` | `package.json`, `scripts/sync-i18n-keys.mjs` |
| **重要度 / 成熟度** | `Tier-1-Mission-Critical` · **`89%`** (`AUDIT-v2026.12.19-R3`) | `FORENSIC_DOSSIER.md` |
| **ベースライン SHA** | `6ad6bca3cdce71ce09eab2c80c6aa106544b5541` (`origin/main`) | `git rev-parse origin/main` |
| **コードベース規模** | 追跡ファイル `293` 件（SVG `272` 件 = `1.84 MB`, JSON 辞書 `7` 件 = `678.9 KB`, `.pyc` `0` 件）· スクリプト/設定/ワークフロー `313` LOC（総コード `339` LOC） | 決定的 Git + AST スキャン |
| **シンボル / テスト** | インデックス済みシンボル **`11`** 件 · **`1`** テストファイルに `node:test` **`2`** 件（`26` LOC, `100%` 合格） | `i18n-engine.symbols.json` |
| **アトミックロック連携先** | `shared-contracts`, `shared-sdk`, `ui-ux`, `web-nextjs`, `app-reactjs`, `sso-web`, `admin-panel`, `shop-3d-web`, `faqhub-web`, `audit-engine`, `ci-actions` | リポジトリ横断契約監査 |

---

## 2. リポジトリ横断アーキテクチャとデータフロー図

### 2.1 ローカライズ契約伝播フローチャート

```mermaid
flowchart LR
    REG["registry/locales.json<br/>(7 ロケール · fa-IR RTL 基準)"] --> SYNC["scripts/sync-i18n-keys.mjs<br/>(キー整合性検証 + SHA-256)"]
    DICT["lang/{fa,en,ar,ru,zh,tr,ja}.json<br/>(各言語 1,819 同期キー)"] --> SYNC
    FLAGS["flags/*.svg<br/>(レジストリ有効国旗 7 件)"] --> SYNC
    SYNC --> DIST["dist/i18n-manifest.json<br/>dist/index.mjs + dist/index.d.ts"]
    DIST -->|"bundle_sha256:<br/>dce100d2e74e3609..."| SC["WORLD-OF-METARANG/shared-contracts<br/>i18n/locales-manifest.json"]
    SC -->|"sync-contracts.mjs"| SDK["WORLD-OF-METARANG/shared-sdk<br/>src/i18n/locales.ts"]
    SDK --> FE["6 Web フロントエンド<br/>web-nextjs · app-reactjs · sso-web<br/>admin-panel · shop-3d-web · faqhub-web"]
    REG --> UI["WORLD-OF-METARANG/ui-ux<br/>7 言語タイポグラフィ・RTL/LTR 基準"]
    REG --> AUD["WORLD-OF-METARANG/audit-engine<br/>7 言語 README ガバナンス"]
```

### 2.2 決定的キー整合性検証・契約同期シーケンス

```mermaid
sequenceDiagram
    autonumber
    participant Dev as 開発者 / AI エージェント
    participant I18N as i18n-engine (sync-i18n-keys.mjs)
    participant Test as node:test (i18n-parity.test.mjs)
    participant SC as shared-contracts (locales-manifest.json)
    participant SDK as shared-sdk (src/i18n/locales.ts)
    participant CI as ci-actions@v2 (4段階ゼロオーバーライド品質ゲート)

    Dev->>I18N: lang/*.json または registry/locales.json を更新
    Dev->>I18N: npm run build 実行（7 言語・1,819 キー・空キー "" 禁止を検証）
    I18N->>I18N: 言語別 SHA-256 と統合 bundle_sha256 を算出
    I18N-->>Dev: dist/i18n-manifest.json, dist/index.mjs, dist/index.d.ts を生成
    Dev->>Test: npm test && npm run lint (--check) 実行
    Test-->>Dev: 2/2 キー整合性・RTL/LTR テスト合格
    Dev->>SC: bundle_sha256 を i18n/locales-manifest.json へ同期
    SC->>SDK: sync-contracts.mjs で src/i18n/locales.ts を再生成
    Dev->>CI: PR 作成（Task-UID + Citizen-ID + DCO -s）
    CI-->>Dev: governance + auto-ci + security-gate + ai-spec-gate 合格
```

---

## 3. コードベース構造と全エクスポートシンボル一覧

### 3.1 リポジトリ構成
- `registry/locales.json`（`71` 行）— 公式 7 ロケール定義レジストリ（`schema_version: "1.1.0"`, `default_locale: "fa"`, BCP-47 タグ, `rtl`/`ltr` 方向, SVG 国旗パス）。
- `lang/{fa,en,ar,ru,zh,tr,ja}.json`（各 `1,819` キー、合計 `678.9 KB`）— フラット数値キー JSON 辞書（`"1"`–`"1929"`、空キー `""` なし、重複キーなし、厳密 LF 改行）。
- `scripts/sync-i18n-keys.mjs`（`149` 行）— 外部依存ゼロの Node.js 22 ESM キー整合性検証器、SHA-256 マニフェスト生成器および `--check` 差分ゲート。
- `dist/i18n-manifest.json`, `dist/index.mjs`（`113` 行）, `dist/index.d.ts`（`30` 行）— 自動生成 ESM ランタイム、TypeScript 型定義および暗号ハッシュマニフェスト。
- `flags/*.svg`（`272` ファイル、`1.84 MB`）— 国旗 SVG 群（レジストリ参照中の有効 7 件: `ir.svg`, `gb.svg`, `arab.svg`, `ru.svg`, `cn.svg`, `tr.svg`, `jp.svg`；未参照の 265 件は `MR-I18N-05` で整理予定）。
- `tests/i18n-parity.test.mjs`（`26` 行）— 標準 `node:test` によるキー整合性および RTL/LTR 判定テスト。
- `.github/workflows/metarang-core.yml`（`61` 行）・`.github/CODEOWNERS`（`35` 行）— `ci-actions@v2` 呼び出しワークフローおよび `@hosseinqadiri` コード所有権ポリシー。

### 3.2 インデックス済みシンボル完全表 (`code-graph/snapshots/repos/i18n-engine.symbols.json`)

| シンボル名 | 種別 | 公開 | ファイル・行 | シグネチャ / 役割 |
| :--- | :--- | :---: | :--- | :--- |
| `I18N_MANIFEST` | `const` | 公開 | `dist/index.mjs:6` | 凍結マニフェストオブジェクト（`schema_version`, `bundle_sha256`, `locales[]`） |
| `SUPPORTED_LOCALES` | `const` | 公開 | `dist/index.mjs:99` | `Object.freeze(["fa", "en", "ar", "ru", "zh", "tr", "ja"])` |
| `RTL_LOCALES` | `const` | 公開 | `dist/index.mjs:100` | `Object.freeze(["fa", "ar"])` |
| `isRtlLocale` | `function` | 公開 | `dist/index.mjs:105` | `(code: string): boolean` — `fa`/`ar` を RTL として判定 |
| `loadLocaleDictionary` | `function` | 公開 | `dist/index.mjs:108` | `(code: LocaleCode): Record<string, string>` — 検証済み `lang/<code>.json` を読込 |
| `LocaleCode` | `type` | 公開 | `dist/index.d.ts:1` | `"fa" \| "en" \| "ar" \| "ru" \| "zh" \| "tr" \| "ja"` |
| `LocaleManifestEntry` | `interface` | 公開 | `dist/index.d.ts:2` | `bcp47`, `dir`, `flag`, `keyCount`, `sha256` を含むロケール定義 |
| `I18nManifest` | `interface` | 公開 | `dist/index.d.ts:14` | ルートマニフェスト契約（`bundle_sha256`, `total_locales`, `locales[]`） |
| `LOCALE_FILES` | `const` | 内部 | `scripts/sync-i18n-keys.mjs:9` | 7 言語コードと `lang/*.json` パスの凍結マップ |
| `sha256Hex` | `function` | 内部 | `scripts/sync-i18n-keys.mjs:19` | `(s: string): string` — 決定的 UTF-8 SHA-256 16進ダイジェスト算出 |
| `MetaRang Unified Governance & CI` | `workflow` | CI | `.github/workflows/metarang-core.yml:1` | 統合 `ci-actions@v2` ガバナンス・auto-ci・セキュリティ・AI 仕様ゲート |

---

## 4. 契約 SHA-256 整合性マトリクスと使用例

### 4.1 3 リポジトリ間暗号整合性マトリクス (`bundle_sha256 = dce100d2e74e3609a89bb7e4de4b044de8bc044cde9c78950c698ea9f91b06f9`)

以下の各ロケールダイジェストは `i18n-engine/dist/i18n-manifest.json`、`shared-contracts/i18n/locales-manifest.json`、`shared-sdk/src/i18n/locales.ts` 間で **100% 完全一致**しています：

| コード | BCP-47 | 言語 | ネイティブ表記 | 方向 | 既定 | 国旗アセット | キー数 | 検証済み SHA-256 ダイジェスト |
| :---: | :---: | :--- | :--- | :---: | :---: | :--- | :---: | :--- |
| `fa` | `fa-IR` | Persian | فارسی | **RTL** | **はい** | `flags/ir.svg` | `1,819` | `5a15534b574d107817e48adf4497d05f0c5dd407d141e84349d415df3c141738` |
| `en` | `en-US` | English | English | LTR | いいえ | `flags/gb.svg` | `1,819` | `5870d8bd04d149865d73f830be0c26aa65519da1fd9b97cd2156b2b4d1d53e5d` |
| `ar` | `ar-SA` | Arabic | العربية | **RTL** | いいえ | `flags/arab.svg` | `1,819` | `90cc31a3238e6d0d4b8f1c16c45a7c793198a1280898328826bb274f02b2baa3` |
| `ru` | `ru-RU` | Russian | Русский | LTR | いいえ | `flags/ru.svg` | `1,819` | `d0d1aac5c2af076f0840e20481d711ef4a541f6aad3c996384633d9750f44825` |
| `zh` | `zh-CN` | Chinese (Simplified) | 简体中文 | LTR | いいえ | `flags/cn.svg` | `1,819` | `fd921d439c6de4c0dea06dfdb2e2aa59a7a29fe0d4f0a63c768c9dc2a7451ac9` |
| `tr` | `tr-TR` | Turkish | Türkçe | LTR | いいえ | `flags/tr.svg` | `1,819` | `4a4492edc69cf019d40c0e7a8d887bd0b2c20f51cef3a64a71ed2b161e44e3bf` |
| `ja` | `ja-JP` | Japanese | 日本語 | LTR | いいえ | `flags/jp.svg` | `1,819` | `bcb605a2612fc8d018be11d5aea7dac347098470c87614af527e2f91ff17a585` |

### 4.2 ESM パッケージ使用スニペット

```javascript
import {
  I18N_MANIFEST,
  SUPPORTED_LOCALES,
  isRtlLocale,
  loadLocaleDictionary,
} from "@world-of-metarang/i18n-engine";

const locale = "ja";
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

> **フォレンジックセキュリティ注意 (`SEC-I18N-01` / `PERF-I18N-01`):** `MR-I18N-01` および `MR-I18N-04` がマージされるまでは、`"constructor"` 等のプロトタイプチェーン参照を防ぐため、`loadLocaleDictionary(code)` 呼び出し前に必ず `SUPPORTED_LOCALES.includes(code)` で入力値を検証し、サーバー/SSR 環境では読み込み済み辞書をメモリキャッシュしてください。

---

## 5. 正確なインストール・同期・ビルド・テストコマンド

`i18n-engine` は**外部 npm ランタイム依存がゼロ**であり、**Node.js `>= 22.0.0`** 上でネイティブ動作します：

```bash
# 1. Node.js バージョン確認 (>= 22.0.0)
node -v

# 2. dist/ を変更せずにキー整合性と SHA-256 マニフェストを検証
npm run lint
npm run typecheck

# 3. dist/i18n-manifest.json, dist/index.mjs, dist/index.d.ts を再生成
npm run build

# 4. 標準 Node.js キー整合性・RTL/LTR テストスイートを実行
npm test
```

---

## 6. 環境・ランタイム設定マトリクス

| パラメータ / エクスポート | 値 / 要件 | 適用範囲 | 備考 |
| :--- | :--- | :--- | :--- |
| **Node.js ランタイム** | `>= 22.0.0` (`"type": "module"`) | ビルド / テスト / サーバー | `node:crypto`, `node:fs`, `node:path`, `node:url`, `node:test` を使用 |
| **環境変数** | 不要（環境変数 `0` 個） | 全体 | 完全に決定的なファイルシステム/JSON パッケージ（秘密情報なし） |
| **エントリポイント `.`** | `./dist/index.mjs` + `./dist/index.d.ts` | ESM 利用側 | `scripts/sync-i18n-keys.mjs` により自動生成 |
| **サブパス `./manifest`** | `./dist/i18n-manifest.json` | 契約監査ツール | `shared-contracts` および `shared-sdk` が参照 |
| **サブパス `./locales`** | `./registry/locales.json` | ツール群 / `audit-engine` | 7 言語マスターレジストリ |
| **既定ロケール基準** | `fa` (`fa-IR`, `dir="rtl"`, `isDefault: true`) | プラットフォーム全体 | Metarang ダークモード + ペルシア語 RTL 一次基準と整合 |

---

## 7. `ci-actions@v2` 4段階ゼロオーバーライド品質ゲート

`main` または `staging` 向けの全 Pull Request は `.github/workflows/metarang-core.yml` 経由で `WORLD-OF-METARANG/ci-actions@v2` により検証されます：

1. **`governance` (`reusable-pr-governance.yml@v2`):** Conventional Commit 形式の PR タイトル、`Task-UID`、`Citizen-ID`、DCO 署名（`git commit -s`）、紐付け Issue クローズ記述および DCO/ライセンス同意チェックを強制。
2. **`auto-ci` (`reusable-auto-ci.yml@v2`):** JSON 構文検証、`npm run lint`、`npm test`（`tests/i18n-parity.test.mjs`）を実行。
3. **`security-gate` (`reusable-security-gate.yml@v2`):** Gitleaks 秘密情報スキャン、Semgrep SAST、Trivy 検査、厳格な LF 改行、40 文字 Commit SHA 固定をインライン例外なしで適用。
4. **`ai-spec-gate` (`reusable-ai-spec-gate.yml@v2`):** PR 受入基準、バイリンガル引継ぎ文書 `docs/tasks/<TASK-UID>/README.md`、7 言語ドキュメント整合性をサブ Issue に対して検証。

> **記録済みベースライン CI 課題 (`MR-I18N-02`):** `origin/main` の `.github/workflows/metarang-core.yml:37` では現在 `ai-spec-gate.needs: [governance]` に `security-gate` が欠落し、トップレベル書込権限も広範なため、`WORLD-OF-METARANG/task-hub` に強化タスクを登録済みです。

---

## 8. `task-hub` Issue-First ワークフロー・XP 帰属・5 大ガバナンス保管庫

すべてのコントリビューションは **Metarang オープンソースメタバース** の単一入口ガバナンスに従います：

1. ブランチをプッシュする前に、`WORLD-OF-METARANG/task-hub` の該当 Wave 親 Issue（Epic `#97` / `MR-README-02-WAVE2` 用 Wave `#101`）を確認し、GitHub Sub-Issues API でリポジトリ側サブ Issue（`WORLD-OF-METARANG/i18n-engine#<num>`）を紐付けます。
2. すべてのコミットに DCO 署名（`git commit -s`）を付与し、バイリンガル文書 `docs/tasks/<TASK-UID>/README.md` と 4 セクション構成の PR テンプレート（`Task-UID`, `Citizen-ID`, `Parent Hub Issue`, `Closes WORLD-OF-METARANG/i18n-engine#<num>`）を完備します。
3. 承認された貢献は `WORLD-OF-METARANG/task-hub` の **XP 公平台帳および国際オープンソース履歴書**へ自動記録されます。

### 同期済み 5 大ガバナンス保管庫リンク (`AUDIT-v2026.12.19-R3`)
- **保管庫 1 (`audit-engine`):** `catalog/ui-ux-design-systems/i18n-engine/FORENSIC_DOSSIER.md` および `technical-analysis.json` (`schema_version: 2.3.0`)
- **保管庫 2 (`code-graph`):** `snapshots/repos/i18n-engine.symbols.json`
- **保管庫 3 (`repo-topology`):** `topology/agents-guides/i18n-engine.GEMINI.md`
- **保管庫 4 (`executive-specs`):** `architecture/dossiers/ui-ux-design-systems/i18n-engine-charter.md`
- **保管庫 5 (`metarang-media`):** `geo-dossiers/i18n-engine.md`

</div>

---

<!-- METARANG-GOV-GRAPH:START -->
## ライブ・ガバナンス、リポジトリ間トポロジー＆マスターシート・グラフ

![GOV-STAGE-11](https://img.shields.io/badge/Governance-PR_%E2%86%92_main_(ci--actions%40v2)-10b981)

- **標準ロールとアーキテクチャ層:** `i18n-engine` · `backend` / `backend-distributed` (`ci_profile: i18n-json`) — 7-locale canonical localization dictionary & SHA-256 integrity bundle engine | موتور ترجمه ۷زبانه و بسته یکپارچگی SHA-256 واژگان متارنگ
- **GOV-STAGE-11 デリバリー経路:** 標準ガバナンス保護 `PR -> main` (`dokploy_stage_enabled: false`)
- **ガバナンス制御プレーン:** [`.github`](https://github.com/WORLD-OF-METARANG/.github) · [`task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) · [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) · [`repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) · [`code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) · [`audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) · [`ai-mcp-server`](https://github.com/WORLD-OF-METARANG/ai-mcp-server) · [`github-bale-router`](https://github.com/WORLD-OF-METARANG/github-bale-router) · [`core-algorithms`](https://github.com/WORLD-OF-METARANG/core-algorithms) · [リビング憲法 `v2.3.0`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/constitution/governance-constitution.json)
- **上流プロバイダー:** [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions)
- **下流コンシューマー（`LOCKSTEP` ピア）:** なし（独立ノード）
- **登録済みコアアルゴリズム（`GOV-ALGO-10`）:** [`ALG-MFL-07`](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/scripts/sync-i18n-keys.mjs#L19-L21) (sha256Hex) · [中央レジストリ](https://github.com/WORLD-OF-METARANG/core-algorithms/blob/main/catalog/algorithms-registry.json)
- **ライブ 10 タブ Master Google Sheet（公開コメント権限ディープリンク）:** [1. `Discussions_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1003#gid=1003) · [2. `Repo_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=0#gid=0) · [3. `Issues_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1002#gid=1002) · [4. `Dashboard_Summary`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1001#gid=1001) · [5. `Repo_Readmes_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=656180027#gid=656180027) · [6. `Org_Audit_Snapshots`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1005#gid=1005) · [7. `Contributors_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=483767247#gid=483767247) · [8. `Forensic_Bugs_Tracker`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=491700838#gid=491700838) · [9. `Historical_Tasks_Catalog`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=25717900#gid=25717900) · [10. `Core_Algorithms_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1804485187#gid=1804485187)
<!-- METARANG-GOV-GRAPH:END -->
