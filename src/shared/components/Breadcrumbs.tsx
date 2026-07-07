"use client";

/**
 * Breadcrumbs — FASE-07 UX
 *
 * Dashboard breadcrumb navigation component. Automatically generates
 * breadcrumbs from the current path with friendly labels.
 * Uses usePathname() internally — no props needed.
 *
 * Usage:
 *   <Breadcrumbs />
 */

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useTranslations } from "next-intl";
import {
  formatBreadcrumbFallback,
  resolveBreadcrumbLabelRef,
} from "@/shared/constants/breadcrumbLabels";
import { translateBreadcrumbLabel } from "@/shared/utils/resolveBreadcrumbLabel";

export default function Breadcrumbs() {
  const pathname = usePathname();
  const tSidebar = useTranslations("sidebar");
  const tBreadcrumbs = useTranslations("breadcrumbs");
  const tCommon = useTranslations("common");

  if (!pathname || pathname === "/dashboard") return null;

  const segments = pathname.split("/").filter(Boolean);

  const getLabel = (href: string, segment: string) => {
    const ref = resolveBreadcrumbLabelRef(href, segment);
    if (!ref) {
      return formatBreadcrumbFallback(segment);
    }
    return translateBreadcrumbLabel(ref, tSidebar, tBreadcrumbs, tCommon);
  };

  const crumbs = segments.map((seg, idx) => ({
    label: getLabel("/" + segments.slice(0, idx + 1).join("/"), seg),
    href: "/" + segments.slice(0, idx + 1).join("/"),
    isLast: idx === segments.length - 1,
  }));

  return (
    <nav
      aria-label={tBreadcrumbs("navLabel")}
      className="flex items-center gap-1.5 text-[13px] text-text-main/80 py-1 mb-1.5"
    >
      {crumbs.map((crumb, i) => (
        <span key={crumb.href} className="flex items-center gap-1.5">
          {i > 0 && (
            <span className="text-[11px] text-text-main/55" aria-hidden="true">
              ›
            </span>
          )}
          {crumb.isLast ? (
            <span aria-current="page" className="font-medium text-text-primary">
              {crumb.label}
            </span>
          ) : (
            <Link href={crumb.href} className="no-underline transition-colors hover:text-primary">
              {crumb.label}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}
