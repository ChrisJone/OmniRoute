import test from "node:test";
import assert from "node:assert/strict";
import { engineMeta } from "../../open-sse/services/compression/engineCatalog.ts";
import {
  translateEngineMeta,
  translateEngineLevel,
} from "../../src/shared/utils/compressionEngineI18n.ts";
import { safeTranslate } from "../../src/shared/utils/safeTranslate.ts";

test("safeTranslate returns fallback when key is missing", () => {
  const t = ((key: string) => key) as ((key: string) => string) & { has: (key: string) => boolean };
  t.has = () => false;
  assert.equal(safeTranslate(t, "missing", "回退"), "回退");
});

test("translateEngineMeta maps headroom to Chinese sidebar labels", () => {
  const meta = engineMeta("headroom");
  const t = ((key: string) =>
    key === "contextHeadroom"
      ? "余量压缩"
      : key === "contextHeadroomSubtitle"
        ? "表格数据压缩"
        : key) as (key: string) => string;
  const localized = translateEngineMeta("headroom", meta, t);
  assert.equal(localized.label, "余量压缩");
  assert.equal(localized.description, "表格数据压缩");
});

test("translateEngineLevel maps known levels", () => {
  const t = ((key: string) => (key === "engineLevelStandard" ? "标准" : key)) as (
    key: string
  ) => string;
  assert.equal(translateEngineLevel("standard", t), "标准");
  assert.equal(translateEngineLevel("unknown", t), "unknown");
});
