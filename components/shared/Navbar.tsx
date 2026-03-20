"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur-sm">
      <nav className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        <Link href="/" className="text-lg font-bold text-orange-600">
          Templo
        </Link>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="sm:hidden p-2"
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
        <div className="hidden sm:flex items-center gap-6 text-sm">
          <Link href="/temples" className="hover:text-orange-600">
            Temples
          </Link>
          <Link href="/ancestral" className="hover:text-orange-600">
            Find Kula Deivam
          </Link>
          <Link href="/family" className="hover:text-orange-600">
            Family
          </Link>
          <Link href="/profile" className="hover:text-orange-600">
            Profile
          </Link>
        </div>
      </nav>

      {/* Mobile nav */}
      {menuOpen && (
        <div className="sm:hidden border-t px-4 py-3 space-y-3 bg-white">
          <Link
            href="/temples"
            className="block text-sm hover:text-orange-600"
            onClick={() => setMenuOpen(false)}
          >
            Temples
          </Link>
          <Link
            href="/ancestral"
            className="block text-sm hover:text-orange-600"
            onClick={() => setMenuOpen(false)}
          >
            Find Kula Deivam
          </Link>
          <Link
            href="/family"
            className="block text-sm hover:text-orange-600"
            onClick={() => setMenuOpen(false)}
          >
            Family
          </Link>
          <Link
            href="/profile"
            className="block text-sm hover:text-orange-600"
            onClick={() => setMenuOpen(false)}
          >
            Profile
          </Link>
        </div>
      )}
    </header>
  );
}
