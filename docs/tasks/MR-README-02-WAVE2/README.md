# MR-README-02-WAVE2 — Full-Depth 7-Language Documentation & Forensic Governance Handoff (`i18n-engine`)

## English Architecture & Handoff Summary

- **Task-UID:** `MR-README-02-WAVE2`
- **Citizen-ID:** `HM-2000001` (`@hosseinqadiri`)
- **Parent Wave Hub Issue:** `WORLD-OF-METARANG/task-hub#101` (under Epic `WORLD-OF-METARANG/task-hub#97`)
- **Linked Sub-Issue:** `WORLD-OF-METARANG/i18n-engine#24`
- **Audit Baseline:** `AUDIT-v2026.12.19-R3` · **Baseline SHA (`origin/main`):** `6ad6bca3cdce71ce09eab2c80c6aa106544b5541`

### Deliverables
1. Canonical root `README.md` (renamed cleanly from stale lowercase `readme.md` to eliminate case-sensitivity drift) featuring `<!-- METARANG-7LANG-HEADER-START -->`, `Schema.org SoftwareSourceCode` microdata (`AUDIT-v2026.12.19-R3`), 3 live `audit-engine` SVG badges, 7-language switcher, and all 8 code-grounded technical sections including `mermaid` flowchart & sequence diagrams and exact `bundle_sha256` (`dce100d2e74e3609a89bb7e4de4b044de8bc044cde9c78950c698ea9f91b06f9`) verification against `shared-contracts` and `shared-sdk`.
2. Full-depth, un-summarized 8-section translations across all 6 localized docs:
   - `docs/i18n/README.fa.md` (`fa-IR`, `dir="rtl"`)
   - `docs/i18n/README.ar.md` (`ar-SA`, `dir="rtl"`)
   - `docs/i18n/README.ru.md` (`ru-RU`, `dir="ltr"`)
   - `docs/i18n/README.zh.md` (`zh-CN`, `dir="ltr"`)
   - `docs/i18n/README.tr.md` (`tr-TR`, `dir="ltr"`)
   - `docs/i18n/README.ja.md` (`ja-JP`, `dir="ltr"`)
3. Canonical `GEMINI.md` agent guardrail context synchronized with `repo-topology/topology/agents-guides/i18n-engine.GEMINI.md`.
4. Synchronized Stage-4 (`stage4-ui-i18n`) records appended to all 5 Governance Vaults (`audit-engine#10`, `code-graph#8`, `repo-topology#7`, `executive-specs#4`, `metarang-media#109`).

### Local Verification Commands
```bash
npm run lint
npm run build
npm test
```

---

<div dir="rtl" lang="fa-IR">

## خلاصه معماری و تحویل تسک (فارسی)

- **شناسه تسک (`Task-UID`):** `MR-README-02-WAVE2`
- **شناسه شهروندی (`Citizen-ID`):** `HM-2000001` (`@hosseinqadiri`)
- **ایشوی موج والد:** `WORLD-OF-METARANG/task-hub#101` (زیرمجموعه اپیک `task-hub#97`)
- **زیر‌ایشوی مخزن:** `WORLD-OF-METARANG/i18n-engine#24`
- **نسخه بازرسی:** `AUDIT-v2026.12.19-R3` · **هش پایه (`origin/main`):** `6ad6bca3cdce71ce09eab2c80c6aa106544b5541`

### اقلام تحویلی
1. بازنویسی کامل و کدبنیان ۸ بخشی `README.md` (تبدیل نام استاندارد از `readme.md` قدیمی) با میکرودیتای `Schema.org SoftwareSourceCode`، ۳ نشان زنده `audit-engine`، نمودارهای `mermaid` و تطابق ۱۰۰٪ هش `bundle_sha256` (`dce100d2e74e3609...`) با `shared-contracts` و `shared-sdk`.
2. ترجمه کامل و بدون خلاصه‌سازی در تمامی ۶ زبان رسمی در `docs/i18n/README.{fa,ar,ru,zh,tr,ja}.md` (با جهت `dir="rtl"` برای فارسی و عربی و `dir="ltr"` برای سایر زبان‌ها).
3. استقرار فایل مرجع `GEMINI.md` و بایگانی هم‌زمان نتایج کالبدشکافی مرحله ۴ در هر ۵ خزانه حاکمیتی سازمان.
4. تایید محلی ۱۰۰٪ با `npm run lint`، `npm run build` و `npm test` با پایان خط استاندارد LF.

</div>
