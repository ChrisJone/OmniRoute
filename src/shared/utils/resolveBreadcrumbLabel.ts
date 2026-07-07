import type { BreadcrumbLabelRef } from "@/shared/constants/breadcrumbLabels";

type TranslateFn = (key: string) => string;

export function translateBreadcrumbLabel(
  ref: BreadcrumbLabelRef,
  sidebarT: TranslateFn,
  breadcrumbsT: TranslateFn,
  commonT: TranslateFn
): string {
  switch (ref.ns) {
    case "common":
      return commonT(ref.key);
    case "breadcrumbs":
      return breadcrumbsT(ref.key);
    default:
      return sidebarT(ref.key);
  }
}
