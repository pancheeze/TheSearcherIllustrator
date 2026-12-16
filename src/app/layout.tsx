import type { Metadata, Viewport } from "next";
import { SiteShell } from "@/components/site-shell";
import { PrototypeProvider } from "@/lib/state";
import "./globals.css";

const themeInitScript = `(() => {
  let savedTheme = null;
  try {
    savedTheme = window.localStorage.getItem("searcher-theme");
  } catch (error) {
    console.warn("Could not read the saved Searcher theme.", error);
  }
  const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
  document.documentElement.dataset.theme =
    savedTheme === "light" || savedTheme === "dark"
      ? savedTheme
      : prefersLight ? "light" : "dark";
})();`;

export const metadata: Metadata = {
  title: "The Searcher — Illustration Desk",
  description: "The pictures behind the paper. Made by the people who make it.",
  applicationName: "The Searcher Illustration Desk",
  manifest: "/manifest.webmanifest",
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
  themeColor: "#0A0A0A",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-theme="dark" data-scroll-behavior="smooth" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: themeInitScript }} /></head><body><PrototypeProvider><SiteShell>{children}</SiteShell></PrototypeProvider></body></html>;
}
