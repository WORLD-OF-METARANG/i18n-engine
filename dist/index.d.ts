export type LocaleCode = "fa" | "en" | "ar" | "ru" | "zh" | "tr" | "ja";
export interface LocaleManifestEntry {
  code: LocaleCode;
  bcp47: string;
  nameEn: string;
  nameNative: string;
  dir: "rtl" | "ltr";
  isDefault: boolean;
  flag: string;
  file: string;
  keyCount: number;
  sha256: string;
}
export interface I18nManifest {
  schema_version: string;
  default_locale: LocaleCode;
  total_locales: number;
  key_count_per_locale: number;
  bundle_sha256: string;
  locales: LocaleManifestEntry[];
}
export declare const I18N_MANIFEST: I18nManifest;
export declare const SUPPORTED_LOCALES: readonly LocaleCode[];
export declare const RTL_LOCALES: readonly LocaleCode[];
export declare function isRtlLocale(code: string): boolean;
export declare function loadLocaleDictionary(code: LocaleCode): Record<string, string>;
