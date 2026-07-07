import { SIDEBAR_SECTIONS, getSectionItems } from "@/shared/constants/sidebarVisibility";

export type BreadcrumbLabelNamespace = "sidebar" | "breadcrumbs" | "common";

export type BreadcrumbLabelRef = {
  ns: BreadcrumbLabelNamespace;
  key: string;
};

function parseLabelRef(value: string): BreadcrumbLabelRef {
  if (value.startsWith("common:")) {
    return { ns: "common", key: value.slice("common:".length) };
  }
  if (value.startsWith("breadcrumbs:")) {
    return { ns: "breadcrumbs", key: value.slice("breadcrumbs:".length) };
  }
  return { ns: "sidebar", key: value };
}

function buildSidebarPathKeyMap(): Record<string, string> {
  const map: Record<string, string> = {};

  for (const section of SIDEBAR_SECTIONS) {
    for (const item of getSectionItems(section)) {
      const href = item.href;
      if (typeof href === "string" && href.startsWith("/")) {
        map[href] = item.i18nKey;
      }
    }
  }

  return map;
}

function buildSidebarSegmentKeyMap(): Record<string, string> {
  const map: Record<string, string> = {};

  for (const section of SIDEBAR_SECTIONS) {
    for (const item of getSectionItems(section)) {
      const href = item.href;
      if (typeof href !== "string" || !href.startsWith("/")) continue;
      const segment = href.split("/").filter(Boolean).at(-1);
      if (segment) {
        map[segment] = item.i18nKey;
      }
    }
  }

  return map;
}

/** Full-path overrides and parent crumbs not represented as sidebar leaf items. */
const EXTRA_BREADCRUMB_PATH_KEYS: Record<string, string> = {
  "/home": "home",
  "/dashboard": "dashboard",
  "/dashboard/context": "breadcrumbs:context",
  "/dashboard/settings": "settings",
  "/dashboard/system": "system",
  "/dashboard/tools": "toolsGroup",
  "/dashboard/costs": "costsOverview",
  "/dashboard/compression": "breadcrumbs:compression",
  "/dashboard/gamification": "gamificationGroup",
  "/dashboard/gamification/admin": "breadcrumbs:admin",
  "/dashboard/media-providers": "breadcrumbs:mediaProviders",
  "/dashboard/discovery": "breadcrumbs:discovery",
  "/dashboard/onboarding": "breadcrumbs:onboarding",
  "/dashboard/relay": "breadcrumbs:relay",
  "/dashboard/limits": "limits",
  "/dashboard/usage": "usage",
  "/dashboard/plugins": "breadcrumbs:plugins",
  "/dashboard/auto-combo": "breadcrumbs:autoCombo",
  "/dashboard/system/mitm-proxy": "mitmProxy",
  "/dashboard/system/1proxy": "oneProxy",
  "/dashboard/providers/new": "common:add",
  "/dashboard/settings/pricing": "costsPricing",
  "/dashboard/settings/access-tokens": "breadcrumbs:accessTokens",
  "/dashboard/compression/live": "breadcrumbs:compressionLive",
  "/dashboard/combos/playground": "playground",
  "/dashboard/combos/live": "combosLive",
  "/dashboard/plugins/config": "common:configure",
};

/** Segment fallbacks when no full-path match exists (dynamic ids, rare parents). */
const EXTRA_BREADCRUMB_SEGMENT_KEYS: Record<string, string> = {
  dashboard: "dashboard",
  context: "breadcrumbs:context",
  settings: "settings",
  system: "system",
  tools: "toolsGroup",
  compression: "breadcrumbs:compression",
  gamification: "gamificationGroup",
  add: "common:add",
  edit: "common:edit",
  new: "breadcrumbs:new",
  config: "common:configure",
  embed: "breadcrumbs:embed",
  services: "embeddedServices",
  endpoint: "endpoints",
  keys: "breadcrumbs:keys",
  logger: "breadcrumbs:logger",
  admin: "breadcrumbs:admin",
  discovery: "breadcrumbs:discovery",
  onboarding: "breadcrumbs:onboarding",
  relay: "breadcrumbs:relay",
  limits: "limits",
  usage: "usage",
  plugins: "breadcrumbs:plugins",
  "media-providers": "breadcrumbs:mediaProviders",
  "auto-combo": "breadcrumbs:autoCombo",
  "mitm-proxy": "mitmProxy",
  "1proxy": "oneProxy",
  "agent-bridge": "agentBridge",
  "traffic-inspector": "trafficInspector",
  "cli-code": "cliCode",
  "cli-agents": "cliAgents",
  "acp-agents": "acpAgents",
  "cloud-agents": "cloudAgents",
  "agent-skills": "agentSkills",
  "omni-skills": "omniSkills",
  "api-endpoints": "apiEndpoints",
  "api-manager": "apiManager",
  "search-tools": "searchTools",
  "free-tiers": "costsFreeTiers",
  "free-provider-rankings": "breadcrumbs:freeProviderRankings",
  "provider-stats": "providerStats",
  "combo-health": "analyticsComboHealth",
  "quota-share": "costsQuotaShare",
  "session-dedup": "contextSessionDedup",
  "access-tokens": "breadcrumbs:accessTokens",
  "feature-flags": "settingsFeatureFlags",
  "audit-log": "auditLog",
  console: "consoleLogs",
  pricing: "costsPricing",
  budget: "costsBudget",
  files: "batchFiles",
  media: "media",
  docs: "docs",
};

export const BREADCRUMB_PATH_KEYS: Record<string, string> = {
  ...buildSidebarPathKeyMap(),
  ...EXTRA_BREADCRUMB_PATH_KEYS,
};

export const BREADCRUMB_SEGMENT_KEYS: Record<string, string> = {
  ...buildSidebarSegmentKeyMap(),
  ...EXTRA_BREADCRUMB_SEGMENT_KEYS,
};

export function resolveBreadcrumbLabelRef(
  href: string,
  segment: string
): BreadcrumbLabelRef | null {
  const pathValue = BREADCRUMB_PATH_KEYS[href];
  if (pathValue) {
    return parseLabelRef(pathValue);
  }

  const segmentValue = BREADCRUMB_SEGMENT_KEYS[segment];
  if (segmentValue) {
    return parseLabelRef(segmentValue);
  }

  return null;
}

export function formatBreadcrumbFallback(segment: string): string {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}
