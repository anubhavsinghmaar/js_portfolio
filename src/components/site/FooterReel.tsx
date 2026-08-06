"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * Footer background reel - a quiet closing band that bookends the hero.
 *
 * Lazy by design: the clip only loads + plays once the footer nears the
 * viewport (IntersectionObserver, 500px rootMargin), so it costs nothing on
 * first load. Mobile-safe autoplay (muted + playsInline + autoPlay) for iOS
 * Safari and Android Chrome. Under reduced motion it renders the static poster
 * only - no video, no autoplay.
 */
export function FooterReel({
  mp4,
  webm,
  poster,
}: {
  mp4: string;
  webm: string;
  poster: string;
}) {
  const reduced = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setActive(true);
          io.disconnect();
        }
      },
      { rootMargin: "500px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  useEffect(() => {
    if (active) videoRef.current?.play().catch(() => {});
  }, [active]);

  const grade = { filter: "saturate(0.8) brightness(0.66)" } as const;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-bg"
    >
      {!reduced && active ? (
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          style={grade}
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          poster={poster}
        >
          <source src={webm} type="video/webm" />
          <source src={mp4} type="video/mp4" />
        </video>
      ) : (
        /* eslint-disable-next-line @next/next/no-img-element -- static export; decorative poster */
        <img
          src={poster}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          style={grade}
        />
      )}

      {/* legibility scrim - darkest toward the bottom where the credits sit */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(11,12,14,.6) 0%, rgba(11,12,14,.45) 40%, rgba(11,12,14,.9) 100%)",
        }}
      />
    </div>
  );
}
