import type { Metadata, Viewport } from "next";
import {
  Plus_Jakarta_Sans,
  Bricolage_Grotesque,
  Instrument_Serif,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/providers/LenisProvider";
import { ModeProvider } from "@/components/providers/ModeProvider";
import FloatingNav from "@/components/layout/FloatingNav";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/ui/ScrollToTop";
import CommandPalette from "@/components/ui/CommandPalette";
import Preloader from "@/components/ui/Preloader";
import PromoFloatingButton from "@/components/ui/PromoFloatingButton";
import ReadingProgress from "@/components/ui/ReadingProgress";
import StudioToast from "@/components/ui/StudioToast";
import StudioCursor from "@/components/ui/StudioCursor";
import SectionTelemetryRail from "@/components/ui/SectionTelemetryRail";

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F3F2EC" },
    { media: "(prefers-color-scheme: dark)", color: "#0A0A0B" },
  ],
};

// Blocking FOUC-prevention script: applies saved color-scheme & signal accent before first paint
const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem("color-scheme");var m=document.querySelector('meta[name="color-scheme"]');if(s==="light"||s==="dark"){document.documentElement.dataset.theme=s;if(m)m.content=s;}else{delete document.documentElement.dataset.theme;if(m)m.content="light dark";}var a=localStorage.getItem("vin_accent");if(a==="mono"||a==="volt"||a==="crimson"||a==="cyan"){document.documentElement.dataset.accent=a;}}catch(e){}})();`;

const sans = Plus_Jakarta_Sans({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const display = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const serif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono-code",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vinworkspace.vercel.app"),
  title: {
    default: "Kelvin Marcello — Full Stack Developer",
    template: "%s — Kelvin Marcello",
  },
  description:
    "Full Stack Developer & AI Integrator based in Surabaya, Indonesia. Building modern web applications with Next.js, TypeScript, and React.",
  keywords: ["Full Stack Developer", "Next.js", "TypeScript", "React", "AI", "Portfolio", "Kelvin Marcello", "Surabaya"],
  authors: [{ name: "Kelvin Marcello", url: "https://vinworkspace.vercel.app" }],
  creator: "Kelvin Marcello",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/logo-mark.png", type: "image/png" },
    ],
    apple: "/logo-mark.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://vinworkspace.vercel.app",
    siteName: "Kelvin Marcello",
    title: "Kelvin Marcello — Full Stack Developer",
    description:
      "Full Stack Developer & AI Integrator based in Surabaya, Indonesia. Building modern web applications with Next.js, TypeScript, and React.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Kelvin Marcello — Full Stack Developer & AI Integrator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kelvin Marcello — Full Stack Developer",
    description:
      "Full Stack Developer & AI Integrator based in Surabaya, Indonesia.",
    images: ["/og-image.jpg"],
    creator: "@vinworkspace",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${display.variable} ${serif.variable} ${mono.variable} antialiased scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="theme-zone min-h-screen flex flex-col overflow-x-clip">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[300] zz-btn px-4 py-2 text-xs font-mono"
        >
          Skip to content
        </a>
        <ModeProvider>
          <LenisProvider>
            <Preloader />
            <ReadingProgress />
            <FloatingNav />
            <main id="main-content" className="flex-1 w-full relative">
              {children}
            </main>
            <Footer />
            <SectionTelemetryRail />
            <ScrollToTop />
            <PromoFloatingButton />
            <CommandPalette />
            <StudioToast />
            <StudioCursor />
          </LenisProvider>
        </ModeProvider>
      </body>
    </html>
  );
}
