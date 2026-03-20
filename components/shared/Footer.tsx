import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-stone-100 bg-white px-4 py-10">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
          <div className="text-center sm:text-left">
            <p className="font-heading text-base font-bold text-stone-900">
              Templo
            </p>
            <p className="mt-1 text-xs text-stone-400">
              Reconnecting South Indian families with their ancestral temples.
            </p>
          </div>

          <div className="flex items-center gap-5 text-xs text-stone-500">
            <Link href="/temples" className="hover:text-orange-600 transition-colors">
              Temples
            </Link>
            <Link href="/ancestral" className="hover:text-orange-600 transition-colors">
              Find Kula Deivam
            </Link>
            <Link href="/family" className="hover:text-orange-600 transition-colors">
              Family
            </Link>
          </div>
        </div>

        <div className="mt-8 border-t border-stone-100 pt-6 text-center text-xs text-stone-400">
          <p>
            &copy; {new Date().getFullYear()} Templo &nbsp;·&nbsp; Made with
            reverence for South Indian culture
          </p>
        </div>
      </div>
    </footer>
  );
}
