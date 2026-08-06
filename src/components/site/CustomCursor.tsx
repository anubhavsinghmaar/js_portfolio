"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * The cursor becomes a small echo REC-dot — a second, subordinate playhead —
 * and blooms into a PLAY ring over playable footage (any `[data-cursor="play"]`
 * element). The element is always rendered but CSS-gated: hidden on coarse
 * pointers and under reduced motion (.tally-cursor in globals.css), so there is
 * no mount-time state. Listeners attach only on a fine pointer with motion on.
 */
export function CustomCursor() {
  const reduced = useReducedMotion();
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const el = ringRef.current;
    if (!el) return;

    document.documentElement.classList.add("cursor-none");

    const s = { x: 0, y: 0, tx: 0, ty: 0, raf: 0, over: false, link: false };

    const loop = () => {
      s.raf = 0;
      s.x += (s.tx - s.x) * 0.22;
      s.y += (s.ty - s.y) * 0.22;
      el.style.transform = `translate3d(${s.x}px, ${s.y}px, 0) translate(-50%, -50%)`;
      if (Math.abs(s.tx - s.x) > 0.4 || Math.abs(s.ty - s.y) > 0.4) {
        s.raf = requestAnimationFrame(loop);
      }
    };

    const onMove = (e: PointerEvent) => {
      s.tx = e.clientX;
      s.ty = e.clientY;
      const target = e.target as HTMLElement | null;
      const over = !!target?.closest?.('[data-cursor="play"]');
      if (over !== s.over) {
        s.over = over;
        el.setAttribute("data-over", over ? "1" : "0");
      }
      // Over any control (menu links, buttons, summaries) the dot grows so it
      // is easy to aim with — it is the only pointer the user has here.
      const link =
        !over && !!target?.closest?.('a, button, summary, [role="button"]');
      if (link !== s.link) {
        s.link = link;
        el.setAttribute("data-link", link ? "1" : "0");
      }
      if (!s.raf) s.raf = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.classList.remove("cursor-none");
      if (s.raf) cancelAnimationFrame(s.raf);
    };
  }, [reduced]);

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      data-over="0"
      data-link="0"
      className="tally-cursor group pointer-events-none fixed left-0 top-0"
      style={{ zIndex: "var(--z-cursor)", transform: "translate3d(-100px, -100px, 0)" }}
    >
      {/* rest: tiny solid REC echo dot — grows over controls, with a soft halo
          so it stays visible on both paper and footage */}
      <span
        className="absolute left-1/2 top-1/2 h-[9px] w-[9px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-tally transition-[opacity,transform] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] group-data-[link=1]:scale-[1.9] group-data-[over=1]:opacity-0"
        style={{ boxShadow: "0 0 0 1.5px rgba(246,243,238,.55), 0 1px 6px rgba(10,11,14,.4)" }}
      />
      {/* over footage: PLAY ring */}
      <span className="flex h-12 w-12 scale-[0.55] items-center justify-center rounded-full border border-tally opacity-0 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-data-[over=1]:scale-100 group-data-[over=1]:opacity-100">
        <span className="slate-label text-[9px]" style={{ color: "var(--color-tally)" }}>
          Play
        </span>
      </span>
    </div>
  );
}
