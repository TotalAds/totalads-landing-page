"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import {
  type SiteNavEntry,
  type SiteNavMenu,
  siteNavEntries,
} from "@/lib/siteNav";

type OverflowSiteNavProps = {
  variant?: "home" | "site";
  onNavigate?: () => void;
  mobileOpen?: boolean;
};

const GAP = { home: 20, site: 4 };

function flattenOverflow(entries: SiteNavEntry[]) {
  const links: Array<{ label: string; href: string; group?: string }> = [];
  for (const entry of entries) {
    if (entry.kind === "link") {
      links.push({ label: entry.label, href: entry.href });
      continue;
    }
    for (const item of entry.items) {
      links.push({ label: item.label, href: item.href, group: entry.label });
    }
    if (entry.extra) {
      for (const item of entry.extra.items) {
        links.push({
          label: item.label,
          href: item.href,
          group: entry.extra.heading,
        });
      }
    }
  }
  return links;
}

function MenuPanel({
  menu,
  variant,
  onNavigate,
}: {
  menu: SiteNavMenu;
  variant: "home" | "site";
  onNavigate?: () => void;
}) {
  const panel =
    variant === "home"
      ? "min-w-[300px] rounded-xl border border-[#d2dfef] bg-white p-2 shadow-[0_15px_25px_#10245212]"
      : "w-[380px] rounded-2xl border border-[#c2c6d6]/30 bg-white p-3 shadow-xl";

  return (
    <div className={panel}>
      {variant === "site" && (
        <p className="px-3 py-1.5 text-[10px] font-mono font-medium uppercase tracking-widest text-[#727785]">
          Cold Email Platform
        </p>
      )}
      {menu.items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          onClick={onNavigate}
          className={
            variant === "home"
              ? "block rounded-lg px-3 py-2 text-sm text-[#0b1d3d] hover:bg-[#f6faff]"
              : "block rounded-xl px-3 py-3 hover:bg-[#f2f3ff]"
          }
        >
          <span
            className={
              variant === "home"
                ? "font-medium"
                : "text-sm font-heading font-semibold text-[#131b2e]"
            }
          >
            {item.label}
          </span>
          {variant === "site" && item.desc ? (
            <p className="mt-0.5 text-xs text-[#727785]">{item.desc}</p>
          ) : null}
        </Link>
      ))}
      {menu.extra ? (
        <div
          className={
            variant === "home"
              ? "mt-1 border-t border-[#d2dfef] px-3 pt-2"
              : "mt-2 border-t border-[#c2c6d6]/20 px-3 pt-2"
          }
        >
          <p className="mb-2 text-[10px] font-mono uppercase tracking-widest text-[#727785]">
            {menu.extra.heading}
          </p>
          <div className="flex flex-wrap gap-2">
            {menu.extra.items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                className="text-xs text-[#175df5] hover:underline"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function OverflowSiteNav({
  variant = "site",
  onNavigate,
  mobileOpen = false,
}: OverflowSiteNavProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const moreMeasureRef = useRef<HTMLButtonElement>(null);
  const [visibleCount, setVisibleCount] = useState(siteNavEntries.length);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [moreOpen, setMoreOpen] = useState(false);
  const [ready, setReady] = useState(false);

  const recalc = useCallback(() => {
    const wrap = wrapRef.current;
    const measure = measureRef.current;
    const moreBtn = moreMeasureRef.current;
    if (!wrap || !measure || !moreBtn) return;

    const available = wrap.clientWidth;
    const gap = GAP[variant];
    const itemWidths = Array.from(
      measure.querySelectorAll<HTMLElement>("[data-nav-measure]")
    ).map((node) => node.offsetWidth);
    const moreWidth = moreBtn.offsetWidth;

    let used = 0;
    let count = 0;
    for (let i = 0; i < itemWidths.length; i += 1) {
      const next = used + (count > 0 ? gap : 0) + itemWidths[i];
      const remaining = itemWidths.length - (i + 1);
      const reserve = remaining > 0 ? gap + moreWidth : 0;
      if (next + reserve <= available) {
        used = next;
        count += 1;
      } else {
        break;
      }
    }

    if (count === 0 && itemWidths.length > 0 && moreWidth <= available) {
      count = 0;
    }

    setVisibleCount(count);
    setReady(true);
  }, [variant]);

  useLayoutEffect(() => {
    recalc();
  }, [recalc]);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const observer = new ResizeObserver(() => recalc());
    observer.observe(wrap);
    window.addEventListener("resize", recalc);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", recalc);
    };
  }, [recalc]);

  const visible = siteNavEntries.slice(0, visibleCount);
  const overflow = siteNavEntries.slice(visibleCount);
  const overflowLinks = flattenOverflow(overflow);
  const showMore = overflow.length > 0;

  const linkClass =
    variant === "home"
      ? "whitespace-nowrap text-sm font-medium text-[#0b1d3d] hover:text-[#175df5]"
      : "inline-flex items-center whitespace-nowrap rounded-lg px-3 py-2 text-sm font-heading font-semibold text-[#424754] transition-colors hover:bg-[#f2f3ff] hover:text-[#131b2e]";

  const moreBtnClass =
    variant === "home"
      ? "inline-flex items-center gap-1 whitespace-nowrap text-sm font-medium text-[#0b1d3d] hover:text-[#175df5]"
      : "inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-heading font-semibold text-[#424754] transition-colors hover:bg-[#f2f3ff] hover:text-[#131b2e]";

  if (mobileOpen) {
    return (
      <div className="flex w-full flex-col">
        {siteNavEntries.map((entry) =>
          entry.kind === "link" ? (
            <Link
              key={entry.id}
              href={entry.href}
              onClick={onNavigate}
              className={
                variant === "home"
                  ? "px-3 py-3 text-sm font-medium text-[#0b1d3d]"
                  : "px-3 py-2.5 text-sm font-heading font-semibold text-[#131b2e]"
              }
            >
              {entry.label}
            </Link>
          ) : (
            <div key={entry.id} className="py-2">
              <p
                className={
                  variant === "home"
                    ? "px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[#5b6b86]"
                    : "px-3 pt-2 pb-2 text-[10px] font-mono font-medium uppercase tracking-widest text-[#727785]"
                }
              >
                {entry.label}
              </p>
              {entry.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onNavigate}
                  className={
                    variant === "home"
                      ? "block px-3 py-2.5 text-sm font-medium text-[#0b1d3d]"
                      : "block px-3 py-2.5 text-sm font-heading font-semibold text-[#131b2e]"
                  }
                >
                  {item.label}
                </Link>
              ))}
              {entry.extra ? (
                <div className="flex flex-wrap gap-2 px-3 py-2">
                  {entry.extra.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onNavigate}
                      className="text-xs text-[#175df5] hover:underline"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          )
        )}
      </div>
    );
  }

  return (
    <div className="relative flex min-w-0 flex-1 items-center">
      <div
        ref={wrapRef}
        className={`relative flex min-w-0 flex-1 items-center ${
          variant === "home" ? "gap-5" : "gap-1"
        } ${ready ? "opacity-100" : "opacity-0"}`}
      >
        {visible.map((entry) =>
          entry.kind === "link" ? (
            <Link
              key={entry.id}
              href={entry.href}
              onClick={onNavigate}
              className={linkClass}
            >
              {entry.label}
            </Link>
          ) : (
            <div
              key={entry.id}
              className="relative"
              onMouseEnter={() => setOpenMenu(entry.id)}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                className={moreBtnClass}
                aria-expanded={openMenu === entry.id}
                onClick={() => setOpenMenu(entry.id)}
              >
                {entry.label}
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    openMenu === entry.id ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openMenu === entry.id ? (
                <div className="absolute left-0 top-full z-50 pt-2">
                  <MenuPanel
                    menu={entry}
                    variant={variant}
                    onNavigate={onNavigate}
                  />
                </div>
              ) : null}
            </div>
          )
        )}

        {showMore ? (
          <div
            className="relative"
            onMouseEnter={() => setMoreOpen(true)}
            onMouseLeave={() => setMoreOpen(false)}
          >
            <button
              type="button"
              className={moreBtnClass}
              aria-expanded={moreOpen}
              onClick={() => setMoreOpen(true)}
            >
              More
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  moreOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {moreOpen ? (
              <div className="absolute right-0 top-full z-50 pt-2">
                <div
                  className={
                    variant === "home"
                      ? "min-w-[240px] rounded-xl border border-[#d2dfef] bg-white p-2 shadow-[0_15px_25px_#10245212]"
                      : "min-w-[220px] rounded-2xl border border-[#c2c6d6]/30 bg-white p-2 shadow-xl"
                  }
                >
                  {overflowLinks.map((item) => (
                    <Link
                      key={`${item.group ?? "link"}-${item.href}`}
                      href={item.href}
                      onClick={() => {
                        setMoreOpen(false);
                        onNavigate?.();
                      }}
                      className={
                        variant === "home"
                          ? "block rounded-lg px-3 py-2 text-sm text-[#0b1d3d] hover:bg-[#f6faff]"
                          : "block rounded-xl px-4 py-2.5 text-sm font-heading font-medium text-[#424754] hover:bg-[#f2f3ff] hover:text-[#131b2e]"
                      }
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>

      <div
        ref={measureRef}
        aria-hidden="true"
        className={`pointer-events-none absolute -left-[9999px] top-0 flex items-center ${
          variant === "home" ? "gap-5" : "gap-1"
        }`}
      >
        {siteNavEntries.map((entry) => (
          <span
            key={entry.id}
            data-nav-measure
            className={
              entry.kind === "menu" ? `${moreBtnClass}` : `${linkClass}`
            }
          >
            {entry.label}
            {entry.kind === "menu" ? (
              <ChevronDown className="h-3.5 w-3.5" />
            ) : null}
          </span>
        ))}
        <button
          ref={moreMeasureRef}
          type="button"
          tabIndex={-1}
          className={moreBtnClass}
        >
          More
          <ChevronDown className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
