"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";

const navigation = [
  { href: "#top", label: "Beranda" },
  { href: "#career-paths", label: "Career Path" },
  { href: "#e-learning", label: "E-Learning" },
  { href: "#about", label: "Tentang Kami" },
];

export default function LandingHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--bk-border)] bg-white">
      <div className="bk-container flex min-h-16 flex-wrap items-center justify-between gap-3 py-3">
        <Link href="/" aria-label="BakatKita, halaman utama" className="inline-flex items-center gap-2.5" onClick={closeMenu}>
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-base font-bold text-white">B</span>
          <span className="text-lg font-bold tracking-tight text-ink">BakatKita</span>
        </Link>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--bk-border)] text-ink transition hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand lg:hidden"
          aria-label={menuOpen ? "Tutup navigasi" : "Buka navigasi"}
          aria-expanded={menuOpen}
          aria-controls="landing-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
        </button>

        <nav
          id="landing-navigation"
          aria-label="Navigasi utama"
          className={`${menuOpen ? "flex" : "hidden"} order-3 w-full flex-col gap-1 border-t border-[var(--bk-border)] pt-3 text-sm font-semibold text-body lg:order-none lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-6 lg:border-0 lg:pt-0`}
        >
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              className="rounded-lg px-3 py-2 transition-colors hover:bg-[var(--bk-primary-light)] hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand lg:px-0 lg:py-1 lg:hover:bg-transparent"
            >
              {item.label}
            </a>
          ))}
          <Link href="/register" onClick={closeMenu} className="rounded-lg px-3 py-2 text-body transition-colors hover:bg-[var(--bk-primary-light)] hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand lg:hidden">
            Status pendaftaran
          </Link>
        </nav>

        <div className="ml-auto hidden items-center gap-2 lg:flex">
          <Link href="/register" className="rounded-lg px-3 py-2 text-sm font-semibold text-muted transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand" title="Halaman pendaftaran menjelaskan status pendaftaran saat ini">
            Info pendaftaran
          </Link>
          <Link href="/login" className="bk-button-primary min-h-10 px-4 py-2 text-sm">
            Masuk <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
        <div className="ml-auto flex items-center lg:hidden">
          <Link href="/login" className="bk-button-primary min-h-10 px-3 py-2 text-sm">
            Masuk
          </Link>
        </div>
      </div>
    </header>
  );
}
