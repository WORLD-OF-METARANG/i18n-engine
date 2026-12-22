<!-- METARANG-7LANG-HEADER-START -->
<!-- METARANG-DOC-REV: 2026-12-20T20:34:06Z | 8276ab61f370 -->
<div dir="ltr" lang="ru-RU" itemscope itemtype="https://schema.org/SoftwareSourceCode">
  <meta itemprop="name" content="WORLD-OF-METARANG / i18n-engine" />
  <meta itemprop="codeRepository" content="https://github.com/WORLD-OF-METARANG/i18n-engine" />
  <meta itemprop="programmingLanguage" content="Node.js 22 ESM, TypeScript Declarations, JSON, SVG" />
  <meta itemprop="license" content="https://www.gnu.org/licenses/agpl-3.0" />
  <meta itemprop="version" content="AUDIT-v2026.12.19-R3" />
  <meta itemprop="inLanguage" content="ru-RU" />

![Audit Version](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-audit-version.svg) ![40-Repo Readiness](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-stability.svg) ![8 Operational Flows](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-operational-flows.svg)

**Официальные языки (7/7):** [English](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/README.md) · [فارسی](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/docs/i18n/README.fa.md) · [العربية](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/docs/i18n/README.ar.md) · [Русский](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/docs/i18n/README.ru.md) · [简体中文](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/docs/i18n/README.zh.md) · [Türkçe](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/docs/i18n/README.tr.md) · [日本語](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/docs/i18n/README.ja.md)

> **Архитектурная роль (`ui-ux-design-systems` · `REPO-024`):** Канонический реестр локализации на 7 языках (базовый RTL-язык `fa-IR` + `en-US`, `ar-SA`, `ru-RU`, `zh-CN`, `tr-TR`, `ja-JP`), детерминированный синхронизатор паритета ключей, генератор криптографического манифеста `SHA-256` (`bundle_sha256`) и репозиторий SVG-флагов для 40-репозиторной экосистемы **Метавселенной Метаранг** (`WORLD-OF-METARANG`).
<!-- METARANG-7LANG-HEADER-END -->

# WORLD-OF-METARANG / `i18n-engine` (`REPO-024`)

Официальный **реестр локализации на 7 языках, детерминированный синхронизатор паритета ключей и генератор криптографического манифеста** (`@world-of-metarang/i18n-engine@1.1.0`, `GNU AGPL-3.0-only`) для открытой 3D-метавселенной **Метавселенная Метаранг**. Пакет на базе **Node.js 22 ESM** без внешних runtime-зависимостей управляет `1 819` синхронизированными ключами перевода во всех 7 официальных локалях с закреплённым **персидским языком (`fa-IR`, RTL)** в качестве базовой локали по умолчанию (`default_locale: "fa"`) и подтверждённым `100%` побайтовым совпадением `bundle_sha256` с `shared-contracts` и `shared-sdk`.

---

## 1. Архитектурная роль и четырёхмерная таксономия управления (4D Taxonomy)

Репозиторий `WORLD-OF-METARANG/i18n-engine` (`REPO-024`) служит единым источником истины для многоязычных текстов интерфейса, метаданных локалей (`bcp47`, `dir`, `flag`, `isDefault`) и контрольных сумм `SHA-256`, используемых шестью веб-приложениями (`web-nextjs`, `app-reactjs`, `sso-web`, `admin-panel`, `shop-3d-web`, `faqhub-web`), контрактным слоем (`shared-contracts`, `shared-sdk`) и движком аудита (`audit-engine`). Все показатели ниже сверены с базовым коммитом `6ad6bca3cdce71ce09eab2c80c6aa106544b5541` (`AUDIT-v2026.12.19-R3`).

| Измерение управления | Подтверждённое значение | Источник доказательств |
| :--- | :--- | :--- |
| **ID и слаг репозитория** | `REPO-024` · `WORLD-OF-METARANG/i18n-engine` | `audit-engine/catalog/index-40-repos.json` |
| **Пакет и версия** | `@world-of-metarang/i18n-engine@1.1.0` (`AGPL-3.0-only`, ESM) | `package.json`, `LICENSE` |
| **Научная ветвь** | `ui-ux-design-systems` (`stage4-ui-i18n`, волна `MR-README-02-WAVE2`) | `technical-analysis.json` (`2.3.0`) |
| **Плоскость исполнения** | `AI-Governance-Specs` · `npm-package-and-contract-registry` | `package.json`, `scripts/sync-i18n-keys.mjs` |
| **Критичность и готовность** | `Tier-1-Mission-Critical` · **`89%`** (`AUDIT-v2026.12.19-R3`) | `FORENSIC_DOSSIER.md` |
| **Базовый коммит SHA** | `6ad6bca3cdce71ce09eab2c80c6aa106544b5541` (`origin/main`) | `git rev-parse origin/main` |
| **Объём кодовой базы** | `293` отслеживаемых файла (`272` SVG = `1,84 МБ`, `7` JSON-словарей = `678,9 КБ`, `0` `.pyc`) · `313` строк скриптов/конфигов/воркфлоу (`339` строк кода всего) | Детерминированный Git + AST аудит |
| **Символы и тесты** | **`11`** проиндексированных символов · **`2`** теста `node:test` в **`1`** файле (`26` строк, `100%` пройдено) | `i18n-engine.symbols.json` |
| **Атомарно связанные узлы** | `shared-contracts`, `shared-sdk`, `ui-ux`, `web-nextjs`, `app-reactjs`, `sso-web`, `admin-panel`, `shop-3d-web`, `faqhub-web`, `audit-engine`, `ci-actions` | Межрепозиторная проверка контрактов |

---

## 2. Межрепозиторная архитектура и диаграммы потоков данных

### 2.1 Диаграмма распространения контрактов локализации

```mermaid
flowchart LR
    REG["registry/locales.json<br/>(7 локалей · базовый fa-IR RTL)"] --> SYNC["scripts/sync-i18n-keys.mjs<br/>(Паритет ключей + SHA-256)"]
    DICT["lang/{fa,en,ar,ru,zh,tr,ja}.json<br/>(1 819 синхронизированных ключей)"] --> SYNC
    FLAGS["flags/*.svg<br/>(7 активных флагов реестра)"] --> SYNC
    SYNC --> DIST["dist/i18n-manifest.json<br/>dist/index.mjs + dist/index.d.ts"]
    DIST -->|"bundle_sha256:<br/>dce100d2e74e3609..."| SC["WORLD-OF-METARANG/shared-contracts<br/>i18n/locales-manifest.json"]
    SC -->|"sync-contracts.mjs"| SDK["WORLD-OF-METARANG/shared-sdk<br/>src/i18n/locales.ts"]
    SDK --> FE["6 веб-фронтендов<br/>web-nextjs · app-reactjs · sso-web<br/>admin-panel · shop-3d-web · faqhub-web"]
    REG --> UI["WORLD-OF-METARANG/ui-ux<br/>Типографика 7 языков и RTL/LTR"]
    REG --> AUD["WORLD-OF-METARANG/audit-engine<br/>Управление 7-язычными README"]
```

### 2.2 Последовательность детерминированной синхронизации ключей и контрактов

```mermaid
sequenceDiagram
    autonumber
    participant Dev as Разработчик / ИИ-агент
    participant I18N as i18n-engine (sync-i18n-keys.mjs)
    participant Test as node:test (i18n-parity.test.mjs)
    participant SC as shared-contracts (locales-manifest.json)
    participant SDK as shared-sdk (src/i18n/locales.ts)
    participant CI as ci-actions@v2 (4 обязательных шлюза)

    Dev->>I18N: Обновление lang/*.json или registry/locales.json
    Dev->>I18N: npm run build (проверка 7 локалей, 1 819 ключей, запрет пустого ключа "")
    I18N->>I18N: Вычисление SHA-256 по локалям и общего bundle_sha256
    I18N-->>Dev: Генерация dist/i18n-manifest.json, dist/index.mjs и dist/index.d.ts
    Dev->>Test: npm test && npm run lint (--check)
    Test-->>Dev: Успешно пройдены 2/2 проверки паритета и RTL/LTR
    Dev->>SC: Синхронизация bundle_sha256 в i18n/locales-manifest.json
    SC->>SDK: Регенерация src/i18n/locales.ts через sync-contracts.mjs
    Dev->>CI: Открытие PR (Task-UID + Citizen-ID + DCO -s)
    CI-->>Dev: Пройдены governance, auto-ci, security-gate и ai-spec-gate
```

---

## 3. Анатомия кодовой базы и полная таблица экспортируемых символов

### 3.1 Структура репозитория
- `registry/locales.json` (`71` строка) — Авторитетный реестр 7 локалей (`schema_version: "1.1.0"`, `default_locale: "fa"`, коды BCP-47, направление `rtl`/`ltr` и пути к флагам SVG).
- `lang/{fa,en,ar,ru,zh,tr,ja}.json` (`1 819` ключей в каждом файле, всего `678,9 КБ`) — Плоские JSON-словари с числовыми ключами (`"1"`–`"1929"`, без пустого ключа `""`, без дубликатов ключей, окончания строк LF).
- `scripts/sync-i18n-keys.mjs` (`149` строк) — Валидатор паритета ключей на Node.js 22 без внешних зависимостей, генератор SHA-256 манифеста и проверка дрейфа `--check`.
- `dist/i18n-manifest.json`, `dist/index.mjs` (`113` строк), `dist/index.d.ts` (`30` строк) — Автоматически генерируемый ESM-пакет, декларации TypeScript и криптографический манифест.
- `flags/*.svg` (`272` файла, `1,84 МБ`) — Иконки флагов (`7` активных флагов реестра: `ir.svg`, `gb.svg`, `arab.svg`, `ru.svg`, `cn.svg`, `tr.svg`, `jp.svg`; `265` неиспользуемых файлов запланированы к очистке в `MR-I18N-05`).
- `tests/i18n-parity.test.mjs` (`26` строк) — Тесты `node:test` для проверки паритета ключей и направления RTL/LTR.
- `.github/workflows/metarang-core.yml` (`61` строка) и `.github/CODEOWNERS` (`35` строк) — Вызов `ci-actions@v2` и политика владения кодом `@hosseinqadiri`.

### 3.2 Полная таблица проиндексированных символов (`code-graph/snapshots/repos/i18n-engine.symbols.json`)

| Имя символа | Тип | Экспорт | Файл и строка | Сигнатура / Назначение |
| :--- | :--- | :---: | :--- | :--- |
| `I18N_MANIFEST` | `const` | Да | `dist/index.mjs:6` | Замороженный манифест (`schema_version`, `bundle_sha256`, `locales[]`) |
| `SUPPORTED_LOCALES` | `const` | Да | `dist/index.mjs:99` | `Object.freeze(["fa", "en", "ar", "ru", "zh", "tr", "ja"])` |
| `RTL_LOCALES` | `const` | Да | `dist/index.mjs:100` | `Object.freeze(["fa", "ar"])` |
| `isRtlLocale` | `function` | Да | `dist/index.mjs:105` | `(code: string): boolean` — Определяет `fa`/`ar` как RTL |
| `loadLocaleDictionary` | `function` | Да | `dist/index.mjs:108` | `(code: LocaleCode): Record<string, string>` — Загружает проверенный `lang/<code>.json` |
| `LocaleCode` | `type` | Да | `dist/index.d.ts:1` | `"fa" \| "en" \| "ar" \| "ru" \| "zh" \| "tr" \| "ja"` |
| `LocaleManifestEntry` | `interface` | Да | `dist/index.d.ts:2` | Дескриптор локали с `bcp47`, `dir`, `flag`, `keyCount`, `sha256` |
| `I18nManifest` | `interface` | Да | `dist/index.d.ts:14` | Корневой контракт манифеста (`bundle_sha256`, `total_locales`, `locales[]`) |
| `LOCALE_FILES` | `const` | Внутр. | `scripts/sync-i18n-keys.mjs:9` | Замороженная карта 7 кодов локалей в пути `lang/*.json` |
| `sha256Hex` | `function` | Внутр. | `scripts/sync-i18n-keys.mjs:19` | `(s: string): string` — Детерминированный UTF-8 SHA-256 hex-дайджест |
| `MetaRang Unified Governance & CI` | `workflow` | CI | `.github/workflows/metarang-core.yml:1` | Единые шлюзы управления, auto-ci, безопасности и AI Spec `ci-actions@v2` |

---

## 4. Матрица верификации контрактов SHA-256 и пример использования

### 4.1 Подтверждённая матрица криптографического паритета 3 репозиториев (`bundle_sha256 = dce100d2e74e3609a89bb7e4de4b044de8bc044cde9c78950c698ea9f91b06f9`)

Все приведённые ниже хеши **на 100% идентичны** в `i18n-engine/dist/i18n-manifest.json`, `shared-contracts/i18n/locales-manifest.json` и `shared-sdk/src/i18n/locales.ts`:

| Код | BCP-47 | Язык | Самоназвание | Напр. | По умолч. | Флаг | Ключей | Подтверждённый SHA-256 |
| :---: | :---: | :--- | :--- | :---: | :---: | :--- | :---: | :--- |
| `fa` | `fa-IR` | Persian | فارسی | **RTL** | **Да** | `flags/ir.svg` | `1 819` | `5a15534b574d107817e48adf4497d05f0c5dd407d141e84349d415df3c141738` |
| `en` | `en-US` | English | English | LTR | Нет | `flags/gb.svg` | `1 819` | `5870d8bd04d149865d73f830be0c26aa65519da1fd9b97cd2156b2b4d1d53e5d` |
| `ar` | `ar-SA` | Arabic | العربية | **RTL** | Нет | `flags/arab.svg` | `1 819` | `90cc31a3238e6d0d4b8f1c16c45a7c793198a1280898328826bb274f02b2baa3` |
| `ru` | `ru-RU` | Russian | Русский | LTR | Нет | `flags/ru.svg` | `1 819` | `d0d1aac5c2af076f0840e20481d711ef4a541f6aad3c996384633d9750f44825` |
| `zh` | `zh-CN` | Chinese (Simplified) | 简体中文 | LTR | Нет | `flags/cn.svg` | `1 819` | `fd921d439c6de4c0dea06dfdb2e2aa59a7a29fe0d4f0a63c768c9dc2a7451ac9` |
| `tr` | `tr-TR` | Turkish | Türkçe | LTR | Нет | `flags/tr.svg` | `1 819` | `4a4492edc69cf019d40c0e7a8d887bd0b2c20f51cef3a64a71ed2b161e44e3bf` |
| `ja` | `ja-JP` | Japanese | 日本語 | LTR | Нет | `flags/jp.svg` | `1 819` | `bcb605a2612fc8d018be11d5aea7dac347098470c87614af527e2f91ff17a585` |

### 4.2 Пример использования ESM-пакета

```javascript
import {
  I18N_MANIFEST,
  SUPPORTED_LOCALES,
  isRtlLocale,
  loadLocaleDictionary,
} from "@world-of-metarang/i18n-engine";

const locale = "ru";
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

> **Предупреждение аудита безопасности (`SEC-I18N-01` / `PERF-I18N-01`):** До выполнения `MR-I18N-01` и `MR-I18N-04` обязательно проверяйте пользовательский код локали через `SUPPORTED_LOCALES.includes(code)` перед вызовом `loadLocaleDictionary(code)` (для защиты от обращения к цепочке прототипов, например `"constructor"`) и кэшируйте словари в памяти SSR/сервера.

---

## 5. Точные команды установки, синхронизации, сборки и тестирования

У `i18n-engine` **ноль внешних npm runtime-зависимостей**, пакет работает напрямую на **Node.js `>= 22.0.0`**:

```bash
# 1. Проверить версию Node.js (>= 22.0.0)
node -v

# 2. Проверить паритет ключей и SHA-256 манифеста без изменения dist/
npm run lint
npm run typecheck

# 3. Пересобрать dist/i18n-manifest.json, dist/index.mjs и dist/index.d.ts
npm run build

# 4. Запустить встроенные тесты паритета и RTL/LTR
npm test
```

---

## 6. Матрица конфигурации среды выполнения

| Параметр / Экспорт | Значение / Требование | Область | Примечания |
| :--- | :--- | :--- | :--- |
| **Среда Node.js** | `>= 22.0.0` (`"type": "module"`) | Сборка / Тесты / Сервер | Использует `node:crypto`, `node:fs`, `node:path`, `node:url`, `node:test` |
| **Переменные окружения** | Не требуются (`0` переменных) | Все | Полностью детерминированный JSON-пакет без секретов |
| **Точка входа `.`** | `./dist/index.mjs` + `./dist/index.d.ts` | Потребители ESM | Генерируется скриптом `scripts/sync-i18n-keys.mjs` |
| **Подпуть `./manifest`** | `./dist/i18n-manifest.json` | Аудиторы контрактов | Используется в `shared-contracts` и `shared-sdk` |
| **Подпуть `./locales`** | `./registry/locales.json` | Инструменты / `audit-engine` | Главный реестр описаний 7 локалей |
| **Базовая локаль по умолч.** | `fa` (`fa-IR`, `dir="rtl"`, `isDefault: true`) | Вся платформа | Согласовано с базовым стандартом Dark Mode + RTL Persian |

---

## 7. Четыре обязательных шлюза `ci-actions@v2` (Zero-Override)

Каждый Pull Request в `main` или `staging` проверяется через `.github/workflows/metarang-core.yml` с вызовом `WORLD-OF-METARANG/ci-actions@v2`:

1. **`governance` (`reusable-pr-governance.yml@v2`):** Проверяет заголовок Conventional Commit, `Task-UID`, `Citizen-ID`, подписи DCO (`git commit -s`), закрытие связанной задачи и отметки DCO/лицензии.
2. **`auto-ci` (`reusable-auto-ci.yml@v2`):** Выполняет валидацию JSON, `npm run lint` и `npm test` (`tests/i18n-parity.test.mjs`).
3. **`security-gate` (`reusable-security-gate.yml@v2`):** Запускает Gitleaks, Semgrep SAST, Trivy, контроль окончаний строк LF и 40-символьное закрепление SHA действий без встроенных обходов сканеров.
4. **`ai-spec-gate` (`reusable-ai-spec-gate.yml@v2`):** Проверяет критерии приёмки PR, наличие двуязычного `docs/tasks/<TASK-UID>/README.md` и паритет всех 7 языков относительно подзадачи репозитория.

> **Зафиксированный базовый долг CI (`MR-I18N-02`):** В `origin/main` строка 37 `.github/workflows/metarang-core.yml` указывает `ai-spec-gate.needs: [governance]` без `security-gate` и широкие глобальные права `write`; исправление запланировано в `WORLD-OF-METARANG/task-hub`.

---

## 8. Issue-First процесс `task-hub`, начисление XP и 5 хранилищ управления

Все изменения выполняются через единую точку входа **Метавселенной Метаранг**:

1. До отправки ветки найдите задачу волны в `WORLD-OF-METARANG/task-hub` (эпик `#97` / волна `#101` для `MR-README-02-WAVE2`) и свяжите подзадачу репозитория (`WORLD-OF-METARANG/i18n-engine#<num>`) через GitHub Sub-Issues API.
2. Подписывайте каждый коммит флагом `git commit -s`, добавляйте двуязычный отчёт `docs/tasks/<TASK-UID>/README.md` и заполняйте 4-секционный шаблон PR (`Task-UID`, `Citizen-ID`, `Parent Hub Issue`, `Closes WORLD-OF-METARANG/i18n-engine#<num>`).
3. Подтверждённые вклады автоматически фиксируются в реестре **XP Equity** и международном open-source резюме `WORLD-OF-METARANG/task-hub`.

### Синхронизированные ссылки на 5 хранилищ управления (`AUDIT-v2026.12.19-R3`)
- **Хранилище 1 (`audit-engine`):** `catalog/ui-ux-design-systems/i18n-engine/FORENSIC_DOSSIER.md` и `technical-analysis.json` (`schema_version: 2.3.0`)
- **Хранилище 2 (`code-graph`):** `snapshots/repos/i18n-engine.symbols.json`
- **Хранилище 3 (`repo-topology`):** `topology/agents-guides/i18n-engine.GEMINI.md`
- **Хранилище 4 (`executive-specs`):** `architecture/dossiers/ui-ux-design-systems/i18n-engine-charter.md`
- **Хранилище 5 (`metarang-media`):** `geo-dossiers/i18n-engine.md`

</div>

---

<!-- METARANG-GOV-GRAPH:START -->
## Живой граф управления, межрепозиторной топологии и Master Sheet

![GOV-STAGE-11](https://img.shields.io/badge/Governance-PR_%E2%86%92_main_(ci--actions%40v2)-10b981)

- **Каноническая роль и слой:** `i18n-engine` · `backend` / `backend-distributed` (`ci_profile: i18n-json`) — 7-locale canonical localization dictionary & SHA-256 integrity bundle engine | موتور ترجمه ۷زبانه و بسته یکپارچگی SHA-256 واژگان متارنگ
- **Маршрут доставки GOV-STAGE-11:** Стандартный защищённый `PR -> main` (`dokploy_stage_enabled: false`)
- **Репозитории плоскости управления:** [`.github`](https://github.com/WORLD-OF-METARANG/.github) · [`task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) · [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) · [`repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) · [`code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) · [`audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) · [`ai-mcp-server`](https://github.com/WORLD-OF-METARANG/ai-mcp-server) · [`github-bale-router`](https://github.com/WORLD-OF-METARANG/github-bale-router) · [`core-algorithms`](https://github.com/WORLD-OF-METARANG/core-algorithms) · [Живая Конституция `v2.3.0`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/constitution/governance-constitution.json)
- **Поставщики вверх по потоку (Upstream):** [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions)
- **Потребители вниз по потоку (`LOCKSTEP`):** Нет (независимый узел)
- **Каталогизированные алгоритмы ядра (`GOV-ALGO-10`):** [`ALG-MFL-07`](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/scripts/sync-i18n-keys.mjs#L19-L21) (sha256Hex) · [Центральный реестр](https://github.com/WORLD-OF-METARANG/core-algorithms/blob/main/catalog/algorithms-registry.json)
- **Единая таблица Master Google Sheet (10 вкладок, публичные ссылки):** [1. `Discussions_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1003#gid=1003) · [2. `Repo_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=0#gid=0) · [3. `Issues_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1002#gid=1002) · [4. `Dashboard_Summary`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1001#gid=1001) · [5. `Repo_Readmes_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=656180027#gid=656180027) · [6. `Org_Audit_Snapshots`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1005#gid=1005) · [7. `Contributors_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=483767247#gid=483767247) · [8. `Forensic_Bugs_Tracker`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=491700838#gid=491700838) · [9. `Historical_Tasks_Catalog`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=25717900#gid=25717900) · [10. `Core_Algorithms_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1804485187#gid=1804485187)
<!-- METARANG-GOV-GRAPH:END -->
