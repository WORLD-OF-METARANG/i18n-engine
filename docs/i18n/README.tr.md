<!-- METARANG-7LANG-HEADER-START -->
<!-- METARANG-DOC-REV: 2026-12-20T20:34:06Z | 8276ab61f370 -->
<div dir="ltr" lang="tr-TR" itemscope itemtype="https://schema.org/SoftwareSourceCode">
  <meta itemprop="name" content="WORLD-OF-METARANG / i18n-engine" />
  <meta itemprop="codeRepository" content="https://github.com/WORLD-OF-METARANG/i18n-engine" />
  <meta itemprop="programmingLanguage" content="Node.js 22 ESM, TypeScript Declarations, JSON, SVG" />
  <meta itemprop="license" content="https://www.gnu.org/licenses/agpl-3.0" />
  <meta itemprop="version" content="AUDIT-v2026.12.19-R3" />
  <meta itemprop="inLanguage" content="tr-TR" />

![Audit Version](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-audit-version.svg) ![40-Repo Readiness](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-stability.svg) ![8 Operational Flows](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-operational-flows.svg)

**Resmi Diller (7/7):** [English](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/README.md) · [فارسی](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/docs/i18n/README.fa.md) · [العربية](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/docs/i18n/README.ar.md) · [Русский](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/docs/i18n/README.ru.md) · [简体中文](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/docs/i18n/README.zh.md) · [Türkçe](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/docs/i18n/README.tr.md) · [日本語](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/docs/i18n/README.ja.md)

> **Mimari Rol (`ui-ux-design-systems` · `REPO-024`):** 40 depolu **Metarang Açık Kaynak Metaverse** (`WORLD-OF-METARANG`) ekosistemi için 7 dilli resmi yerelleştirme kayıt defteri (`fa-IR` RTL referans tabanı + `en-US`, `ar-SA`, `ru-RU`, `zh-CN`, `tr-TR`, `ja-JP`), deterministik anahtar eşitleme motoru, `SHA-256` sözleşme manifestosu (`bundle_sha256`) ve SVG bayrak varlık deposu.
<!-- METARANG-7LANG-HEADER-END -->

# WORLD-OF-METARANG / `i18n-engine` (`REPO-024`)

40 depolu **Metarang Açık Kaynak Metaverse** 3B paralel dünya ekosistemi için resmi **7 Dilli Yerelleştirme Kayıt Defteri, Deterministik Anahtar Eşitleyici ve Kriptografik Manifesto Motoru** (`@world-of-metarang/i18n-engine@1.1.0`, `GNU AGPL-3.0-only`). Harici çalışma zamanı bağımlılığı olmayan **Node.js 22 ESM** üzerine inşa edilen paket, **Farsça (`fa-IR`, RTL)** dilini birincil referans tabanı (`default_locale: "fa"`) olarak kilitleyerek 7 resmi dilin tamamında `1.819` senkronize çeviri anahtarını yönetir ve `shared-contracts` ile `shared-sdk` üzerinde `%100` bayt-birebir `bundle_sha256` eşleşmesi sağlar.

---

## 1. Mimari Rol ve 4 Boyutlu Yönetişim Taksonomisi (4D Taxonomy)

`WORLD-OF-METARANG/i18n-engine` (`REPO-024`), Metarang'ın 6 web ön yüzü (`web-nextjs`, `app-reactjs`, `sso-web`, `admin-panel`, `shop-3d-web`, `faqhub-web`), sözleşme ağı (`shared-contracts`, `shared-sdk`) ve denetim motoru (`audit-engine`) için çok dilli arayüz metinlerinin, dil üstverilerinin (`bcp47`, `dir`, `flag`, `isDefault`) ve `SHA-256` özetlerinin tek doğru kaynağıdır. Aşağıdaki tüm değerler `6ad6bca3cdce71ce09eab2c80c6aa106544b5541` (`AUDIT-v2026.12.19-R3`) temel commit'ine göre doğrulanmıştır.

| Yönetişim Boyutu | Doğrulanmış Gerçek Değer | Kanıt Kaynağı |
| :--- | :--- | :--- |
| **Depo ID ve Adı** | `REPO-024` · `WORLD-OF-METARANG/i18n-engine` | `audit-engine/catalog/index-40-repos.json` |
| **Paket ve Sürüm** | `@world-of-metarang/i18n-engine@1.1.0` (`AGPL-3.0-only`, ESM) | `package.json`, `LICENSE` |
| **Bilim Dalı** | `ui-ux-design-systems` (`stage4-ui-i18n`, Dalga `MR-README-02-WAVE2`) | `technical-analysis.json` (`2.3.0`) |
| **Yürütme Düzlemi** | `AI-Governance-Specs` · `npm-package-and-contract-registry` | `package.json`, `scripts/sync-i18n-keys.mjs` |
| **Kritiklik ve Hazırlık** | `Tier-1-Mission-Critical` · **`%89`** (`AUDIT-v2026.12.19-R3`) | `FORENSIC_DOSSIER.md` |
| **Temel Commit SHA** | `6ad6bca3cdce71ce09eab2c80c6aa106544b5541` (`origin/main`) | `git rev-parse origin/main` |
| **Kod Tabanı Ölçeği** | `293` takip edilen dosya (`272` SVG = `1,84 MB`, `7` JSON sözlük = `678,9 KB`, `0` `.pyc`) · `313` satır betik/yapılandırma/iş akışı (`339` toplam kod satırı) | Deterministik Git + AST taraması |
| **Semboller ve Testler** | **`11`** dizinlenmiş sembol · **`1`** test dosyasında **`2`** `node:test` testi (`26` satır, `%100` başarılı) | `i18n-engine.symbols.json` |
| **Atomik Kilit Eşleri** | `shared-contracts`, `shared-sdk`, `ui-ux`, `web-nextjs`, `app-reactjs`, `sso-web`, `admin-panel`, `shop-3d-web`, `faqhub-web`, `audit-engine`, `ci-actions` | Depolar arası sözleşme denetimi |

---

## 2. Depolar Arası Mimari ve Veri Akış Diyagramları

### 2.1 Yerelleştirme Sözleşmesi Yayılım Akış Şeması

```mermaid
flowchart LR
    REG["registry/locales.json<br/>(7 Dil · fa-IR RTL Varsayılan)"] --> SYNC["scripts/sync-i18n-keys.mjs<br/>(Anahtar Eşitliği + SHA-256)"]
    DICT["lang/{fa,en,ar,ru,zh,tr,ja}.json<br/>(Her Dilde 1.819 Eşitlenmiş Anahtar)"] --> SYNC
    FLAGS["flags/*.svg<br/>(7 Aktif Kayıt Defteri Bayrağı)"] --> SYNC
    SYNC --> DIST["dist/i18n-manifest.json<br/>dist/index.mjs + dist/index.d.ts"]
    DIST -->|"bundle_sha256:<br/>dce100d2e74e3609..."| SC["WORLD-OF-METARANG/shared-contracts<br/>i18n/locales-manifest.json"]
    SC -->|"sync-contracts.mjs"| SDK["WORLD-OF-METARANG/shared-sdk<br/>src/i18n/locales.ts"]
    SDK --> FE["6 Web Ön Yüzü<br/>web-nextjs · app-reactjs · sso-web<br/>admin-panel · shop-3d-web · faqhub-web"]
    REG --> UI["WORLD-OF-METARANG/ui-ux<br/>7 Dilli Tipografi ve RTL/LTR"]
    REG --> AUD["WORLD-OF-METARANG/audit-engine<br/>7 Dilli README Yönetişimi"]
```

### 2.2 Deterministik Anahtar Eşitleme ve Sözleşme Senkronizasyon Sırası

```mermaid
sequenceDiagram
    autonumber
    participant Dev as Katkıda Bulunan / Yapay Zeka Ajanı
    participant I18N as i18n-engine (sync-i18n-keys.mjs)
    participant Test as node:test (i18n-parity.test.mjs)
    participant SC as shared-contracts (locales-manifest.json)
    participant SDK as shared-sdk (src/i18n/locales.ts)
    participant CI as ci-actions@v2 (Dörtlü Zorunlu Kalite Kapısı)

    Dev->>I18N: lang/*.json veya registry/locales.json dosyasını güncelle
    Dev->>I18N: npm run build (7 dil, 1.819 anahtar ve boş anahtar "" yasağını doğrula)
    I18N->>I18N: Dil bazlı SHA-256 ve bileşik bundle_sha256 özetlerini hesapla
    I18N-->>Dev: dist/i18n-manifest.json, dist/index.mjs ve dist/index.d.ts üret
    Dev->>Test: npm test && npm run lint (--check)
    Test-->>Dev: 2/2 anahtar eşitliği ve RTL/LTR testi BAŞARILI
    Dev->>SC: bundle_sha256 değerini i18n/locales-manifest.json ile eşitle
    SC->>SDK: sync-contracts.mjs ile src/i18n/locales.ts dosyasını yeniden üret
    Dev->>CI: PR aç (Task-UID + Citizen-ID + DCO -s)
    CI-->>Dev: governance + auto-ci + security-gate + ai-spec-gate BAŞARILI
```

---

## 3. Kod Tabanı Anatomisi ve Tam Dışa Aktarılan Semboller Tablosu

### 3.1 Depo Ağacı
- `registry/locales.json` (`71` satır) — Yetkili 7 dil kayıt defteri (`schema_version: "1.1.0"`, `default_locale: "fa"`, BCP-47 kodları, `rtl`/`ltr` yönü ve SVG bayrak yolları).
- `lang/{fa,en,ar,ru,zh,tr,ja}.json` (her biri `1.819` anahtar, toplam `678,9 KB`) — Düz sayısal anahtarlı JSON çeviri sözlükleri (`"1"`–`"1929"`, boş `""` anahtarı yok, yinelenen ham JSON anahtarı yok, kesin LF satır sonları).
- `scripts/sync-i18n-keys.mjs` (`149` satır) — Sıfır bağımlılıklı Node.js 22 ESM eşitlik doğrulayıcısı, SHA-256 manifesto üreticisi ve `--check` sapma kapısı.
- `dist/i18n-manifest.json`, `dist/index.mjs` (`113` satır), `dist/index.d.ts` (`30` satır) — Otomatik üretilen ESM çalışma zamanı paketi, TypeScript bildirimleri ve kriptografik özet manifestosu.
- `flags/*.svg` (`272` dosya, `1,84 MB`) — Bayrak simgeleri (`7` aktif kayıt defteri bayrağı: `ir.svg`, `gb.svg`, `arab.svg`, `ru.svg`, `cn.svg`, `tr.svg`, `jp.svg`; `265` kullanılmayan eski SVG `MR-I18N-05` kapsamında temizlenmek üzere izlenmektedir).
- `tests/i18n-parity.test.mjs` (`26` satır) — Yerleşik `node:test` anahtar eşitliği ve RTL/LTR yön test paketi.
- `.github/workflows/metarang-core.yml` (`61` satır) ve `.github/CODEOWNERS` (`35` satır) — `ci-actions@v2` çağırıcı iş akışı ve `@hosseinqadiri` kod sahipliği politikası.

### 3.2 Tam Dizinlenmiş Semboller Tablosu (`code-graph/snapshots/repos/i18n-engine.symbols.json`)

| Sembol Adı | Tür | Dışa Aktarım | Dosya ve Satır | İmza / Rol |
| :--- | :--- | :---: | :--- | :--- |
| `I18N_MANIFEST` | `const` | Evet | `dist/index.mjs:6` | Dondurulmuş manifesto nesnesi (`schema_version`, `bundle_sha256`, `locales[]`) |
| `SUPPORTED_LOCALES` | `const` | Evet | `dist/index.mjs:99` | `Object.freeze(["fa", "en", "ar", "ru", "zh", "tr", "ja"])` |
| `RTL_LOCALES` | `const` | Evet | `dist/index.mjs:100` | `Object.freeze(["fa", "ar"])` |
| `isRtlLocale` | `function` | Evet | `dist/index.mjs:105` | `(code: string): boolean` — `fa`/`ar` kodlarını RTL olarak sınıflandırır |
| `loadLocaleDictionary` | `function` | Evet | `dist/index.mjs:108` | `(code: LocaleCode): Record<string, string>` — Doğrulanmış `lang/<code>.json` yükler |
| `LocaleCode` | `type` | Evet | `dist/index.d.ts:1` | `"fa" \| "en" \| "ar" \| "ru" \| "zh" \| "tr" \| "ja"` |
| `LocaleManifestEntry` | `interface` | Evet | `dist/index.d.ts:2` | `bcp47`, `dir`, `flag`, `keyCount`, `sha256` içeren dil tanımlayıcısı |
| `I18nManifest` | `interface` | Evet | `dist/index.d.ts:14` | Kök manifesto sözleşmesi (`bundle_sha256`, `total_locales`, `locales[]`) |
| `LOCALE_FILES` | `const` | Dahili | `scripts/sync-i18n-keys.mjs:9` | 7 dil kodunun `lang/*.json` yollarına dondurulmuş eşlemesi |
| `sha256Hex` | `function` | Dahili | `scripts/sync-i18n-keys.mjs:19` | `(s: string): string` — Deterministik UTF-8 SHA-256 onaltılık özet |
| `MetaRang Unified Governance & CI` | `workflow` | CI | `.github/workflows/metarang-core.yml:1` | Birleşik `ci-actions@v2` yönetişim, auto-ci, güvenlik ve AI Spec kapıları |

---

## 4. Sözleşmeler, SHA-256 Eşitlik Matrisi ve Kullanım Örneği

### 4.1 Doğrulanmış 3 Depolu Kriptografik Eşitlik Matrisi (`bundle_sha256 = dce100d2e74e3609a89bb7e4de4b044de8bc044cde9c78950c698ea9f91b06f9`)

Aşağıdaki her dil özeti `i18n-engine/dist/i18n-manifest.json`, `shared-contracts/i18n/locales-manifest.json` ve `shared-sdk/src/i18n/locales.ts` dosyalarında **%100 birebir özdeştir**:

| Kod | BCP-47 | Dil | Yerel Ad | Yön | Varsayılan | Bayrak Varlığı | Anahtar | Doğrulanmış SHA-256 Özeti |
| :---: | :---: | :--- | :--- | :---: | :---: | :--- | :---: | :--- |
| `fa` | `fa-IR` | Persian | فارسی | **RTL** | **Evet** | `flags/ir.svg` | `1.819` | `5a15534b574d107817e48adf4497d05f0c5dd407d141e84349d415df3c141738` |
| `en` | `en-US` | English | English | LTR | Hayır | `flags/gb.svg` | `1.819` | `5870d8bd04d149865d73f830be0c26aa65519da1fd9b97cd2156b2b4d1d53e5d` |
| `ar` | `ar-SA` | Arabic | العربية | **RTL** | Hayır | `flags/arab.svg` | `1.819` | `90cc31a3238e6d0d4b8f1c16c45a7c793198a1280898328826bb274f02b2baa3` |
| `ru` | `ru-RU` | Russian | Русский | LTR | Hayır | `flags/ru.svg` | `1.819` | `d0d1aac5c2af076f0840e20481d711ef4a541f6aad3c996384633d9750f44825` |
| `zh` | `zh-CN` | Chinese (Simplified) | 简体中文 | LTR | Hayır | `flags/cn.svg` | `1.819` | `fd921d439c6de4c0dea06dfdb2e2aa59a7a29fe0d4f0a63c768c9dc2a7451ac9` |
| `tr` | `tr-TR` | Turkish | Türkçe | LTR | Hayır | `flags/tr.svg` | `1.819` | `4a4492edc69cf019d40c0e7a8d887bd0b2c20f51cef3a64a71ed2b161e44e3bf` |
| `ja` | `ja-JP` | Japanese | 日本語 | LTR | Hayır | `flags/jp.svg` | `1.819` | `bcb605a2612fc8d018be11d5aea7dac347098470c87614af527e2f91ff17a585` |

### 4.2 ESM Paket Kullanım Örneği

```javascript
import {
  I18N_MANIFEST,
  SUPPORTED_LOCALES,
  isRtlLocale,
  loadLocaleDictionary,
} from "@world-of-metarang/i18n-engine";

const locale = "tr";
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

> **Adli Güvenlik Uyarısı (`SEC-I18N-01` / `PERF-I18N-01`):** `MR-I18N-01` ve `MR-I18N-04` birleştirilene kadar `loadLocaleDictionary(code)` çağrısından önce kullanıcı kaynaklı dil kodlarını her zaman `SUPPORTED_LOCALES.includes(code)` ile doğrulayın (`"constructor"` gibi prototip zinciri erişimlerini önlemek için) ve yüklenen sözlükleri sunucu/SSR belleğinde önbelleğe alın.

---

## 5. Kesin Kurulum, Eşitleme, Derleme ve Test Komutları

`i18n-engine` **sıfır harici npm çalışma zamanı bağımlılığına** sahiptir ve doğrudan **Node.js `>= 22.0.0`** üzerinde çalışır:

```bash
# 1. Node.js sürümünü doğrulayın (>= 22.0.0)
node -v

# 2. dist/ dosyalarını değiştirmeden anahtar eşitliğini ve SHA-256 manifestosunu doğrulayın
npm run lint
npm run typecheck

# 3. dist/i18n-manifest.json, dist/index.mjs ve dist/index.d.ts dosyalarını yeniden üretin
npm run build

# 4. Yerleşik Node.js eşitlik ve RTL/LTR test paketini çalıştırın
npm test
```

---

## 6. Ortam ve Çalışma Zamanı Yapılandırma Matrisi

| Parametre / Dışa Aktarım | Değer / Gereksinim | Kapsam | Notlar |
| :--- | :--- | :--- | :--- |
| **Node.js Çalışma Zamanı** | `>= 22.0.0` (`"type": "module"`) | Derleme / Test / Sunucu | `node:crypto`, `node:fs`, `node:path`, `node:url`, `node:test` kullanır |
| **Ortam Değişkenleri** | Gerekli değil (`0` ortam değişkeni) | Tümü | Tamamen deterministik dosya sistemi/JSON paketi; gizli anahtar yok |
| **Paket Giriş Noktası `.`** | `./dist/index.mjs` + `./dist/index.d.ts` | ESM Tüketicileri | `scripts/sync-i18n-keys.mjs` tarafından üretilir |
| **Alt Yol `./manifest`** | `./dist/i18n-manifest.json` | Sözleşme Denetçileri | `shared-contracts` ve `shared-sdk` tarafından tüketilir |
| **Alt Yol `./locales`** | `./registry/locales.json` | Araçlar / `audit-engine` | Ana 7 dilli tanımlayıcı kayıt defteri |
| **Varsayılan Dil Tabanı** | `fa` (`fa-IR`, `dir="rtl"`, `isDefault: true`) | Tüm Platform | Metarang Karanlık Mod + Farsça RTL referans tabanıyla uyumlu |

---

## 7. `ci-actions@v2` Dörtlü Zorunlu Kalite Kapısı (Zero-Override)

`main` veya `staging` dalına açılan her Pull Request, `WORLD-OF-METARANG/ci-actions@v2` motorunu çağıran `.github/workflows/metarang-core.yml` tarafından denetlenir:

1. **`governance` (`reusable-pr-governance.yml@v2`):** Conventional Commit PR başlığını, `Task-UID`, `Citizen-ID`, DCO `Signed-off-by` imzalarını (`git commit -s`), bağlı issue kapanışını ve işaretli DCO/Lisans kutularını zorunlu kılar.
2. **`auto-ci` (`reusable-auto-ci.yml@v2`):** JSON sözdizimi doğrulaması, `npm run lint` ve `npm test` (`tests/i18n-parity.test.mjs`) komutlarını yürütür.
3. **`security-gate` (`reusable-security-gate.yml@v2`):** Gitleaks gizli veri taraması, Semgrep SAST, Trivy bağımlılık denetimi, kesin LF satır sonu ve 40 karakterlik Commit SHA sabitlemesini satır içi istisna olmaksızın uygular.
4. **`ai-spec-gate` (`reusable-ai-spec-gate.yml@v2`):** PR kabul kriterlerini, çift dilli `docs/tasks/<TASK-UID>/README.md` teslim belgesini ve 7 dilli tutarlılığı bağlı alt issue'ya göre doğrular.

> **Kayıtlı Temel CI Borcu (`MR-I18N-02`):** `origin/main` üzerindeki `.github/workflows/metarang-core.yml:37` şu anda `security-gate` olmadan `ai-spec-gate.needs: [governance]` tanımlamakta ve geniş üst düzey yazma izinleri vermektedir; `WORLD-OF-METARANG/task-hub` içinde düzeltme planlanmıştır.

---

## 8. `task-hub` Issue-First İş Akışı, XP Atfı ve 5 Yönetişim Kasası

Tüm katkılar **Metarang Açık Kaynak Metaverse** tek giriş noktalı iş akışını izler:

1. Dal göndermeden önce `WORLD-OF-METARANG/task-hub` içindeki ilgili dalga görevini (Epik `#97` / Dalga `#101`, `MR-README-02-WAVE2`) doğrulayın ve depo alt görevini (`WORLD-OF-METARANG/i18n-engine#<num>`) GitHub Sub-Issues API ile bağlayın.
2. Her commit'i DCO imzasıyla (`git commit -s`) kaydedin, `docs/tasks/<TASK-UID>/README.md` çift dilli teslim belgesini ekleyin ve 4 bölümlü çift dilli PR şablonunu (`Task-UID`, `Citizen-ID`, `Parent Hub Issue`, `Closes WORLD-OF-METARANG/i18n-engine#<num>`) eksiksiz doldurun.
3. Doğrulanan katkılar `WORLD-OF-METARANG/task-hub` uluslararası açık kaynak özgeçmiş ve **XP Equity** defterine otomatik işlenir.

### Eşitlenmiş 5 Yönetişim Kasası Bağlantıları (`AUDIT-v2026.12.19-R3`)
- **Kasa 1 (`audit-engine`):** `catalog/ui-ux-design-systems/i18n-engine/FORENSIC_DOSSIER.md` ve `technical-analysis.json` (`schema_version: 2.3.0`)
- **Kasa 2 (`code-graph`):** `snapshots/repos/i18n-engine.symbols.json`
- **Kasa 3 (`repo-topology`):** `topology/agents-guides/i18n-engine.GEMINI.md`
- **Kasa 4 (`executive-specs`):** `architecture/dossiers/ui-ux-design-systems/i18n-engine-charter.md`
- **Kasa 5 (`metarang-media`):** `geo-dossiers/i18n-engine.md`

</div>

---

<!-- METARANG-GOV-GRAPH:START -->
## Canlı Yönetişim, Çapraz Depo Topolojisi ve Master Sheet Grafiği

![GOV-STAGE-11](https://img.shields.io/badge/Governance-PR_%E2%86%92_main_(ci--actions%40v2)-10b981)

- **Resmî Rol ve Mimari Katman:** `i18n-engine` · `backend` / `backend-distributed` (`ci_profile: i18n-json`) — 7-locale canonical localization dictionary & SHA-256 integrity bundle engine | موتور ترجمه ۷زبانه و بسته یکپارچگی SHA-256 واژگان متارنگ
- **GOV-STAGE-11 Teslimat Hattı:** Standart yönetişim kapılı `PR -> main` (`dokploy_stage_enabled: false`)
- **Yönetişim Kontrol Düzlemi Depoları:** [`.github`](https://github.com/WORLD-OF-METARANG/.github) · [`task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) · [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) · [`repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) · [`code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) · [`audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) · [`ai-mcp-server`](https://github.com/WORLD-OF-METARANG/ai-mcp-server) · [`github-bale-router`](https://github.com/WORLD-OF-METARANG/github-bale-router) · [`core-algorithms`](https://github.com/WORLD-OF-METARANG/core-algorithms) · [Yaşayan Anayasa `v2.3.0`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/constitution/governance-constitution.json)
- **Üst Akış Sağlayıcılar:** [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions)
- **Alt Akış Tüketiciler (`LOCKSTEP` Eşleri):** Yok (bağımsız düğüm)
- **Kataloglanmış Çekirdek Algoritmalar (`GOV-ALGO-10`):** [`ALG-MFL-07`](https://github.com/WORLD-OF-METARANG/i18n-engine/blob/main/scripts/sync-i18n-keys.mjs#L19-L21) (sha256Hex) · [Merkezî Kayıt Defteri](https://github.com/WORLD-OF-METARANG/core-algorithms/blob/main/catalog/algorithms-registry.json)
- **Canlı 10 Sekmeli Master Google Sheet (Herkese Açık Yorumcu Bağlantıları):** [1. `Discussions_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1003#gid=1003) · [2. `Repo_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=0#gid=0) · [3. `Issues_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1002#gid=1002) · [4. `Dashboard_Summary`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1001#gid=1001) · [5. `Repo_Readmes_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=656180027#gid=656180027) · [6. `Org_Audit_Snapshots`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1005#gid=1005) · [7. `Contributors_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=483767247#gid=483767247) · [8. `Forensic_Bugs_Tracker`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=491700838#gid=491700838) · [9. `Historical_Tasks_Catalog`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=25717900#gid=25717900) · [10. `Core_Algorithms_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1804485187#gid=1804485187)
<!-- METARANG-GOV-GRAPH:END -->
