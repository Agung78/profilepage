"use client";

import { useEffect, useRef, useState } from "react";
import { useSlidingIndicator } from "@/hooks/use-sliding-indicator";
import { Icon } from "@/lib/icons";
import { navItems, person } from "@/lib/content";

const SECTION_LINKS = navItems.filter((item) => item.href !== "#contact");
const CONTACT_LINK = navItems.find((item) => item.href === "#contact");

/** `base="/"` on sub-pages so hash links point at the home page sections. */
export function SiteNav({
  base = "",
  activeSection,
}: {
  base?: string;
  activeSection?: string;
}) {
  const [open, setOpen] = useState(false);
  const [activeHref, setActiveHref] = useState(activeSection ?? "");
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const navListRef = useRef<HTMLUListElement>(null);
  const activeLinkRef = useRef<HTMLAnchorElement | null>(null);
  const isHome = base === "";

  const isSectionLinkActive = SECTION_LINKS.some((item) => item.href === activeHref);
  const navIndicator = useSlidingIndicator(
    navListRef,
    activeLinkRef,
    [activeHref, isSectionLinkActive],
    "underline"
  );

  useEffect(() => {
    if (!isHome) {
      setActiveHref(activeSection ?? "");
      return;
    }

    const ids = navItems.map((item) => item.href.slice(1));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        const current = ids.find((id) => visible.has(id));
        if (current) setActiveHref(`#${current}`);
        else if (window.scrollY < 160) setActiveHref("");
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [isHome, activeSection]);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      const nextScrolled = window.scrollY > 16;
      setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));

      const el = progressRef.current;
      if (!el) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max <= 40) {
        el.style.opacity = "0";
        el.style.transform = "scaleX(0)";
        return;
      }
      el.style.opacity = "1";
      const ratio = Math.min(1, Math.max(0, window.scrollY / max));
      el.style.transform = `scaleX(${ratio})`;
    };

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isHome]);

  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };

    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-[2px] transition-colors duration-200 ${
        scrolled ? "border-line bg-paper/95" : "border-line/50 bg-paper/90"
      }`}
    >
      <nav
        aria-label={`${person.shortName} primary`}
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        <a
          href={`${base}#top`}
          className="-my-2 py-2 font-display text-lg font-medium tracking-[-0.01em] text-ink transition-colors hover:text-flare"
        >
          {person.shortName}
        </a>

        <div className="hidden items-center gap-7 md:flex">
          <ul ref={navListRef} className="relative flex items-center gap-7 text-base">
            {SECTION_LINKS.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <li key={item.href}>
                  <a
                    ref={isActive ? activeLinkRef : undefined}
                    href={`${base}${item.href}`}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative inline-block py-2 text-base transition-colors hover:text-ink focus-visible:text-ink ${
                      isActive
                        ? navIndicator.ready
                          ? "text-ink"
                          : "text-ink after:absolute after:bottom-1 after:left-0 after:h-[2px] after:w-full after:bg-flare"
                        : "text-ink-soft"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
            <li aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-1 h-[2px]">
              <span
                className="block h-[2px] w-px origin-left bg-flare"
                style={navIndicator.style}
              />
            </li>
          </ul>

          {CONTACT_LINK && (
            <a
              href={`${base}${CONTACT_LINK.href}`}
              aria-current={activeHref === CONTACT_LINK.href ? "location" : undefined}
              className="inline-flex min-h-11 items-center border border-ink bg-ink px-4 py-2 text-sm font-semibold text-paper transition-colors hover:border-flare hover:bg-flare"
            >
              {CONTACT_LINK.label}
            </a>
          )}
        </div>

        <button
          ref={button}
          type="button"
          className="relative -mr-2 flex h-11 w-11 items-center justify-center text-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <Icon
            icon="solar:hamburger-menu-linear"
            className={`absolute h-6 w-6 transition-[opacity,transform] duration-300 ease-out-quart ${open ? "rotate-90 opacity-0" : "opacity-100"}`}
            aria-hidden="true"
          />
          <Icon
            icon="solar:close-square-linear"
            className={`absolute h-6 w-6 transition-[opacity,transform] duration-300 ease-out-quart ${open ? "opacity-100" : "-rotate-90 opacity-0"}`}
            aria-hidden="true"
          />
        </button>
      </nav>

      <div
        ref={progressRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-[2px] origin-left bg-flare transition-opacity duration-200"
        style={{ transform: "scaleX(0)", opacity: 0 }}
      />

      {/* Always mounted: 0fr -> 1fr height + opacity. `visibility` flips at the
          end of the transition so closed links leave the tab order / a11y tree. */}
      <div
        aria-hidden={!open}
        className={`grid bg-paper transition-[grid-template-rows,opacity,visibility] ease-out-quart md:hidden ${
          open
            ? "visible grid-rows-[1fr] border-t border-line opacity-100 duration-300"
            : "invisible grid-rows-[0fr] border-t border-transparent opacity-0 duration-200"
        }`}
      >
        <ul id="mobile-menu" className="min-h-0 overflow-hidden px-5 pb-4">
          {SECTION_LINKS.map((item, i) => {
            const isActive = activeHref === item.href;
            return (
              <li
                key={item.href}
                className={`border-b border-line/60 transition-[opacity,transform] ease-out-quart last:border-0 ${
                  open ? "translate-y-0 opacity-100 duration-300" : "translate-y-2 opacity-0 duration-150"
                }`}
                style={{ transitionDelay: open ? `${60 + i * 35}ms` : "0ms" }}
              >
                <a
                  href={`${base}${item.href}`}
                  tabIndex={open ? 0 : -1}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setOpen(false)}
                  className={`flex min-h-11 items-center py-3 font-display text-xl transition-colors ${
                    isActive ? "text-flare" : "text-ink"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
          {CONTACT_LINK && (
            <li
              className={`pt-4 transition-[opacity,transform] ease-out-quart ${
                open ? "translate-y-0 opacity-100 duration-300" : "translate-y-2 opacity-0 duration-150"
              }`}
              style={{ transitionDelay: open ? `${60 + SECTION_LINKS.length * 35}ms` : "0ms" }}
            >
              <a
                href={`${base}${CONTACT_LINK.href}`}
                tabIndex={open ? 0 : -1}
                aria-current={activeHref === CONTACT_LINK.href ? "location" : undefined}
                onClick={() => setOpen(false)}
                className="flex min-h-11 w-full items-center justify-center bg-ink px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-flare"
              >
                {CONTACT_LINK.label}
              </a>
            </li>
          )}
        </ul>
      </div>
    </header>
  );
}
