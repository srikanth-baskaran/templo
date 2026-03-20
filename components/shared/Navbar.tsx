"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-stone-100 bg-white/90 backdrop-blur-md">
      <nav className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          {/* Simple flame/lamp icon */}
          <svg
            width="18"
            height="22"
            viewBox="0 0 18 22"
            className="text-orange-600 fill-current"
          >
            <path d="M9 0C9 0 3 5.5 3 11a6 6 0 0012 0C15 5.5 9 0 9 0zm0 18a4 4 0 01-4-4c0-2.5 2-5.5 4-8 2 2.5 4 5.5 4 8a4 4 0 01-4 4z" />
          </svg>
          <span className="font-heading text-lg font-bold text-stone-900">
            Templo
          </span>
        </Link>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-md p-2 text-stone-500 hover:text-stone-900 sm:hidden"
          aria-label="Toggle menu"
        >
          <svg
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>

        {/* Desktop nav */}
        <div className="hidden items-center gap-6 text-sm sm:flex">
          <Link
            href="/temples"
            className="text-stone-600 transition-colors hover:text-orange-600"
          >
            Temples
          </Link>
          <Link
            href="/ancestral"
            className="text-stone-600 transition-colors hover:text-orange-600"
          >
            Find Kula Deivam
          </Link>
          <Link
            href="/family"
            className="text-stone-600 transition-colors hover:text-orange-600"
          >
            Family
          </Link>
          <Link
            href="/profile"
            className="text-stone-600 transition-colors hover:text-orange-600"
          >
            Profile
          </Link>
          <Link
            href="/login"
            className="ml-2 inline-flex h-9 items-center rounded-full border border-stone-200 px-4 text-sm font-medium text-stone-700 transition-colors hover:border-orange-300 hover:text-orange-600"
          >
            Sign in
          </Link>
        </div>
      </nav>

      {/* Mobile nav */}
      {menuOpen && (
        <div className="border-t border-stone-100 bg-white px-4 py-4 sm:hidden">
          <div className="space-y-1">
            {[
              { href: "/temples", label: "Temples" },
              { href: "/ancestral", label: "Find Kula Deivam" },
              { href: "/family", label: "Family" },
              { href: "/profile", label: "Profile" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-lg px-3 py-2.5 text-sm text-stone-700 hover:bg-orange-50 hover:text-orange-700"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2">
              <Link
                href="/login"
                className="block rounded-full border border-stone-200 px-4 py-2.5 text-center text-sm font-medium text-stone-700"
                onClick={() => setMenuOpen(false)}
              >
                Sign in
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
