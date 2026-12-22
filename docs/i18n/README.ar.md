<!-- METARANG-7LANG-HEADER-START -->
<!-- METARANG-DOC-REV: 2026-12-20T20:34:06Z | 8276ab61f370 -->
<div dir="rtl" lang="ar-SA" itemscope itemtype="https://schema.org/SoftwareSourceCode">
  <meta itemprop="name" content="WORLD-OF-METARANG / i18n-engine" />
  <meta itemprop="codeRepository" content="https://github.com/WORLD-OF-METARANG/i18n-engine" />
  <meta itemprop="programmingLanguage" content="Node.js 22 ESM, TypeScript Declarations, JSON, SVG" />
  <meta itemprop="license" content="https://www.gnu.org/licenses/agpl-3.0" />
  <meta itemprop="version" content="AUDIT-v2026.12.19-R3" />
  <meta itemprop="inLanguage" content="ar-SA" />

![Audit Version](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-audit-version.svg) ![40-Repo Readiness](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-stability.svg) ![8 Operational Flows](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-operational-flows.svg)

**اللغات الرسمية (٧/٧):** [English](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/README.md) · [فارسی](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/docs/i18n/README.fa.md) · [العربية](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/docs/i18n/README.ar.md) · [Русский](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/docs/i18n/README.ru.md) · [简体中文](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/docs/i18n/README.zh.md) · [Türkçe](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/docs/i18n/README.tr.md) · [日本語](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/docs/i18n/README.ja.md)

> **الدور المعماري (`ui-ux-design-systems` · `REPO-024`):** السجل المرجعي للتوطين بسبع لغات (خط الأساس الفارسي RTL `fa-IR` إلى جانب `en-US` و`ar-SA` و`ru-RU` و`zh-CN` و`tr-TR` و`ja-JP`)، ومزامن تطابق المفاتيح الحتمي، ومحرك بيان التجزئة `SHA-256` (`bundle_sha256`)، ومستودع أعلام SVG لمنظومة **عالم متارنغ (ميتافيرس الألوان)** (`WORLD-OF-METARANG`) المكونة من ٤٠ مستودعاً.
<!-- METARANG-7LANG-HEADER-END -->

# WORLD-OF-METARANG / `i18n-engine` (`REPO-024`)

المرجع الرسمي لـ **سجل التوطين باللغات السبع ومزامن تطابق المفاتيح الحتمي ومحرك البيان التشفيري** (`@world-of-metarang/i18n-engine@1.1.0` بترخيص `GNU AGPL-3.0-only`) لعالم الميتافيرس الموازي ثلاثي الأبعاد مفتوح المصدر **عالم متارنغ (ميتافيرس الألوان)**. بُنيت الحزمة على **Node.js 22 ESM** دون أي اعتمادات خارجية، وتدير `1,819` مفتاح ترجمة متطابقاً عبر جميع اللغات السبع الرسمية مع اعتماد **الفارسية (`fa-IR`، من اليمين إلى اليسار RTL)** كلغة أساس افتراضية (`default_locale: "fa"`) وتطابق كامل بنسبة `100%` بايتاً ببايت لبصمة `bundle_sha256` عبر `shared-contracts` و`shared-sdk`.

---

## ١. الدور المعماري وجدول التصنيف الحوكمي رباعي الأبعاد (4D Taxonomy)

يمثّل `WORLD-OF-METARANG/i18n-engine` (`REPO-024`) المصدر الوحيد للحقيقة لنصوص واجهة المستخدم متعددة اللغات وبيانات اللغات الوصفية (`bcp47` و`dir` و`flag` و`isDefault`) وبصمات `SHA-256` المستهلكة عبر واجهات الويب الست (`web-nextjs` و`app-reactjs` و`sso-web` و`admin-panel` و`shop-3d-web` و`faqhub-web`) وشبكة العقود (`shared-contracts` و`shared-sdk`) ومحرك التدقيق (`audit-engine`). جرى التحقق من كل قيمة أدناه مقابل الالتزام المرجعي `6ad6bca3cdce71ce09eab2c80c6aa106544b5541` (`AUDIT-v2026.12.19-R3`).

| البعد الحوكمي | القيمة الموثّقة ميدانياً | مصدر الدليل |
| :--- | :--- | :--- |
| **معرّف المستودع والاسم** | `REPO-024` · `WORLD-OF-METARANG/i18n-engine` | `audit-engine/catalog/index-40-repos.json` |
| **الحزمة والإصدار** | `@world-of-metarang/i18n-engine@1.1.0` (`AGPL-3.0-only`، ESM) | `package.json`, `LICENSE` |
| **الفرع العلمي** | `ui-ux-design-systems` (`stage4-ui-i18n`، الموجة `MR-README-02-WAVE2`) | `technical-analysis.json` (`2.3.0`) |
| **مستوى التنفيذ** | `AI-Governance-Specs` · `npm-package-and-contract-registry` | `package.json`, `scripts/sync-i18n-keys.mjs` |
| **مستوى الحرجية والجاهزية** | `Tier-1-Mission-Critical` · **`89%`** (`AUDIT-v2026.12.19-R3`) | `FORENSIC_DOSSIER.md` |
| **تجزئة الالتزام المرجعي** | `6ad6bca3cdce71ce09eab2c80c6aa106544b5541` (`origin/main`) | `git rev-parse origin/main` |
| **حجم الشيفرة البرمجية** | `293` ملفاً متتبَّعاً (`272` ملف SVG بحجم `1.84 MB`، `7` قواميس JSON بحجم `678.9 KB`، `0` ملف `.pyc`) · `313` سطر نص برمجي/إعدادات/سير عمل (`339` سطراً إجمالاً) | فحص Git وAST الحتمي |
| **الرموز والاختبارات** | **`11`** رمزاً مفهرساً · **`2`** اختبار `node:test` في ملف اختبار **`1`** (`26` سطراً، نجاح `100%`) | `i18n-engine.symbols.json` |
| **النظراء ذوو القفل الذري** | `shared-contracts`, `shared-sdk`, `ui-ux`, `web-nextjs`, `app-reactjs`, `sso-web`, `admin-panel`, `shop-3d-web`, `faqhub-web`, `audit-engine`, `ci-actions` | تدقيق العقود العابرة للمستودعات |

---

## ٢. البنية المعمارية العابرة للمستودعات ومخططات تدفق البيانات

### ٢.١ مخطط انتشار عقود التوطين

```mermaid
flowchart LR
    REG["registry/locales.json<br/>(٧ لغات · أساس fa-IR RTL)"] --> SYNC["scripts/sync-i18n-keys.mjs<br/>(تطابق المفاتيح + SHA-256)"]
    DICT["lang/{fa,en,ar,ru,zh,tr,ja}.json<br/>(١٬٨١٩ مفتاحاً متطابقاً لكل لغة)"] --> SYNC
    FLAGS["flags/*.svg<br/>(٧ أعلام نشطة في السجل)"] --> SYNC
    SYNC --> DIST["dist/i18n-manifest.json<br/>dist/index.mjs + dist/index.d.ts"]
    DIST -->|"bundle_sha256:<br/>dce100d2e74e3609..."| SC["WORLD-OF-METARANG/shared-contracts<br/>i18n/locales-manifest.json"]
    SC -->|"sync-contracts.mjs"| SDK["WORLD-OF-METARANG/shared-sdk<br/>src/i18n/locales.ts"]
    SDK --> FE["٦ واجهات ويب<br/>web-nextjs · app-reactjs · sso-web<br/>admin-panel · shop-3d-web · faqhub-web"]
    REG --> UI["WORLD-OF-METARANG/ui-ux<br/>طباعة ٧ لغات وتوجيه RTL/LTR"]
    REG --> AUD["WORLD-OF-METARANG/audit-engine<br/>حوكمة README باللغات السبع"]
```

### ٢.٢ مخطط تسلسل مزامنة المفاتيح والعقود الحتمي

```mermaid
sequenceDiagram
    autonumber
    participant Dev as المطوّر / الوكيل الذكي
    participant I18N as i18n-engine (sync-i18n-keys.mjs)
    participant Test as node:test (i18n-parity.test.mjs)
    participant SC as shared-contracts (locales-manifest.json)
    participant SDK as shared-sdk (src/i18n/locales.ts)
    participant CI as ci-actions@v2 (البوابات الأربع الصارمة)

    Dev->>I18N: تعديل lang/*.json أو registry/locales.json
    Dev->>I18N: تشغيل npm run build (التحقق من ٧ لغات و١٬٨١٩ مفتاحاً ومنع المفتاح الفارغ "")
    I18N->>I18N: حساب بصمة SHA-256 لكل لغة والبصمة المجمعة bundle_sha256
    I18N-->>Dev: توليد dist/i18n-manifest.json وdist/index.mjs وdist/index.d.ts
    Dev->>Test: تشغيل npm test && npm run lint (--check)
    Test-->>Dev: نجاح ٢/٢ اختبارات تطابق المفاتيح وتصنيف RTL/LTR
    Dev->>SC: مزامنة bundle_sha256 في i18n/locales-manifest.json
    SC->>SDK: إعادة توليد src/i18n/locales.ts عبر sync-contracts.mjs
    Dev->>CI: فتح طلب سحب PR (Task-UID + Citizen-ID + توقيع DCO -s)
    CI-->>Dev: اجتياز governance وauto-ci وsecurity-gate وai-spec-gate
```

---

## ٣. تشريح الشيفرة المصدرية وجدول الرموز المصدَّرة الكامل

### ٣.١ شجرة المستودع
- `registry/locales.json` (`71` سطراً) — السجل المرجعي للغات السبع (`schema_version: "1.1.0"`، `default_locale: "fa"`، وسوم BCP-47، اتجاه `rtl`/`ltr`، ومسارات أعلام SVG).
- `lang/{fa,en,ar,ru,zh,tr,ja}.json` (`1,819` مفتاحاً لكل ملف، إجمالي `678.9 KB`) — قواميس JSON مسطّحة ذات مفاتيح رقمية (`"1"`–`"1929"`، دون مفتاح فارغ `""`، دون مفاتيح مكررة، وبنهايات أسطر LF).
- `scripts/sync-i18n-keys.mjs` (`149` سطراً) — مدقق تطابق المفاتيح على Node.js 22 دون اعتمادات خارجية، وباني بيان SHA-256، وبوابة كشف الانحراف `--check`.
- `dist/i18n-manifest.json` و`dist/index.mjs` (`113` سطراً) و`dist/index.d.ts` (`30` سطراً) — حزمة ESM المولّدة آلياً، وإعلانات TypeScript، وبيان التجزئة التشفيري.
- `flags/*.svg` (`272` ملفاً، `1.84 MB`) — أيقونات الأعلام (`7` أعلام نشطة في السجل: `ir.svg` و`gb.svg` و`arab.svg` و`ru.svg` و`cn.svg` و`tr.svg` و`jp.svg`؛ و`265` ملفاً غير مستخدم مُدرج للتنظيف في `MR-I18N-05`).
- `tests/i18n-parity.test.mjs` (`26` سطراً) — حزمة اختبارات `node:test` لتطابق المفاتيح واتجاه RTL/LTR.
- `.github/workflows/metarang-core.yml` (`61` سطراً) و`.github/CODEOWNERS` (`35` سطراً) — سير عمل `ci-actions@v2` وسياسة ملكية الشيفرة لـ `@hosseinqadiri`.

### ٣.٢ جدول الرموز المفهرسة الكامل (`code-graph/snapshots/repos/i18n-engine.symbols.json`)

| اسم الرمز | النوع | مُصدَّر | الملف والسطر | التوقيع / الدور |
| :--- | :--- | :---: | :--- | :--- |
| `I18N_MANIFEST` | `const` | نعم | `dist/index.mjs:6` | كائن البيان المجمّد (`schema_version`، `bundle_sha256`، `locales[]`) |
| `SUPPORTED_LOCALES` | `const` | نعم | `dist/index.mjs:99` | `Object.freeze(["fa", "en", "ar", "ru", "zh", "tr", "ja"])` |
| `RTL_LOCALES` | `const` | نعم | `dist/index.mjs:100` | `Object.freeze(["fa", "ar"])` |
| `isRtlLocale` | `function` | نعم | `dist/index.mjs:105` | `(code: string): boolean` — تصنيف `fa` و`ar` كاتجاه RTL |
| `loadLocaleDictionary` | `function` | نعم | `dist/index.mjs:108` | `(code: LocaleCode): Record<string, string>` — تحميل `lang/<code>.json` المتحقق منه |
| `LocaleCode` | `type` | نعم | `dist/index.d.ts:1` | `"fa" \| "en" \| "ar" \| "ru" \| "zh" \| "tr" \| "ja"` |
| `LocaleManifestEntry` | `interface` | نعم | `dist/index.d.ts:2` | واصف كل لغة متضمناً `bcp47` و`dir` و`flag` و`keyCount` و`sha256` |
| `I18nManifest` | `interface` | نعم | `dist/index.d.ts:14` | عقد البيان الجذري (`bundle_sha256`، `total_locales`، `locales[]`) |
| `LOCALE_FILES` | `const` | داخلي | `scripts/sync-i18n-keys.mjs:9` | خريطة ثابتة تربط رموز اللغات السبع بملفات `lang/*.json` |
| `sha256Hex` | `function` | داخلي | `scripts/sync-i18n-keys.mjs:19` | `(s: string): string` — حساب بصمة SHA-256 ست عشرية حتمية بترميز UTF-8 |
| `MetaRang Unified Governance & CI` | `workflow` | CI | `.github/workflows/metarang-core.yml:1` | بوابات `ci-actions@v2` الموحدة للحوكمة والاختبار والأمان ومواصفات الذكاء الاصطناعي |

---

## ٤. مصفوفة التحقق من تطابق العقود وبصمات SHA-256 ومثال الاستخدام

### ٤.١ مصفوفة التطابق التشفيري عبر ثلاثة مستودعات (`bundle_sha256 = dce100d2e74e3609a89bb7e4de4b044de8bc044cde9c78950c698ea9f91b06f9`)

تتطابق جميع البصمات التالية بنسبة **100%** بين `i18n-engine/dist/i18n-manifest.json` و`shared-contracts/i18n/locales-manifest.json` و`shared-sdk/src/i18n/locales.ts`:

| الرمز | BCP-47 | اللغة | الاسم الأصلي | الاتجاه | افتراضي | ملف العلم | المفاتيح | بصمة SHA-256 الموثّقة |
| :---: | :---: | :--- | :--- | :---: | :---: | :--- | :---: | :--- |
| `fa` | `fa-IR` | Persian | فارسی | **RTL** | **نعم** | `flags/ir.svg` | `1,819` | `5a15534b574d107817e48adf4497d05f0c5dd407d141e84349d415df3c141738` |
| `en` | `en-US` | English | English | LTR | لا | `flags/gb.svg` | `1,819` | `5870d8bd04d149865d73f830be0c26aa65519da1fd9b97cd2156b2b4d1d53e5d` |
| `ar` | `ar-SA` | Arabic | العربية | **RTL** | لا | `flags/arab.svg` | `1,819` | `90cc31a3238e6d0d4b8f1c16c45a7c793198a1280898328826bb274f02b2baa3` |
| `ru` | `ru-RU` | Russian | Русский | LTR | لا | `flags/ru.svg` | `1,819` | `d0d1aac5c2af076f0840e20481d711ef4a541f6aad3c996384633d9750f44825` |
| `zh` | `zh-CN` | Chinese (Simplified) | 简体中文 | LTR | لا | `flags/cn.svg` | `1,819` | `fd921d439c6de4c0dea06dfdb2e2aa59a7a29fe0d4f0a63c768c9dc2a7451ac9` |
| `tr` | `tr-TR` | Turkish | Türkçe | LTR | لا | `flags/tr.svg` | `1,819` | `4a4492edc69cf019d40c0e7a8d887bd0b2c20f51cef3a64a71ed2b161e44e3bf` |
| `ja` | `ja-JP` | Japanese | 日本語 | LTR | لا | `flags/jp.svg` | `1,819` | `bcb605a2612fc8d018be11d5aea7dac347098470c87614af527e2f91ff17a585` |

### ٤.٢ مثال الاستخدام لحزمة ESM

<div dir="ltr">

```javascript
import {
  I18N_MANIFEST,
  SUPPORTED_LOCALES,
  isRtlLocale,
  loadLocaleDictionary,
} from "@world-of-metarang/i18n-engine";

const locale = "ar";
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

> **تنبيه أمني تشخيصي (`SEC-I18N-01` / `PERF-I18N-01`):** إلى حين تنفيذ `MR-I18N-01` و`MR-I18N-04`، تحقّق دائماً من رمز اللغة الوارد من المستخدم عبر `SUPPORTED_LOCALES.includes(code)` قبل استدعاء `loadLocaleDictionary(code)` لمنع البحث عبر سلسلة النماذج الأولية (مثل `"constructor"`)، وقم بتخزين القواميس المحمَّلة مؤقتاً في بيئات الخادم وSSR.

---

## ٥. أوامر التثبيت والمزامنة والبناء والاختبار الدقيقة

لا يحتوي `i18n-engine` على **أي اعتمادات npm خارجية وقت التشغيل** ويعمل أصلياً على **Node.js `>= 22.0.0`**:

<div dir="ltr">

```bash
# 1. التحقق من إصدار Node.js (>= 22.0.0)
node -v

# 2. التحقق من تطابق المفاتيح وبصمة SHA-256 دون تعديل dist/
npm run lint
npm run typecheck

# 3. إعادة بناء dist/i18n-manifest.json وdist/index.mjs وdist/index.d.ts
npm run build

# 4. تشغيل اختبارات تطابق المفاتيح وتصنيف RTL/LTR
npm test
```

</div>

---

## ٦. مصفوفة بيئة التشغيل والتكوين

| المعامل / مسار التصدير | القيمة / المتطلب | النطاق | ملاحظات |
| :--- | :--- | :--- | :--- |
| **بيئة تشغيل Node.js** | `>= 22.0.0` (`"type": "module"`) | البناء / الاختبار / الخادم | يعتمد على `node:crypto` و`node:fs` و`node:path` و`node:url` و`node:test` |
| **متغيرات البيئة** | غير مطلوبة (`0` متغيرات بيئة) | الجميع | حزمة JSON حتمية بالكامل بلا أي أسرار |
| **نقطة الدخول `.`** | `./dist/index.mjs` + `./dist/index.d.ts` | مستهلكو ESM | مولّدة عبر `scripts/sync-i18n-keys.mjs` |
| **المسار الفرعي `./manifest`** | `./dist/i18n-manifest.json` | مدققو العقود | مستهلك عبر `shared-contracts` و`shared-sdk` |
| **المسار الفرعي `./locales`** | `./registry/locales.json` | الأدوات / `audit-engine` | السجل الرئيسي للغات السبع |
| **خط أساس اللغة الافتراضية** | `fa` (`fa-IR`، `dir="rtl"`، `isDefault: true`) | المنظومة بأكملها | متوافق مع خط الأساس للوضع الداكن + RTL في متارنغ |

---

## ٧. حوكمة بوابات الجودة والأمان الأربع `ci-actions@v2` بلا استثناء

يخضع كل طلب سحب PR نحو `main` أو `staging` لملف `.github/workflows/metarang-core.yml` المرتبط بـ `WORLD-OF-METARANG/ci-actions@v2`:

1. **`governance` (`reusable-pr-governance.yml@v2`):** يفرض عنوان Conventional Commit ومعرّف `Task-UID` ومعرّف المواطن `Citizen-ID` وتوقيع DCO (`git commit -s`) وإغلاق التذكرة المرتبطة ومربعات الترخيص المحدَّدة.
2. **`auto-ci` (`reusable-auto-ci.yml@v2`):** ينفّذ التحقق من بنية JSON و`npm run lint` و`npm test` (`tests/i18n-parity.test.mjs`).
3. **`security-gate` (`reusable-security-gate.yml@v2`):** يفرض فحص الأسرار Gitleaks وتحليل Semgrep SAST وفحص Trivy ونهايات أسطر LF وتثبيت SHA من ٤٠ حرفاً دون أي تجاوزات مضمَّنة.
4. **`ai-spec-gate` (`reusable-ai-spec-gate.yml@v2`):** يتحقق من معايير القبول ووجود وثيقة التسليم ثنائية اللغة `docs/tasks/<TASK-UID>/README.md` وتطابق اللغات السبع مقابل التذكرة الفرعية.

> **تحديث خط أساس CI المسجّل (`MR-I18N-02`):** يحدّد السطر ٣٧ من `.github/workflows/metarang-core.yml` في `origin/main` قيمة `ai-spec-gate.needs: [governance]` دون `security-gate` مع صلاحيات كتابة عامة؛ وهو مسجّل للتصحيح المنظّم في `WORLD-OF-METARANG/task-hub`.

---

## ٨. سير عمل `task-hub` وسجل نقاط الخبرة XP وخزائن الحوكمة الخمس

تتبع كل المساهمات نموذج نقطة الدخول الموحدة لمنظومة **عالم متارنغ (ميتافيرس الألوان)**:

1. قبل دفع أي فرع، تحقّق من تذكرة الموجة في `WORLD-OF-METARANG/task-hub` (الملحمة `#97` وتذكرة الموجة الثانية `#101` لـ `MR-README-02-WAVE2`) واربط التذكرة الفرعية للمستودع (`WORLD-OF-METARANG/i18n-engine#<num>`) عبر GitHub Sub-Issues API.
2. وقّع جميع الالتزامات باستخدام `git commit -s`، وأرفق ملف التسليم ثنائي اللغة في `docs/tasks/<TASK-UID>/README.md`، واستكمل قالب PR الرباعي (`Task-UID` و`Citizen-ID` و`Parent Hub Issue` و`Closes WORLD-OF-METARANG/i18n-engine#<num>`).
3. تُحتسب المساهمات المعتمدة تلقائياً في **سجل نقاط الخبرة XP والسيرة الدولية** داخل `WORLD-OF-METARANG/task-hub`.

### روابط خزائن الحوكمة الخمس المتزامنة (`AUDIT-v2026.12.19-R3`)
- **الخزينة ١ (`audit-engine`):** `catalog/ui-ux-design-systems/i18n-engine/FORENSIC_DOSSIER.md` و`technical-analysis.json` (`schema_version: 2.3.0`)
- **الخزينة ٢ (`code-graph`):** `snapshots/repos/i18n-engine.symbols.json`
- **الخزينة ٣ (`repo-topology`):** `topology/agents-guides/i18n-engine.GEMINI.md`
- **الخزينة ٤ (`executive-specs`):** `architecture/dossiers/ui-ux-design-systems/i18n-engine-charter.md`
- **الخزينة ٥ (`metarang-media`):** `geo-dossiers/i18n-engine.md`

---

<!-- METARANG-GOV-GRAPH:START -->
## مخطط الحوكمة الحي وطوبولوجيا المستودعات وجدول البيانات المركزي

![GOV-STAGE-11](https://img.shields.io/badge/Governance-PR_%E2%86%92_main_(ci--actions%40v2)-10b981)

- **الدور المعماري والطبقة:** `i18n-engine` · `backend` / `backend-distributed` (`ci_profile: i18n-json`) — 7-locale canonical localization dictionary & SHA-256 integrity bundle engine | موتور ترجمه ۷زبانه و بسته یکپارچگی SHA-256 واژگان متارنگ
- **مسار التسليم GOV-STAGE-11:** مسار قياسي محكوم بالبوابات `PR -> main` (`dokploy_stage_enabled: false`)
- **مستودعات مستوى التحكم الحوكمي:** [`.github`](https://github.com/WORLD-OF-METARANG/.github) · [`task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) · [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) · [`repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) · [`code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) · [`audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) · [`ai-mcp-server`](https://github.com/WORLD-OF-METARANG/ai-mcp-server) · [`github-bale-router`](https://github.com/WORLD-OF-METARANG/github-bale-router) · [`core-algorithms`](https://github.com/WORLD-OF-METARANG/core-algorithms) · [الدستور الحي `v2.3.0`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/constitution/governance-constitution.json)
- **المزودون الأعلى (Upstream):** [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions)
- **المستهلكون الأدنى (أقران `LOCKSTEP`):** لا يوجد (عقدة مستقلة أو مستوى تحكم)
- **الخوارزميات الأساسية المسجلة (`GOV-ALGO-10`):** [`ALG-MFL-07`](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/scripts/sync-i18n-keys.mjs#L19-L21) (sha256Hex) · [السجل المركزي](https://github.com/WORLD-OF-METARANG/core-algorithms/blob/main/catalog/algorithms-registry.json)
- **جدول Google المركزي ذو 10 علامات تبويب (روابط مباشرة للتعليق):** [1. `Discussions_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1003#gid=1003) · [2. `Repo_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=0#gid=0) · [3. `Issues_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1002#gid=1002) · [4. `Dashboard_Summary`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1001#gid=1001) · [5. `Repo_Readmes_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=656180027#gid=656180027) · [6. `Org_Audit_Snapshots`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1005#gid=1005) · [7. `Contributors_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=483767247#gid=483767247) · [8. `Forensic_Bugs_Tracker`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=491700838#gid=491700838) · [9. `Historical_Tasks_Catalog`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=25717900#gid=25717900) · [10. `Core_Algorithms_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1804485187#gid=1804485187)
<!-- METARANG-GOV-GRAPH:END -->

</div>
