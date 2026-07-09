/**
 * A whisper of broadcast signal: a static tiled fractalNoise grain over the
 * black gutters. GPU-cheap (no per-frame redraw), 4% opacity, overlay blend.
 * Hidden under reduced motion via globals.css.
 */
export function Grain() {
  return (
    <svg className="grain" aria-hidden="true" focusable="false">
      <filter id="tally-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.9"
          numOctaves="2"
          stitchTiles="stitch"
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#tally-grain)" />
    </svg>
  );
}
