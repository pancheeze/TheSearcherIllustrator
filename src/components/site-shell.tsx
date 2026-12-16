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
        <div className="site-container header-inner">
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
        </div>
      </header>
      <main className="main-content">{children}</main>
      {role !== "Visitor" && (
        <nav className="mobile-nav" aria-label="Member navigation">
          <Link href="/feed" className={pathname === "/feed" ? "active" : ""}><span aria-hidden="true">F</span><span>Feed</span></Link>
          <Link href="/upload" className={pathname === "/upload" ? "active" : ""}><span aria-hidden="true">+</span><span>Upload</span></Link>
          <Link href="/my-works" className={pathname === "/my-works" ? "active" : ""}><span aria-hidden="true">W</span><span>My works</span></Link>
          <Link href="/artist/mara" className={pathname.startsWith("/artist") ? "active" : ""}><span aria-hidden="true">P</span><span>Profile</span></Link>
          <Link href="/gallery" className={pathname === "/gallery" ? "active" : ""}><span aria-hidden="true">G</span><span>Gallery</span></Link>
        </nav>
      )}
      <footer className="site-footer">
        <div className="site-container footer-inner">
          <span>THE SEARCHER · PUP STO. TOMAS</span><span>Adhering to the Truth for the Welfare of the People.</span><Link href="/login">STAFF ACCESS ↗</Link>
        </div>
      </footer>
    </div>
  );
}
