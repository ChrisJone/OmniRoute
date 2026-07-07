import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  BREADCRUMB_PATH_KEYS,
  resolveBreadcrumbLabelRef,
} from "../../src/shared/constants/breadcrumbLabels.ts";

describe("breadcrumbLabels", () => {
  it("maps known dashboard leaf paths to sidebar i18n keys", () => {
    assert.equal(BREADCRUMB_PATH_KEYS["/dashboard/providers"], "providers");
    assert.equal(BREADCRUMB_PATH_KEYS["/dashboard/context/caveman"], "contextCaveman");
    assert.equal(BREADCRUMB_PATH_KEYS["/dashboard/endpoint"], "endpoints");
  });

  it("maps parent and extra dashboard paths to Chinese breadcrumb namespaces", () => {
    assert.deepEqual(resolveBreadcrumbLabelRef("/dashboard/context", "context"), {
      ns: "breadcrumbs",
      key: "context",
    });
    assert.deepEqual(resolveBreadcrumbLabelRef("/dashboard/providers/new", "new"), {
      ns: "common",
      key: "add",
    });
    assert.deepEqual(resolveBreadcrumbLabelRef("/dashboard/system/mitm-proxy", "mitm-proxy"), {
      ns: "sidebar",
      key: "mitmProxy",
    });
  });

  it("falls back to raw segment labels for dynamic ids", () => {
    assert.equal(resolveBreadcrumbLabelRef("/dashboard/providers/openai", "openai"), null);
  });
});
