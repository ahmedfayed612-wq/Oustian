"use client";

import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils/cn";
import { Link, usePathname } from "@/i18n/navigation";
import {
  isNavItemActive,
  adminNavItem,
  navItems,
} from "./nav-items";

/**
 * Phone navigation. Icon + label with the active tab marked by the short bar
 * along the top edge — the Facebook pattern — and safe-area padding so it stays
 * clear of the home indicator.
 *
 * Every destination is one 44 px-tall target in a grid that cannot exceed the
 * viewport: labels are single-line and truncated, and a destination whose full
 * name would not fit at 360 px carries a short label for the bar (the
 * accessible name stays the full one). Admins get a sixth tab for the dashboard.
 */
export function BottomNav({ isAdmin }: { isAdmin: boolean }) {
  const t = useTranslations("Nav");
  const pathname = usePathname();

  const items = isAdmin ? [...navItems, adminNavItem] : navItems;

  return (
    <nav
      aria-label={t("label")}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/95 pb-safe backdrop-blur-md md:hidden"
    >
      <ul
        className={cn(
          "mx-auto grid h-14 max-w-lg",
          isAdmin ? "grid-cols-6" : "grid-cols-5",
        )}
      >
        {items.map((item) => {
          const active = isNavItemActive(pathname, item.href);
          const label = t(item.labelKey);
          const shortLabel = item.shortLabelKey
            ? t(item.shortLabelKey)
            : label;

          return (
            <li key={item.href} className="relative min-w-0">
              {active ? (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] rounded-b-pill bg-brand"
                />
              ) : null}
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                aria-label={label}
                title={label}
                className={cn(
                  "flex h-full flex-col items-center justify-center gap-0.5 px-0.5 text-[0.625rem] leading-tight font-semibold transition-colors duration-200 ease-out-soft",
                  active ? "text-brand" : "text-muted",
                )}
              >
                <item.Icon
                  aria-hidden="true"
                  className={cn(
                    "size-6 shrink-0",
                    active ? "stroke-[2.3]" : "stroke-[1.7]",
                  )}
                />
                <span className="w-full truncate text-center">{shortLabel}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
