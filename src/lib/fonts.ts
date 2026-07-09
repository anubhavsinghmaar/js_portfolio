import localFont from "next/font/local";
import { JetBrains_Mono } from "next/font/google";

// Clash Display (Fontshare, free commercial license) — announcements only.
// Variable file so the single kinetic moment (the word "watched" thickening) is smooth.
export const fontDisplay = localFont({
  src: "../../public/fonts/ClashDisplay-Variable.woff2",
  variable: "--font-clash",
  weight: "200 700",
  display: "swap",
  preload: true,
  fallback: ["system-ui", "sans-serif"],
});

// Supreme (Fontshare, free commercial license) — all running copy; keeps the dark warm.
export const fontBody = localFont({
  src: "../../public/fonts/Supreme-Variable.woff2",
  variable: "--font-supreme",
  weight: "300 700",
  display: "swap",
  preload: true,
  fallback: ["system-ui", "sans-serif"],
});

// JetBrains Mono (OFL, self-hosted via next/font) — the technical layer:
// timecodes, view-counts, slate metadata, EDL credits. Tabular by default.
export const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jbmono",
  display: "swap",
});
