"use client";

/**
 * NAV — minimal page chrome, no competing top bar over the footage.
 *
 * Two quiet fixed pieces at z var(--z-chrome):
 *   1) a tiny top-left CORNER MARK (right of the timecode spine, in title-safe)
 *      — name + role, links to #top.
 *   2) a mono "Menu" button on the top-right, dropped one row BELOW the global
 *      ON-AIR TallyTag (which owns top-5/sm:top-6 on the right) so the two never
 *      collide. It opens a full-screen overlay SHEET.
 *
 * The sheet sits just under the intro (z var(--z-lightbox)): a focus-trapped,
 * Esc-closeable dialog with a visible Close button, body-scroll lock, and the
 * site.nav anchors as large font-display links that close the sheet on click.
 * Reduced-motion safe (renders instantly, no transition); otherwise a HELD
 * ease open/close. Focus returns to the Menu button on close.
 *
 * Tally red is NOT used here — it stays owned by the global signature.
 */

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { site } from "@/data/site";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { cn } from "@/lib/utils";

const HELD = [0.16, 1, 0.3, 1] as const;

/** Elements inside the sheet that can receive focus, for the focus trap. */
const FOCUSABLE =
  'a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])';

export function Nav() {
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();

  const close = useCallback(() => setOpen(false), []);

  // Lock body scroll while the sheet is open; restore on close/unmount.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // Move focus into the sheet on open; return it to the trigger only after a
  // real open→close (never steal focus to the Menu button on first mount).
  const wasOpen = useRef(false);
  useEffect(() => {
    if (open) {
      closeRef.current?.focus();
    } else if (wasOpen.current) {
      triggerRef.current?.focus();
    }
    wasOpen.current = open;
  }, [open]);

  // Esc to close + a simple Tab focus trap kept inside the sheet.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab") return;
      const sheet = sheetRef.current;
      if (!sheet) return;
      const items = Array.from(
        sheet.querySelectorAll<HTMLElement>(FOCUSABLE)
      ).filter((el) => el.offsetParent !== null);
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (e.shiftKey && (active === first || !sheet.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  return (
    <>
      {/* ── 1 · corner mark — quiet identity, links home (blueprint global) ── */}
      <Link
        href="/"
        className="group fixed -my-2 flex flex-col py-2 leading-none"
        style={{
          zIndex: "var(--z-chrome)",
          top: "max(1.25rem, env(safe-area-inset-top))",
          left: "max(var(--safe-x), calc(var(--spine-w) + 0.75rem), env(safe-area-inset-left))",
        }}
        aria-label={`${site.name} ${site.role} — home`}
      >
        <span className="font-display text-[0.95rem] tracking-tight text-ink transition-opacity duration-100 group-hover:opacity-70">
          {site.name}
        </span>
        <span className="slate-label mt-1 text-[10px]">{site.role}</span>
      </Link>

      {/* ── 2 · menu trigger — dropped below the ON-AIR tag on the right ── */}
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-haspopup="dialog"
        className={cn(
          "slate-label fixed -mr-2 inline-flex min-h-[44px] items-center gap-2",
          "rounded-[2px] px-2 py-3 text-ink transition-opacity duration-100 hover:opacity-70"
        )}
        style={{
          zIndex: "var(--z-chrome)",
          top: "calc(max(1.25rem, env(safe-area-inset-top)) + 2.75rem)",
          right: "max(var(--safe-x), env(safe-area-inset-right))",
        }}
      >
        <span aria-hidden="true" className="flex flex-col gap-[3px]">
          <span className="block h-px w-4 bg-ink" />
          <span className="block h-px w-4 bg-ink" />
        </span>
        Menu
      </button>

      {/* ── the overlay sheet ── */}
      <AnimatePresence>
        {open ? (
          <motion.div
            ref={sheetRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="safe-x fixed inset-0 flex flex-col overflow-y-auto bg-bg/98"
            style={{
              zIndex: "var(--z-lightbox)",
              paddingTop: "env(safe-area-inset-top)",
              paddingBottom: "env(safe-area-inset-bottom)",
            }}
            initial={reduced ? false : { opacity: 0 }}
            animate={reduced ? undefined : { opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.45, ease: HELD }}
          >
            {/* sheet header: title + visible close control */}
            <div className="flex items-start justify-between pt-5 sm:pt-6">
              <span id={titleId} className="slate-label">
                Index
              </span>
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label="Close menu"
                className="slate-label -mr-2 inline-flex min-h-[44px] items-center gap-2 rounded-[2px] px-2 py-3 text-ink transition-opacity duration-100 hover:opacity-70"
              >
                Close
                <span aria-hidden="true" className="relative block h-3 w-3">
                  <span className="absolute left-1/2 top-1/2 block h-px w-4 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-ink" />
                  <span className="absolute left-1/2 top-1/2 block h-px w-4 -translate-x-1/2 -translate-y-1/2 -rotate-45 bg-ink" />
                </span>
              </button>
            </div>

            {/* large nav anchors */}
            <nav
              aria-label="Sections"
              className="flex flex-1 flex-col justify-center py-12"
            >
              <ul className="flex flex-col gap-1">
                {site.nav.map((item, i) => (
                  <li key={item.href} className="flex items-baseline gap-5">
                    <span className="slate-label w-7 shrink-0 text-[11px] tabular-nums opacity-50">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <Link
                      href={item.href}
                      onClick={close}
                      className="font-display text-[clamp(2.5rem,9vw,5rem)] leading-[1.02] text-ink transition-opacity duration-100 hover:opacity-60"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* quiet contact footer: email + location */}
            <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3 border-t border-hairline py-6">
              <a
                href={site.emailHref}
                onClick={close}
                className="font-body text-[1.0625rem] text-ink transition-opacity duration-100 hover:opacity-70 sm:text-[1.15rem]"
              >
                {site.email}
              </a>
              <span className="slate-label">{site.location}</span>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
