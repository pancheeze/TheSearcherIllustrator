"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { artworks, type Artwork, type ArtworkStatus, type Critique, type Role } from "./data";

type PrototypeState = {
  role: Role;
  setRole: (role: Role) => void;
  toggleTheme: () => void;
  posts: Artwork[];
  addPost: (post: Artwork) => void;
  updatePost: (post: Artwork) => void;
  removePost: (id: string) => void;
  addCritique: (artworkId: string, critique: Critique) => void;
  removeCritique: (artworkId: string, critiqueId: string) => void;
  toggleFeatured: (id: string) => void;
  setArtworkStatus: (id: string, status: ArtworkStatus) => void;
  setFacebookLink: (id: string, link: string) => void;
};

const PrototypeContext = createContext<PrototypeState | null>(null);
const STORAGE_KEY = "searcher-prototype";
const THEME_STORAGE_KEY = "searcher-theme";

export function PrototypeProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<Role>("Visitor");
  const [posts, setPosts] = useState<Artwork[]>(artworks);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as { role?: Role; posts?: Artwork[] };
        if (parsed.role) setRole(parsed.role);
        if (parsed.posts) {
          setPosts(parsed.posts.map((post) => {
            const status = post.status ?? (post.featured ? "Featured" : "Published");
            return { ...post, status, featured: status === "Featured" };
          }));
        }
      } catch (error) {
        console.error("Could not read the saved Searcher prototype state.", error);
        window.localStorage.removeItem(STORAGE_KEY);
      }
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ role, posts }));
  }, [role, posts]);

  const value = useMemo<PrototypeState>(() => ({
    role,
    setRole,
    toggleTheme: () => {
      const root = document.documentElement;
      const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
      root.dataset.theme = nextTheme;
      const themeColor = window.getComputedStyle(root).getPropertyValue("--bg").trim();
      const themeMeta = document.querySelector('meta[name="theme-color"]');
      if (themeMeta && themeColor) themeMeta.setAttribute("content", themeColor);
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
      } catch (error) {
        console.error("Could not save the selected Searcher theme.", error);
      }
    },
    posts,
    addPost: (post) => setPosts((current) => [post, ...current]),
    updatePost: (post) => setPosts((current) => current.map((item) => item.id === post.id ? post : item)),
    removePost: (id) => setPosts((current) => current.filter((item) => item.id !== id)),
    addCritique: (artworkId, critique) => setPosts((current) => current.map((item) => item.id === artworkId ? { ...item, critiques: [...item.critiques, critique] } : item)),
    removeCritique: (artworkId, critiqueId) => setPosts((current) => current.map((item) => item.id === artworkId ? { ...item, critiques: item.critiques.filter((note) => note.id !== critiqueId) } : item)),
    toggleFeatured: (id) => setPosts((current) => current.map((item) => {
      if (item.id !== id) return item;
      const featured = !item.featured;
      return { ...item, featured, status: featured ? "Featured" : "Published" };
    })),
    setArtworkStatus: (id, status) => setPosts((current) => current.map((item) => item.id === id
      ? { ...item, status, featured: status === "Featured" }
      : item)),
    setFacebookLink: (id, facebookLink) => setPosts((current) => current.map((item) => item.id === id ? { ...item, facebookLink } : item)),
  }), [role, posts]);

  return <PrototypeContext.Provider value={value}>{children}</PrototypeContext.Provider>;
}

export function usePrototype() {
  const context = useContext(PrototypeContext);
  if (!context) throw new Error("usePrototype must be used inside PrototypeProvider");
  return context;
}
