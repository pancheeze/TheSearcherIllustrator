"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { usePrototype } from "@/lib/state";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { role, setRole, theme, setTheme, toggleTheme } = usePrototype();
  useEffect(() => {
    const readingOrWriting = pathname !== "/" && pathname !== "/gallery" && !pathname.startsWith("/artist");
    setTheme(readingOrWriting ? "light" : "dark");
  }, [pathname, setTheme]);
  const memberLinks = [
    { href: "/feed", label: "Feed" },
    { href: "/upload", label: "Upload" },
    { href: "/my-works", label: "My works" },
    { href: "/artist/mara", label: "Profile" },
  ];
  const adminLinks = [
    { href: "/admin", label: "Overview" },
    { href: "/admin/review", label: "Review" },
  ];
  const links = role === "Visitor"
    ? [{ href: "/", label: "Home" }, { href: "/gallery", label: "Gallery" }]
    : role === "Admin"
      ? [...memberLinks, ...adminLinks, { href: "/gallery", label: "Gallery" }]
      : [...memberLinks, { href: "/gallery", label: "Gallery" }];

  return (
    <div className={`site-frame theme-${theme}`}>
      <header className="site-header">
        <Link href="/" className="wordmark" aria-label="The Searcher, home">
          <span className="wordmark-title">THE SEARCHER</span><small>ILLUSTRATION DESK</small>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => <Link key={link.href} href={link.href} className={pathname === link.href ? "active" : ""}>{link.label}</Link>)}
        </nav>
        <div className="header-tools">
          <label className="role-switch"><span>VIEW AS</span><select aria-label="Preview role" value={role} onChange={(event) => setRole(event.target.value as "Visitor" | "Member" | "Admin")}><option>Visitor</option><option>Member</option><option>Admin</option></select></label>
          <button className="theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}><span aria-hidden="true">{theme === "dark" ? "◐" : "◑"}</span><span className="theme-label">{theme === "dark" ? "DARK" : "LIGHT"}</span></button>
        </div>
      </header>
      <main className="main-content">{children}</main>
      {role !== "Visitor" && (
        <nav className="mobile-nav" aria-label="Member navigation">
          <Link href="/feed" className={pathname === "/feed" ? "active" : ""}><span>01</span>Feed</Link>
          <Link href="/upload" className={pathname === "/upload" ? "active" : ""}><span>+</span>Upload</Link>
          <Link href="/my-works" className={pathname === "/my-works" ? "active" : ""}><span>03</span>My works</Link>
          <Link href={`/artist/${role === "Admin" ? "mara" : "mara"}`} className={pathname.startsWith("/artist") ? "active" : ""}><span>04</span>Profile</Link>
        </nav>
      )}
      {role !== "Visitor" && pathname !== "/upload" && <Link className="floating-upload" href="/upload" aria-label="Upload artwork">+</Link>}
      <footer className="site-footer">
        <span>THE SEARCHER · PUP STO. TOMAS</span><span>Adhering to the Truth for the Welfare of the People.</span><Link href="/login">STAFF ACCESS ↗</Link>
      </footer>
    </div>
  );
}
