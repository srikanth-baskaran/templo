"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { href: "/temples", label: "Temples" },
  { href: "/ancestral", label: "Find Kula Deivam" },
  { href: "/family", label: "Family" },
];

function DiyaLogo() {
  return (
    <svg
      width="20"
      height="24"
      viewBox="0 0 20 24"
      className="fill-current text-orange-600 shrink-0"
      aria-hidden="true"
    >
      <path
        d="M10 0C10 0 4 6 4 12a6 6 0 0012 0C16 6 10 0 10 0z"
        opacity="0.2"
      />
      <path d="M10 2C10 2 5.5 7 5.5 12a4.5 4.5 0 009 0C14.5 7 10 2 10 2z" />
      <path
        d="M8.5 11 Q10 7.5 11.5 11 Q10 14.5 8.5 11Z"
        fill="white"
        opacity="0.75"
      />
    </svg>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href || (pathname?.startsWith(href + "/") ?? false);

  return (
    <header className="sticky top-0 z-50 border-b border-stone-100 bg-white/90 backdrop-blur-md">
      <nav className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 transition-opacity hover:opacity-80"
        >
          <DiyaLogo />
          <span className="font-heading text-lg font-bold text-stone-900">
            Templo
          </span>
        </Link>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2 text-stone-500 transition-colors hover:bg-stone-50 hover:text-stone-900 sm:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          <svg
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>

        {/* Desktop nav */}
        <div className="hidden items-center gap-1 sm:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive(link.href)
                  ? "text-orange-600"
                  : "text-stone-600 hover:bg-stone-50 hover:text-stone-900"
              }`}
            >
              {link.label}
              {isActive(link.href) && (
                <span className="absolute bottom-0.5 left-3 right-3 h-0.5 rounded-full bg-orange-500" />
              )}
            </Link>
          ))}

          <div className="ml-3 flex items-center gap-2">
            <Link
              href="/login"
              className={`text-sm font-medium transition-colors ${
                pathname === "/login"
                  ? "text-orange-600"
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              Sign in
            </Link>
            <Link
              href="/register"
              className="inline-flex h-9 items-center rounded-full bg-orange-600 px-4 text-sm font-semibold text-white hover:bg-orange-700 active:scale-[0.98] transition-all"
            >
              Get started
            </Link>
          </div>
        </div>
      </nav>

      {/* Mobile nav — slide down */}
      {menuOpen && (
        <div className="border-t border-stone-100 bg-white px-4 pb-5 pt-3 sm:hidden">
          <div className="space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center rounded-xl px-3 py-3 text-sm font-medium transition-colors ${
                  isActive(link.href)
                    ? "bg-orange-50 text-orange-700"
                    : "text-stone-700 hover:bg-stone-50 hover:text-stone-900"
                }`}
                onClick={() => setMenuOpen(false)}
              >
                {isActive(link.href) && (
                  <span className="mr-2.5 h-1.5 w-1.5 rounded-full bg-orange-500 shrink-0" />
                )}
                {link.label}
              </Link>
            ))}
          </div>

          <div className="mt-4 flex flex-col gap-2 border-t border-stone-100 pt-4">
            <Link
              href="/login"
              className="flex h-11 items-center justify-center rounded-xl border border-stone-200 text-sm font-medium text-stone-700 hover:bg-stone-50 transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              Sign in
            </Link>
            <Link
              href="/register"
              className="flex h-11 items-center justify-center rounded-xl bg-orange-600 text-sm font-semibold text-white hover:bg-orange-700 transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              Get started — it&apos;s free
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
