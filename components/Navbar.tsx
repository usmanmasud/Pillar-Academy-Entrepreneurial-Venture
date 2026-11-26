"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, GraduationCap, LogIn, Menu, Rocket, X } from "lucide-react";
import { PillarLogo } from "@/components/ui/PillarLogo";
import { useModals } from "@/components/ModalProvider";
import { navLinks } from "@/lib/site";

export function Navbar() {
  const { openModal } = useModals();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [applyOpen, setApplyOpen] = useState(false);
  const applyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!applyOpen) return;
    const onClick = (e: MouseEvent) => {
      if (!applyRef.current?.contains(e.target as Node)) setApplyOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setApplyOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [applyOpen]);

  const apply = (kind: "academy" | "venture") => {
    setApplyOpen(false);
    setMobileOpen(false);
    openModal(kind);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all ${
        scrolled || mobileOpen ? "border-b border-sand-200 bg-cream/90 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 py-3 lg:px-8" aria-label="Main">
        <Link href="/" aria-label="Pillar Academy & Entrepreneurial Venture — home">
          <PillarLogo />
        </Link>

        <ul className="hidden items-center xl:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="whitespace-nowrap rounded-full px-2.5 py-2 text-[13px] font-medium text-forest-800 transition hover:bg-sand">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <Link
            href="/portal"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-medium text-forest-800 transition hover:bg-sand"
          >
            <LogIn className="h-4 w-4" /> Member Portal
          </Link>
          <a
            href="/#simulator"
            className="whitespace-nowrap rounded-full border border-forest-900/15 px-4 py-2 text-[13px] font-semibold text-forest-900 transition hover:border-forest-900/40"
          >
            Explore Pillar OS
          </a>
          <div className="relative" ref={applyRef}>
            <button
              onClick={() => setApplyOpen((v) => !v)}
              aria-expanded={applyOpen}
              aria-haspopup="menu"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-amber-600 px-4 py-2 text-[13px] font-semibold text-white shadow-sm transition hover:bg-amber-700"
            >
              Apply Now <ChevronDown className={`h-4 w-4 transition ${applyOpen ? "rotate-180" : ""}`} />
            </button>
            {applyOpen && (
              <div role="menu" className="absolute right-0 mt-2 w-72 animate-fade-up rounded-2xl border border-sand-200 bg-white p-2 shadow-lift">
                <MenuItem icon={<GraduationCap className="h-4 w-4" />} title="Enroll a Student" sub="Book an Academy discovery call" onClick={() => apply("academy")} />
                <MenuItem icon={<Rocket className="h-4 w-4" />} title="Join Venture Hub" sub="Incubation, co-working & mentorship" onClick={() => apply("venture")} />
              </div>
            )}
          </div>
        </div>

        <button
          className="rounded-full p-2 text-forest-900 lg:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="border-t border-sand-200 px-5 pb-6 pt-3 lg:hidden">
          <ul className="space-y-1">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setMobileOpen(false)} className="block rounded-xl px-3 py-2.5 font-medium text-forest-800 hover:bg-sand">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <Link href="/portal" className="flex items-center gap-2 rounded-xl px-3 py-2.5 font-medium text-forest-800 hover:bg-sand">
                <LogIn className="h-4 w-4" /> Member Portal (Login)
              </Link>
            </li>
          </ul>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <button onClick={() => apply("academy")} className="rounded-full bg-forest-900 px-4 py-3 text-sm font-semibold text-cream">
              Enroll a Student
            </button>
            <button onClick={() => apply("venture")} className="rounded-full bg-amber-600 px-4 py-3 text-sm font-semibold text-white">
              Join Venture Hub
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

function MenuItem({ icon, title, sub, onClick }: { icon: React.ReactNode; title: string; sub: string; onClick: () => void }) {
  return (
    <button role="menuitem" onClick={onClick} className="flex w-full items-start gap-3 rounded-xl p-3 text-left transition hover:bg-sage-50">
      <span className="mt-0.5 rounded-lg bg-sage-100 p-2 text-forest-800">{icon}</span>
      <span>
        <span className="block text-sm font-semibold text-forest-900">{title}</span>
        <span className="block text-xs text-forest-700/70">{sub}</span>
      </span>
    </button>
  );
}
