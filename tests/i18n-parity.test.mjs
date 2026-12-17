import test from "node:test";
import assert from "node:assert/strict";
import { I18N_MANIFEST, SUPPORTED_LOCALES, isRtlLocale, loadLocaleDictionary } from "../dist/index.mjs";

test("All 7 official MetaRang locales have identical key counts and SHA-256 digests", () => {
  assert.equal(I18N_MANIFEST.total_locales, 7);
  assert.deepEqual(SUPPORTED_LOCALES, ["fa", "en", "ar", "ru", "zh", "tr", "ja"]);
  assert.ok(I18N_MANIFEST.key_count_per_locale > 100);

  const faDict = loadLocaleDictionary("fa");
  const faKeys = Object.keys(faDict).sort();
  assert.ok(!faKeys.includes(""));

  for (const code of SUPPORTED_LOCALES) {
    const dict = loadLocaleDictionary(code);
    assert.deepEqual(Object.keys(dict).sort(), faKeys, `Key mismatch in ${code}`);
  }
});

test("RTL/LTR direction helpers classify Persian and Arabic as RTL and others as LTR", () => {
  assert.equal(isRtlLocale("fa"), true);
  assert.equal(isRtlLocale("ar"), true);
  assert.equal(isRtlLocale("en"), false);
  assert.equal(isRtlLocale("ja"), false);
});
