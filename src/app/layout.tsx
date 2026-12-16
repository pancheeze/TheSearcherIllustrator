import type { Metadata, Viewport } from "next";
import { Anton, Courier_Prime, Libre_Caslon_Text, Reenie_Beanie, Special_Elite } from "next/font/google";
import { SiteShell } from "@/components/site-shell";
import { PrototypeProvider } from "@/lib/state";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

const anton = Anton({ weight: "400", subsets: ["latin"], display: "swap", variable: "--font-anton" });
const courierPrime = Courier_Prime({ weight: ["400", "700"], subsets: ["latin"], display: "swap", variable: "--font-courier-prime" });
const libreCaslonText = Libre_Caslon_Text({ weight: ["400", "700"], style: ["normal", "italic"], subsets: ["latin"], display: "swap", variable: "--font-libre-caslon-text" });
const reenieBeanie = Reenie_Beanie({ weight: "400", subsets: ["latin"], display: "swap", variable: "--font-reenie-beanie" });
const specialElite = Special_Elite({ weight: "400", subsets: ["latin"], display: "swap", variable: "--font-special-elite" });

const themeInitScript = `(() => {
  let savedTheme = null;
  try {
    savedTheme = window.localStorage.getItem("searcher-theme");
  } catch (error) {
    console.warn("Could not read the saved Searcher theme.", error);
  }
  const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
  const root = document.documentElement;
  root.dataset.theme =
    savedTheme === "light" || savedTheme === "dark"
      ? savedTheme
      : prefersLight ? "light" : "dark";
  const updateThemeColor = () => {
    const color = window.getComputedStyle(root).getPropertyValue("--bg").trim();
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta && color) meta.setAttribute("content", color);
  };
  updateThemeColor();
  window.requestAnimationFrame(updateThemeColor);
})();`;

const ogImage = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "The Searcher Illustration Desk",
};

export const metadata: Metadata = {
  title: "The Searcher — Illustration Desk",
  description: "The pictures behind the paper. Made by the people who make it.",
  metadataBase: siteUrl,
  applicationName: "The Searcher Illustration Desk",
  manifest: "/manifest.webmanifest",
  openGraph: {
    type: "website",
    title: "The Searcher — Illustration Desk",
    description: "The pictures behind the paper. Made by the people who make it.",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Searcher — Illustration Desk",
    description: "The pictures behind the paper. Made by the people who make it.",
    images: [ogImage.url],
  },
  appleWebApp: {
    capable: true,
    title: "Searcher Desk",
    statusBarStyle: "black-translucent",
  },
  icons: {
    icon: [
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const fontVariables = [anton.variable, courierPrime.variable, libreCaslonText.variable, reenieBeanie.variable, specialElite.variable].join(" ");
  return <html lang="en" className={fontVariables} data-theme="dark" data-scroll-behavior="smooth" suppressHydrationWarning><head><meta name="theme-color" content="transparent" /><script dangerouslySetInnerHTML={{ __html: themeInitScript }} /></head><body><PrototypeProvider><SiteShell>{children}</SiteShell></PrototypeProvider></body></html>;
}
