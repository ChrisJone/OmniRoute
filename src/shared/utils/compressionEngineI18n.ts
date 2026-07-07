import type { EngineMeta } from "@omniroute/open-sse/services/compression/engineCatalog";
import { safeTranslate } from "./safeTranslate";

type SidebarTranslate = ((key: string) => string) & { has?: (key: string) => boolean };

const ENGINE_SIDEBAR_KEYS: Record<string, { label: string; description: string }> = {
  "session-dedup": { label: "contextSessionDedup", description: "contextSessionDedupSubtitle" },
  ccr: { label: "contextCcr", description: "contextCcrSubtitle" },
  lite: { label: "contextLite", description: "contextLiteSubtitle" },
  rtk: { label: "contextRtk", description: "contextRtkSubtitle" },
  headroom: { label: "contextHeadroom", description: "contextHeadroomSubtitle" },
  relevance: { label: "engineRelevance", description: "engineRelevanceSubtitle" },
  caveman: { label: "contextCaveman", description: "contextCavemanSubtitle" },
  aggressive: { label: "contextAggressive", description: "contextAggressiveSubtitle" },
  llmlingua: { label: "contextLlmlingua", description: "contextLlmlinguaSubtitle" },
  ultra: { label: "contextUltra", description: "contextUltraSubtitle" },
};

export function translateEngineMeta(
  id: string,
  meta: EngineMeta,
  tSidebar: SidebarTranslate
): { label: string; description: string } {
  const keys = ENGINE_SIDEBAR_KEYS[id];
  if (!keys) {
    return { label: meta.label, description: meta.description };
  }
  return {
    label: safeTranslate(tSidebar, keys.label, meta.label),
    description: safeTranslate(tSidebar, keys.description, meta.description),
  };
}

const LEVEL_KEYS: Record<string, string> = {
  minimal: "engineLevelMinimal",
  standard: "engineLevelStandard",
  aggressive: "engineLevelAggressive",
  lite: "engineLevelLite",
  full: "engineLevelFull",
  ultra: "engineLevelUltra",
};

export function translateEngineLevel(level: string, tSettings: SidebarTranslate): string {
  const key = LEVEL_KEYS[level];
  return key ? safeTranslate(tSettings, key, level) : level;
}
