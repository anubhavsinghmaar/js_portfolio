"use client";

/**
 * ReelLightbox - an accessible, focus-trapped video modal for playing a reel.
 *
 * Controlled (open/onClose). When open it locks page scroll, traps Tab inside
 * the dialog, focuses the Close control, and restores focus to the previously
 * focused element on close. Esc and a backdrop click both close. If no `src`
 * is supplied (TODO media) it shows the on-brand FrameFallback instead of a
 * broken player. Reduced-motion safe: the global CSS blanket disables the
 * fade, and nothing here animates meaning. Red stays reserved - none used.
 */

import { useCallback, useEffect, useRef } from "react";
import { FrameFallback } from "@/components/ui/FrameFallback";

const FOCUSABLE =
  'a[href],area[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),video[controls],[tabindex]:not([tabindex="-1"])';

export function ReelLightbox({
  open,
  onClose,
  title,
  src,
  poster,
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  src?: string | null;
  poster?: string | null;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);

  const label = title || "Reel";

  // Esc to close + Tab focus trap, scoped to while-open.
  const onKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab") return;

      const root = dialogRef.current;
      if (!root) return;
      const nodes = Array.from(
        root.querySelectorAll<HTMLElement>(FOCUSABLE)
      ).filter((el) => el.offsetParent !== null || el === document.activeElement);
      if (nodes.length === 0) {
        e.preventDefault();
        closeRef.current?.focus();
        return;
      }
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      const active = document.activeElement;

      if (e.shiftKey && (active === first || !root.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    },
    [onClose]
  );

  // Scroll lock + open/restore focus management.
  useEffect(() => {
    if (!open) return;

    restoreRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    // Focus the close control on the next frame so the dialog has mounted.
    const id = window.requestAnimationFrame(() => closeRef.current?.focus());

    return () => {
      document.body.style.overflow = overflow;
      window.cancelAnimationFrame(id);
      restoreRef.current?.focus?.();
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={label}
      ref={dialogRef}
      onKeyDown={onKeyDown}
      onMouseDown={(e) => {
        // Close only when the backdrop itself is the mousedown target,
        // never when the click started inside the player.
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 grid place-items-center bg-bg/92 p-4 sm:p-8"
      style={{ zIndex: "var(--z-lightbox)" }}
    >
      <div className="relative w-full max-w-5xl">
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="slate-label absolute -top-9 right-0 inline-flex items-center gap-2 rounded-[2px] px-1 py-1 text-ink transition-colors duration-100 hover:text-ink-muted"
        >
          Close <span aria-hidden="true">✕</span>
        </button>

        <div
          className="relative w-full overflow-hidden bg-bg ring-1 ring-hairline"
          style={{ aspectRatio: "16 / 9" }}
        >
          {src ? (
            <video
              className="absolute inset-0 h-full w-full"
              src={src}
              poster={poster ?? undefined}
              controls
              autoPlay
              muted
              playsInline
            />
          ) : (
            <FrameFallback
              ratio="16 / 9"
              tag="Reel"
              label={title ? title : "Reel · to be added"}
            />
          )}
        </div>
      </div>
    </div>
  );
}
