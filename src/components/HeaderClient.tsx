"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { NAV } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Icon } from "./ui";

const NAV_LINKS = [...NAV, { href: "/about", label: "About", icon: "info" }, { href: "/contact", label: "Contact", icon: "mail" }];

export default function HeaderClient({ account, isLoggedIn }: { account: string; isLoggedIn: boolean }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    const updateScrollState = () => {
      setIsScrolled(window.scrollY > 24);
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0);
    };
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <header className={cn(
      "fixed inset-x-0 top-0 z-50 pt-safe text-on-primary transition-all duration-500",
      isScrolled ? "bg-primary/95 shadow-[0_8px_28px_rgba(75,0,35,0.2)] backdrop-blur-xl" : "bg-primary shadow-[0_1px_8px_rgba(0,0,0,0.12)]",
    )}>
      <div className={cn("mx-auto flex max-w-6xl items-center justify-between border-b border-white/15 px-4 transition-[height] duration-500", isScrolled ? "h-14" : "h-16")}>
        <Link href="/" className="flex min-w-0 items-center gap-2" aria-label="J4AI home" onClick={() => setMenuOpen(false)}>
          <Image src="/brand/j4ai-emblem.png" alt="J4AI logo" width={32} height={36} className={cn("w-auto rounded-sm transition-all duration-500", isScrolled ? "h-7" : "h-8")} priority />
          <div className="flex min-w-0 flex-col leading-tight">
            <span className="truncate font-headline-sm text-[14px] font-extrabold text-white sm:text-[16px]">Jesus For All Initiative</span>
            <span className="font-label-sm text-[8px] font-bold leading-tight text-primary-fixed sm:text-[9px]">An initiative of Fruitful Vine Foundation</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {NAV_LINKS.map((link) => {
            const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return <Link key={link.href} href={link.href} aria-current={active ? "page" : undefined}
              className={cn("relative rounded-full px-3 py-2 font-label-md text-[14px] font-extrabold tracking-wide text-white transition hover:bg-white/15", active && "bg-white/15")}>{link.label}
              {active && <span className="absolute inset-x-3 -bottom-[1px] h-0.5 rounded-full bg-secondary-fixed" />}
            </Link>;
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-controls="mobile-menu"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25 md:hidden" aria-label={menuOpen ? "Close menu" : "Open menu"}>
            <Icon name={menuOpen ? "close" : "menu"} className="text-[22px]" />
          </button>
          <Link href="/donate" className="btn-secondary !min-h-[40px] !px-3.5 !py-1.5"><Icon name="favorite" fill className="text-[18px]" /><span className="hidden sm:inline">Donate</span></Link>
          <Link href={account} aria-label={isLoggedIn ? "Account" : "Log in"} className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-primary transition hover:bg-primary-fixed">
            <Icon name="person" className="text-[18px]" />
          </Link>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-white/10">
        <div className="h-full origin-left bg-secondary-fixed transition-[width] duration-150" style={{ width: `${progress}%` }} />
      </div>

      <div id="mobile-menu" className={cn("overflow-hidden border-b border-white/15 bg-on-primary-fixed/95 px-4 transition-[max-height,opacity] duration-300 md:hidden", menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0")}>
        <nav className="mx-auto grid max-w-6xl gap-1 py-3" aria-label="Mobile menu">
          {NAV_LINKS.map((link) => {
            const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)} aria-current={active ? "page" : undefined}
              className={cn("flex items-center gap-3 rounded-2xl px-4 py-3 font-label-md text-label-md text-white/85 transition hover:bg-white/10", active && "bg-white/15 text-white")}>
              <Icon name={link.icon} fill={active} className="text-[20px]" />{link.label}
            </Link>;
          })}
        </nav>
      </div>
    </header>
  );
}
