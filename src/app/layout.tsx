import type { Metadata, Viewport } from "next";
import "./globals.css";
import { fontDisplay, fontBody, fontMono } from "@/lib/fonts";
import { site } from "@/data/site";
import { BASE_PATH } from "@/lib/asset";

// og:image / canonical are resolved against `metadataBase` (which already
// includes the sub-path), so they must NOT get an extra BASE_PATH. Favicon /
// manifest / media are emitted verbatim, so those DO get BASE_PATH.
const OG_IMAGE = site.meta.ogImage;
import { TallyProvider } from "@/lib/tally-context";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Grain } from "@/components/site/Grain";
import { TimecodeSpine } from "@/components/site/TimecodeSpine";
import { TallyTag } from "@/components/site/TallyTag";
import { CustomCursor } from "@/components/site/CustomCursor";

export const metadata: Metadata = {
  metadataBase: new URL(site.meta.url),
  title: {
    default: site.meta.title,
    template: "%s — Jahanvi Sharma",
  },
  description: site.meta.description,
  applicationName: "Jahanvi Sharma — Portfolio",
  authors: [{ name: site.name }],
  creator: site.name,
  keywords: [
    "Jahanvi Sharma",
    "Production Head",
    "branded content producer",
    "branded content IPs",
    "JK Super Cement",
    "JK Maxx Paints",
    "post-production",
    "content strategy",
    "Delhi NCR",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.meta.url,
    siteName: site.meta.title,
    title: site.meta.title,
    description: site.meta.description,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Jahanvi Sharma — Production Head & Branded Content Producer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.meta.title,
    description: site.meta.description,
    images: [OG_IMAGE],
  },
  icons: {
    icon: [
      { url: `${BASE_PATH}/favicon-48.png`, sizes: "48x48", type: "image/png" },
      { url: `${BASE_PATH}/favicon-192.png`, sizes: "192x192", type: "image/png" },
      { url: `${BASE_PATH}/favicon-512.png`, sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: `${BASE_PATH}/apple-touch-icon.png`, sizes: "180x180", type: "image/png" }],
    shortcut: `${BASE_PATH}/favicon-192.png`,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f6f3ee",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
  // Paint under the notch / Dynamic Island and enable env(safe-area-inset-*).
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fontDisplay.variable} ${fontBody.variable} ${fontMono.variable}`}
    >
      <body>
        {/* No-JS fallback: never leave reveal-animated content stuck invisible. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1 !important;transform:none !important}`}</style>
        </noscript>

        <a
          href="#main"
          className="slate-label sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[2px] focus:border focus:border-hairline focus:bg-surface focus:px-4 focus:py-2"
          style={{ color: "var(--color-ink)" }}
        >
          Skip to content
        </a>

        <TallyProvider>
          {/* legibility scrim behind the fixed top chrome (content area only,
              so the timecode spine stays crisp) */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed right-0 top-0 h-28"
            style={{
              left: "var(--spine-w)",
              zIndex: 45,
              background:
                "linear-gradient(to bottom, rgba(246,243,238,.92), rgba(246,243,238,.6) 45%, transparent)",
            }}
          />
          <Grain />
          <TimecodeSpine />
          <TallyTag />
          <CustomCursor />

          <SmoothScroll>
            <div className="spine-offset">{children}</div>
          </SmoothScroll>
        </TallyProvider>
      </body>
    </html>
  );
}
