import Link from "next/link";

const navLinks = [
  { href: "/temples", label: "Temples" },
  { href: "/ancestral", label: "Find Kula Deivam" },
  { href: "/family", label: "Family" },
  { href: "/profile", label: "Profile" },
];

const legalLinks = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
];

function LotusIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      className="text-orange-400 fill-current"
      aria-hidden="true"
    >
      <ellipse cx="7" cy="7" rx="2.5" ry="4.5" />
      <ellipse cx="7" cy="7" rx="2.5" ry="4.5" transform="rotate(45 7 7)" />
      <ellipse cx="7" cy="7" rx="2.5" ry="4.5" transform="rotate(90 7 7)" />
      <ellipse cx="7" cy="7" rx="2.5" ry="4.5" transform="rotate(135 7 7)" />
      <circle cx="7" cy="7" r="1.8" fill="white" />
    </svg>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-stone-100 bg-white">
      {/* Main footer content */}
      <div className="mx-auto max-w-5xl px-4 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2">
              <svg
                width="18"
                height="22"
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
              <span className="font-heading text-lg font-bold text-stone-900">
                Templo
              </span>
            </div>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-stone-500">
              Reconnecting South Indian families with their ancestral temples
              (Kula Deivam). Built with reverence for Tamil heritage.
            </p>
            <p className="mt-3 text-xs text-stone-400 italic">
              தெய்வம் தன்னை மறந்தாலும் உன்னை மறக்காது
            </p>
            <p className="mt-0.5 text-xs text-stone-400">
              &ldquo;The deity may forget, but it never truly abandons you.&rdquo;
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-stone-400">
              Explore
            </p>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-stone-500 hover:text-orange-600 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-stone-400">
              About
            </p>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href="/register"
                  className="text-sm text-stone-500 hover:text-orange-600 transition-colors"
                >
                  Get started free
                </Link>
              </li>
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-stone-500 hover:text-orange-600 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-stone-100">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-3 px-4 py-5 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="flex items-center gap-2 text-xs text-stone-400">
            <span>&copy; {year} Templo</span>
            <LotusIcon />
            <span>Made with reverence for South Indian culture</span>
          </p>
          <p className="text-xs text-stone-400">
            Tamil Nadu, India &nbsp;·&nbsp; Serving families worldwide
          </p>
        </div>
      </div>
    </footer>
  );
}
