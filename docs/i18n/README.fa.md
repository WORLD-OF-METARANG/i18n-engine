<!-- METARANG-7LANG-HEADER-START -->
<!-- METARANG-DOC-REV: 2026-12-20T20:34:06Z | 8276ab61f370 -->
<div dir="rtl" lang="fa-IR" itemscope itemtype="https://schema.org/SoftwareSourceCode">
  <meta itemprop="name" content="WORLD-OF-METARANG / i18n-engine" />
  <meta itemprop="codeRepository" content="https://github.com/WORLD-OF-METARANG/i18n-engine" />
  <meta itemprop="programmingLanguage" content="Node.js 22 ESM, TypeScript Declarations, JSON, SVG" />
  <meta itemprop="license" content="https://www.gnu.org/licenses/agpl-3.0" />
  <meta itemprop="version" content="AUDIT-v2026.12.19-R3" />
  <meta itemprop="inLanguage" content="fa-IR" />

![Audit Version](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-audit-version.svg) ![40-Repo Readiness](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-stability.svg) ![8 Operational Flows](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-operational-flows.svg)

**زبان‌های رسمی (۷/۷):** [English](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/README.md) · [فارسی](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/docs/i18n/README.fa.md) · [العربية](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/docs/i18n/README.ar.md) · [Русский](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/docs/i18n/README.ru.md) · [简体中文](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/docs/i18n/README.zh.md) · [Türkçe](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/docs/i18n/README.tr.md) · [日本語](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/docs/i18n/README.ja.md)

> **نقش معماری (`ui-ux-design-systems` · `REPO-024`):** رجیستری مرجع بومی‌سازی ۷ زبانه (خط مبنای فارسی راست‌به‌چپ `fa-IR` به همراه `en-US`، `ar-SA`، `ru-RU`، `zh-CN`، `tr-TR`، `ja-JP`)، همگام‌ساز قطعی برابری کلیدها، موتور مانیفست رمزنگاری‌شده `SHA-256` (`bundle_sha256`) و مخزن دارایی‌های SVG پرچم برای اکوسیستم ۴۰ مخزنی **متاورس رنگ (متارنگ)** (`WORLD-OF-METARANG`).
<!-- METARANG-7LANG-HEADER-END -->

# WORLD-OF-METARANG / `i18n-engine` (`REPO-024`)

مرجع رسمی **رجیستری بومی‌سازی ۷ زبانه، همگام‌ساز قطعی برابری کلیدها و موتور مانیفست رمزنگاری‌شده** (`@world-of-metarang/i18n-engine@1.1.0` با مجوز `GNU AGPL-3.0-only`) برای جهان موازی سه‌بعدی و متن‌باز **متاورس رنگ (متارنگ)**. این بسته مبتنی بر **Node.js 22 ESM** بدون وابستگی خارجی، `۱٬۸۱۹` کلید ترجمه هم‌تراز را در تمامی ۷ زبان رسمی با قفل **فارسی (`fa-IR`، راست‌به‌چپ RTL)** به‌عنوان زبان مبنای پیش‌فرض (`default_locale: "fa"`) مدیریت کرده و تطابق ۱۰۰٪ بایت‌به‌بایت `bundle_sha256` را در `shared-contracts` و `shared-sdk` تضمین می‌کند.

---

## ۱. نقش معماری و جدول طبقه‌بندی حاکمیتی چهاربعدی (4D Taxonomy)

مخزن `WORLD-OF-METARANG/i18n-engine` (`REPO-024`) منبع واحد حقیقت برای متون چندزبانه رابط کاربری، فراداده زبان‌ها (`bcp47`، `dir`، `flag`، `isDefault`) و هش‌های رمزنگاری‌شده `SHA-256` در سراسر ۶ فرانت‌اند وب متارنگ (`web-nextjs`، `app-reactjs`، `sso-web`، `admin-panel`، `shop-3d-web`، `faqhub-web`)، شبکه قراردادها (`shared-contracts`، `shared-sdk`) و موتور حاکمیت (`audit-engine`) است. تمامی ارقام زیر بر اساس کامیت پایه `6ad6bca3cdce71ce09eab2c80c6aa106544b5541` (`AUDIT-v2026.12.19-R3`) راستی‌آزمایی شده‌اند.

| بُعد حاکمیتی | مقدار راستی‌آزمایی‌شده | منبع شواهد |
| :--- | :--- | :--- |
| **شناسه و اسلاگ مخزن** | `REPO-024` · `WORLD-OF-METARANG/i18n-engine` | `audit-engine/catalog/index-40-repos.json` |
| **بسته و نسخه** | `@world-of-metarang/i18n-engine@1.1.0` (`AGPL-3.0-only`، ESM) | `package.json`, `LICENSE` |
| **شاخه علمی** | `ui-ux-design-systems` (`stage4-ui-i18n`، موج `MR-README-02-WAVE2`) | `technical-analysis.json` (`2.3.0`) |
| **صفحه اجرا** | `AI-Governance-Specs` · `npm-package-and-contract-registry` | `package.json`, `scripts/sync-i18n-keys.mjs` |
| **سطح بحرانیت و آمادگی** | `Tier-1-Mission-Critical` · **`89%`** (`AUDIT-v2026.12.19-R3`) | `FORENSIC_DOSSIER.md` |
| **هش کامیت پایه** | `6ad6bca3cdce71ce09eab2c80c6aa106544b5541` (`origin/main`) | `git rev-parse origin/main` |
| **ابعاد کدبیس** | `293` فایل ثبت‌شده (`272` SVG با حجم `1.84 MB`، `7` دیکشنری JSON با حجم `678.9 KB`، `0` `.pyc`) · `313` خط اسکریپت/پیکربندی/ورک‌فلو (`339` خط کل کد) | اسکن قطعی Git + AST |
| **نمادها و آزمون‌ها** | **`11`** نماد نمایه‌شده · **`2`** آزمون `node:test` در **`1`** فایل تست (`26` خط، `100%` موفق) | `i18n-engine.symbols.json` |
| **همتایان قفل اتمی** | `shared-contracts`, `shared-sdk`, `ui-ux`, `web-nextjs`, `app-reactjs`, `sso-web`, `admin-panel`, `shop-3d-web`, `faqhub-web`, `audit-engine`, `ci-actions` | ممیزی قراردادهای بین‌مخزنی |

---

## ۲. معماری بین‌مخزنی و نمودارهای جریان داده

### ۲.۱ نمودار انتشار قرارداد بومی‌سازی

```mermaid
flowchart LR
    REG["registry/locales.json<br/>(۷ زبان · مبنای RTL فارسی fa-IR)"] --> SYNC["scripts/sync-i18n-keys.mjs<br/>(برابری کلیدها + SHA-256)"]
    DICT["lang/{fa,en,ar,ru,zh,tr,ja}.json<br/>(۱٬۸۱۹ کلید هم‌تراز در هر زبان)"] --> SYNC
    FLAGS["flags/*.svg<br/>(۷ پرچم فعال رجیستری)"] --> SYNC
    SYNC --> DIST["dist/i18n-manifest.json<br/>dist/index.mjs + dist/index.d.ts"]
    DIST -->|"bundle_sha256:<br/>dce100d2e74e3609..."| SC["WORLD-OF-METARANG/shared-contracts<br/>i18n/locales-manifest.json"]
    SC -->|"sync-contracts.mjs"| SDK["WORLD-OF-METARANG/shared-sdk<br/>src/i18n/locales.ts"]
    SDK --> FE["۶ فرانت‌اند وب<br/>web-nextjs · app-reactjs · sso-web<br/>admin-panel · shop-3d-web · faqhub-web"]
    REG --> UI["WORLD-OF-METARANG/ui-ux<br/>تایپوگرافی ۷ زبانه و RTL/LTR"]
    REG --> AUD["WORLD-OF-METARANG/audit-engine<br/>حاکمیت README هفت‌زبانه"]
```

### ۲.۲ نمودار توالی همگام‌سازی قطعی کلیدها و قراردادها

```mermaid
sequenceDiagram
    autonumber
    participant Dev as توسعه‌دهنده / عامل هوشمند
    participant I18N as i18n-engine (sync-i18n-keys.mjs)
    participant Test as node:test (i18n-parity.test.mjs)
    participant SC as shared-contracts (locales-manifest.json)
    participant SDK as shared-sdk (src/i18n/locales.ts)
    participant CI as ci-actions@v2 (۴ دروازه سخت‌گیرانه)

    Dev->>I18N: ویرایش lang/*.json یا registry/locales.json
    Dev->>I18N: اجرای npm run build (راستی‌آزمایی ۷ زبان، ۱٬۸۱۹ کلید، ممنوعیت کلید تهی "")
    I18N->>I18N: محاسبه SHA-256 هر زبان و هش تجمیعی bundle_sha256
    I18N-->>Dev: تولید dist/i18n-manifest.json، dist/index.mjs و dist/index.d.ts
    Dev->>Test: اجرای npm test && npm run lint (--check)
    Test-->>Dev: عبور موفق ۲/۲ آزمون برابری کلیدها و جهت RTL/LTR
    Dev->>SC: همگام‌سازی bundle_sha256 در i18n/locales-manifest.json
    SC->>SDK: بازتولید src/i18n/locales.ts از طریق sync-contracts.mjs
    Dev->>CI: باز کردن PR (Task-UID + Citizen-ID + امضای DCO -s)
    CI-->>Dev: عبور کامل governance + auto-ci + security-gate + ai-spec-gate
```

---

## ۳. کالبدشکافی کدبیس و جدول کامل نمادهای صادرشده

### ۳.۱ ساختار درختی مخزن
- `registry/locales.json` (`71` خط) — رجیستری مرجع ۷ زبان (`schema_version: "1.1.0"`، `default_locale: "fa"`، برچسب‌های BCP-47، جهت `rtl`/`ltr` و مسیر پرچم‌های SVG).
- `lang/{fa,en,ar,ru,zh,tr,ja}.json` (`1,819` کلید در هر فایل، مجموعاً `678.9 KB`) — دیکشنری‌های تخت با کلید عددی (`"1"` تا `"1929"`، بدون کلید تهی `""`، بدون کلید تکراری خام در JSON، پایان خط LF).
- `scripts/sync-i18n-keys.mjs` (`149` خط) — اعتبارسنج برابری کلیدها در Node.js 22 بدون وابستگی خارجی، مولد مانیفست SHA-256 و گیت تشخیص انحراف `--check`.
- `dist/i18n-manifest.json`، `dist/index.mjs` (`113` خط)، `dist/index.d.ts` (`30` خط) — خروجی خودکار ESM، تعاریف تایپ TypeScript و مانیفست هش رمزنگاری‌شده.
- `flags/*.svg` (`272` فایل، `1.84 MB`) — آیکون‌های پرچم (`7` پرچم فعال در رجیستری: `ir.svg`، `gb.svg`، `arab.svg`، `ru.svg`، `cn.svg`، `tr.svg`، `jp.svg`؛ `265` فایل بلااستفاده برنامه‌ریزی‌شده برای پاک‌سازی در `MR-I18N-05`).
- `tests/i18n-parity.test.mjs` (`26` خط) — مجموعه آزمون `node:test` برای برابری کلیدها و تشخیص جهت RTL/LTR.
- `.github/workflows/metarang-core.yml` (`61` خط) و `.github/CODEOWNERS` (`35` خط) — فراخواننده `ci-actions@v2` و سیاست مالکیت کد `@hosseinqadiri`.

### ۳.۲ جدول کامل نمادهای نمایه‌شده (`code-graph/snapshots/repos/i18n-engine.symbols.json`)

| نام نماد | نوع | صادرشده | فایل و خط | امضا / نقش |
| :--- | :--- | :---: | :--- | :--- |
| `I18N_MANIFEST` | `const` | بله | `dist/index.mjs:6` | شیء مانیفست قفل‌شده (`schema_version`، `bundle_sha256`، `locales[]`) |
| `SUPPORTED_LOCALES` | `const` | بله | `dist/index.mjs:99` | `Object.freeze(["fa", "en", "ar", "ru", "zh", "tr", "ja"])` |
| `RTL_LOCALES` | `const` | بله | `dist/index.mjs:100` | `Object.freeze(["fa", "ar"])` |
| `isRtlLocale` | `function` | بله | `dist/index.mjs:105` | `(code: string): boolean` — طبقه‌بندی `fa` و `ar` به‌عنوان راست‌به‌چپ (RTL) |
| `loadLocaleDictionary` | `function` | بله | `dist/index.mjs:108` | `(code: LocaleCode): Record<string, string>` — بارگذاری ایمن `lang/<code>.json` |
| `LocaleCode` | `type` | بله | `dist/index.d.ts:1` | `"fa" \| "en" \| "ar" \| "ru" \| "zh" \| "tr" \| "ja"` |
| `LocaleManifestEntry` | `interface` | بله | `dist/index.d.ts:2` | توصیف‌گر هر زبان شامل `bcp47`، `dir`، `flag`، `keyCount` و `sha256` |
| `I18nManifest` | `interface` | بله | `dist/index.d.ts:14` | قرارداد مانیفست ریشه (`bundle_sha256`، `total_locales`، `locales[]`) |
| `LOCALE_FILES` | `const` | داخلی | `scripts/sync-i18n-keys.mjs:9` | نگاشت ثابت ۷ کد زبان به مسیرهای `lang/*.json` |
| `sha256Hex` | `function` | داخلی | `scripts/sync-i18n-keys.mjs:19` | `(s: string): string` — محاسبه قطعی هش هگز SHA-256 بر مبنای UTF-8 |
| `MetaRang Unified Governance & CI` | `workflow` | CI | `.github/workflows/metarang-core.yml:1` | دروازه‌های یکپارچه حاکمیت، auto-ci، امنیت و AI Spec در `ci-actions@v2` |

---

## ۴. ماتریس تطابق رمزنگاری SHA-256 قراردادها و نمونه کاربرد

### ۴.۱ ماتریس راستی‌آزمایی‌شده تطابق سه‌مخزنی (`bundle_sha256 = dce100d2e74e3609a89bb7e4de4b044de8bc044cde9c78950c698ea9f91b06f9`)

تمامی هش‌های زیر به‌صورت **۱۰۰٪ یکسان** میان `i18n-engine/dist/i18n-manifest.json`، `shared-contracts/i18n/locales-manifest.json` و `shared-sdk/src/i18n/locales.ts` راستی‌آزمایی شده‌اند:

| کد | BCP-47 | نام انگلیسی | نام بومی | جهت | پیش‌فرض | پرچم SVG | تعداد کلید | هش تاییدشده SHA-256 |
| :---: | :---: | :--- | :--- | :---: | :---: | :--- | :---: | :--- |
| `fa` | `fa-IR` | Persian | فارسی | **RTL** | **بله** | `flags/ir.svg` | `1,819` | `5a15534b574d107817e48adf4497d05f0c5dd407d141e84349d415df3c141738` |
| `en` | `en-US` | English | English | LTR | خیر | `flags/gb.svg` | `1,819` | `5870d8bd04d149865d73f830be0c26aa65519da1fd9b97cd2156b2b4d1d53e5d` |
| `ar` | `ar-SA` | Arabic | العربية | **RTL** | خیر | `flags/arab.svg` | `1,819` | `90cc31a3238e6d0d4b8f1c16c45a7c793198a1280898328826bb274f02b2baa3` |
| `ru` | `ru-RU` | Russian | Русский | LTR | خیر | `flags/ru.svg` | `1,819` | `d0d1aac5c2af076f0840e20481d711ef4a541f6aad3c996384633d9750f44825` |
| `zh` | `zh-CN` | Chinese (Simplified) | 简体中文 | LTR | خیر | `flags/cn.svg` | `1,819` | `fd921d439c6de4c0dea06dfdb2e2aa59a7a29fe0d4f0a63c768c9dc2a7451ac9` |
| `tr` | `tr-TR` | Turkish | Türkçe | LTR | خیر | `flags/tr.svg` | `1,819` | `4a4492edc69cf019d40c0e7a8d887bd0b2c20f51cef3a64a71ed2b161e44e3bf` |
| `ja` | `ja-JP` | Japanese | 日本語 | LTR | خیر | `flags/jp.svg` | `1,819` | `bcb605a2612fc8d018be11d5aea7dac347098470c87614af527e2f91ff17a585` |

### ۴.۲ نمونه کد مصرف بسته ESM

<div dir="ltr">

```javascript
import {
  I18N_MANIFEST,
  SUPPORTED_LOCALES,
  isRtlLocale,
  loadLocaleDictionary,
} from "@world-of-metarang/i18n-engine";

// خط مبنای اصلی: فارسی (fa-IR، راست‌به‌چپ)
const locale = "fa";
const dir = isRtlLocale(locale) ? "rtl" : "ltr"; // "rtl"
const dict = loadLocaleDictionary(locale);

console.log({
  locales: SUPPORTED_LOCALES.length,                 // 7
  keysPerLocale: I18N_MANIFEST.key_count_per_locale, // 1819
  bundleSha256: I18N_MANIFEST.bundle_sha256,         // dce100d2e74e3609...
  dir,
  sampleLoginLabel: dict["1"],
});
```

</div>

> **هشدار امنیتی ممیزی (`SEC-I18N-01` / `PERF-I18N-01`):** تا پیش از ادغام تسک‌های `MR-I18N-01` و `MR-I18N-04`، همواره ورودی کد زبان کاربر را با `SUPPORTED_LOCALES.includes(code)` اعتبارسنجی کنید (جلوگیری از جستجوی پروتوتایپ مانند `"constructor"`) و دیکشنری‌های بارگذاری‌شده را در حافظه سرور/SSR کش نمایید.

---

## ۵. دستورات دقیق نصب، همگام‌سازی، ساخت و آزمون

مخزن `i18n-engine` دارای **صفر وابستگی خارجی npm در زمان اجرا** است و مستقیماً روی **Node.js `>= 22.0.0`** اجرا می‌شود:

<div dir="ltr">

```bash
# ۱. بررسی نسخه Node.js (>= 22.0.0)
node -v

# ۲. راستی‌آزمایی برابری کلیدها و SHA-256 مانیفست بدون تغییر فایل‌های dist/
npm run lint
npm run typecheck

# ۳. بازسازی dist/i18n-manifest.json، dist/index.mjs و dist/index.d.ts
npm run build

# ۴. اجرای مجموعه تست‌های داخلی برابری کلیدها و RTL/LTR
npm test
```

</div>

---

## ۶. ماتریس محیط اجرا و پیکربندی

| پارامتر / مسیر خروجی | مقدار / پیش‌نیاز | دامنه | توضیحات |
| :--- | :--- | :--- | :--- |
| **محیط اجرای Node.js** | `>= 22.0.0` (`"type": "module"`) | ساخت / تست / سرور | استفاده از `node:crypto`، `node:fs`، `node:path`، `node:url` و `node:test` |
| **متغیرهای محیطی** | بدون نیاز (`0` متغیر محیطی) | کل مخزن | بسته کاملاً قطعی مبتنی بر فایل JSON؛ بدون هیچ کلید محرمانه |
| **نقطه ورود بسته `.`** | `./dist/index.mjs` + `./dist/index.d.ts` | مصرف‌کنندگان ESM | تولیدشده توسط `scripts/sync-i18n-keys.mjs` |
| **مسیر فرعی `./manifest`** | `./dist/i18n-manifest.json` | ممیزی قراردادها | مصرف‌شده توسط `shared-contracts` و `shared-sdk` |
| **مسیر فرعی `./locales`** | `./registry/locales.json` | ابزارها / `audit-engine` | رجیستری مرکزی توصیف ۷ زبان |
| **خط مبنای زبان پیش‌فرض** | `fa` (`fa-IR`، `dir="rtl"`، `isDefault: true`) | کل پلتفرم | هم‌راستا با خط مبنای حالت تاریک + فارسی RTL متارنگ |

---

## ۷. حاکمیت چهاردروازه‌ای بدون استثنای `ci-actions@v2`

هر Pull Request روی شاخه‌های `main` یا `staging` توسط `.github/workflows/metarang-core.yml` و از طریق `WORLD-OF-METARANG/ci-actions@v2` کنترل می‌شود:

1. **`governance` (`reusable-pr-governance.yml@v2`):** الزام عنوان Conventional Commit، شناسه `Task-UID`، شناسه شهروندی `Citizen-ID`، امضای DCO (`git commit -s`)، ارجاع به ایشوی مرتبط و تیک خوردن تعهدنامه حقوقی و لایسنس.
2. **`auto-ci` (`reusable-auto-ci.yml@v2`):** اجرای اعتبارسنجی JSON، `npm run lint` و `npm test` (`tests/i18n-parity.test.mjs`).
3. **`security-gate` (`reusable-security-gate.yml@v2`):** اسکن Gitleaks، تحلیل SAST با Semgrep، بررسی Trivy، پایان خط LF و پین کردن ۴۰ کاراکتری SHA برای اکشن‌ها بدون هیچ استثنای خطی.
4. **`ai-spec-gate` (`reusable-ai-spec-gate.yml@v2`):** ارزیابی معیارهای پذیرش PR، وجود فایل تحویل دوزبانه `docs/tasks/<TASK-UID>/README.md` و تطابق ۷ زبانه با زیر‌ایشوی مرتبط.

> **بدهی پایه‌ای CI ثبت‌شده (`MR-I18N-02`):** در شاخه `origin/main` خط ۳۷ فایل `.github/workflows/metarang-core.yml` مقدار `ai-spec-gate.needs: [governance]` بدون `security-gate` تنظیم شده و مجوزهای سراسری `write` دارد که در نقشه راه `WORLD-OF-METARANG/task-hub` برای اصلاح ثبت شده است.

---

## ۸. گردش‌کار ایشومحور `task-hub`، ثبت امتیاز XP و خزانه‌های حاکمیتی

تمامی مشارکت‌ها تابع الگوی تک‌نقطه‌ورود **متاورس رنگ (متارنگ)** هستند:

1. پیش از پوش کردن هر شاخه، ایشوی موج مربوطه در `WORLD-OF-METARANG/task-hub` (اپیک `#97` و موج دوم `#101` برای `MR-README-02-WAVE2`) را بررسی کرده و زیر‌ایشوی مخزن (`WORLD-OF-METARANG/i18n-engine#<num>`) را از طریق GitHub Sub-Issues API متصل نمایید.
2. تمامی کامیت‌ها را با `git commit -s` امضا کنید، گزارش تحویل دوزبانه را در `docs/tasks/<TASK-UID>/README.md` قرار دهید و قالب ۴ بخشی PR (`Task-UID`، `Citizen-ID`، `Parent Hub Issue` و `Closes WORLD-OF-METARANG/i18n-engine#<num>`) را تکمیل نمایید.
3. مشارکت‌های تاییدشده به‌صورت خودکار در **دفترکل منصفانه امتیاز XP و رزومه بین‌المللی** (`WORLD-OF-METARANG/task-hub`) ثبت می‌شوند.

### پیوندهای همگام‌سازی‌شده ۵ خزانه حاکمیتی (`AUDIT-v2026.12.19-R3`)
- **خزانه ۱ (`audit-engine`):** `catalog/ui-ux-design-systems/i18n-engine/FORENSIC_DOSSIER.md` و `technical-analysis.json` (`schema_version: 2.3.0`)
- **خزانه ۲ (`code-graph`):** `snapshots/repos/i18n-engine.symbols.json`
- **خزانه ۳ (`repo-topology`):** `topology/agents-guides/i18n-engine.GEMINI.md`
- **خزانه ۴ (`executive-specs`):** `architecture/dossiers/ui-ux-design-systems/i18n-engine-charter.md`
- **خزانه ۵ (`metarang-media`):** `geo-dossiers/i18n-engine.md`

---

<!-- METARANG-GOV-GRAPH:START -->
## گراف زندهٔ حاکمیت، توپولوژی میان‌مخزنی و گوگل‌شیت مرکزی

![GOV-STAGE-11](https://img.shields.io/badge/Governance-PR_%E2%86%92_main_(ci--actions%40v2)-10b981)

- **نقش رسمی و لایهٔ معماری:** `i18n-engine` · `backend` / `backend-distributed` (`ci_profile: i18n-json`) — 7-locale canonical localization dictionary & SHA-256 integrity bundle engine | موتور ترجمه ۷زبانه و بسته یکپارچگی SHA-256 واژگان متارنگ
- **مسیر تحویل GOV-STAGE-11:** مسیر استاندارد `PR -> main` با گیت‌های حاکمیتی (`dokploy_stage_enabled: false`)
- **مخزن‌های صفحهٔ کنترل حاکمیت:** [`.github`](https://github.com/WORLD-OF-METARANG/.github) · [`task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) · [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) · [`repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) · [`code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) · [`audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) · [`ai-mcp-server`](https://github.com/WORLD-OF-METARANG/ai-mcp-server) · [`github-bale-router`](https://github.com/WORLD-OF-METARANG/github-bale-router) · [`core-algorithms`](https://github.com/WORLD-OF-METARANG/core-algorithms) · [قانون اساسی زنده `v2.3.0`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/constitution/governance-constitution.json)
- **تأمین‌کنندگان بالادستی:** [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions)
- **مصرف‌کنندگان پایین‌دستی (همتایان `LOCKSTEP`):** ندارد (گره مستقل یا صفحهٔ کنترل)
- **الگوریتم‌های ثبت‌شدهٔ هسته (`GOV-ALGO-10`):** [`ALG-MFL-07`](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/scripts/sync-i18n-keys.mjs#L19-L21) (sha256Hex) · [رجیستری مرکزی](https://github.com/WORLD-OF-METARANG/core-algorithms/blob/main/catalog/algorithms-registry.json)
- **گوگل‌شیت مرکزی ۱۰ تبه (لینک‌های مستقیم عمومی با سطح Commenter):** [1. `Discussions_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1003#gid=1003) · [2. `Repo_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=0#gid=0) · [3. `Issues_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1002#gid=1002) · [4. `Dashboard_Summary`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1001#gid=1001) · [5. `Repo_Readmes_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=656180027#gid=656180027) · [6. `Org_Audit_Snapshots`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1005#gid=1005) · [7. `Contributors_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=483767247#gid=483767247) · [8. `Forensic_Bugs_Tracker`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=491700838#gid=491700838) · [9. `Historical_Tasks_Catalog`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=25717900#gid=25717900) · [10. `Core_Algorithms_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1804485187#gid=1804485187)
<!-- METARANG-GOV-GRAPH:END -->

</div>
