"use client"

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import ThemeToggle from "@/components/theme-toggle";
import { cn } from "@/lib/utils";
import logo from "@/assets/images/logo.png";

const nav = [
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "featured", label: "Featured" },
  { id: "contact", label: "Contact" },
];

// Later project sections on the home page also count as "Projects"
const partOf: Record<string, string> = { sambung: "projects", uldpulse: "projects", "more-projects": "projects" };

export default function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  // Highlight the nav item for the section currently in view
  useEffect(() => {
    if (!isHome) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => entry.isIntersecting && setActive(partOf[entry.target.id] ?? entry.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    // "top" is the hero: in view, no nav item is current
    ["top", ...nav.map(({ id }) => id), ...Object.keys(partOf)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [isHome]);

  // The phone menu covers the page: lock its scroll and close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="nav fixed inset-x-0 top-0 z-40 h-16 border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-black">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:shadow dark:focus:bg-black">
        Skip to content
      </a>
      <div className="wrap flex h-full items-center justify-between">
        <Link href="/" className="flex h-11 items-center gap-2 font-semibold tracking-tight" aria-label="Home">
          <Image src={logo} alt="" width={36} height={36} priority className="h-9 w-9" />
          <span className="hidden sm:inline">Radithya Mirza</span>
        </Link>

        <nav className="flex items-center gap-1" aria-label="Main">
          <ul className="hidden items-center gap-1 md:flex">
            {nav.map((item) => (
              <li key={item.id}>
                <Link
                  href={`/#${item.id}`}
                  aria-current={active === item.id ? "true" : undefined}
                  className={cn(
                    "relative inline-flex h-11 items-center px-3 text-sm transition-colors after:absolute after:inset-x-3 after:bottom-2 after:h-0.5 after:origin-left after:bg-current after:transition-transform after:duration-200",
                    active === item.id
                      ? "text-zinc-950 after:scale-x-100 dark:text-white"
                      : "text-zinc-600 after:scale-x-0 hover:text-zinc-950 hover:after:scale-x-100 dark:text-zinc-400 dark:hover:text-white"
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-zinc-700 hover:bg-zinc-100 md:hidden dark:text-zinc-300 dark:hover:bg-zinc-900"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          <ThemeToggle />
        </nav>
      </div>

      {open && (
        <div id="site-menu" className="fixed inset-x-0 bottom-0 top-16 z-40 bg-white md:hidden dark:bg-black">
          <ul className="wrap flex flex-col gap-1 py-6">
            {nav.map((item) => (
              <li key={item.id}>
                <Link href={`/#${item.id}`} onClick={() => setOpen(false)}
                  className="flex h-14 items-center border-b border-zinc-200 text-2xl font-semibold tracking-tight dark:border-zinc-800">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
