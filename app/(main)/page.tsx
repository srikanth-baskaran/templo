import Link from "next/link";

export default function HomePage() {
  return (
    <div className="px-4 py-12 sm:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
          Reconnect with your{" "}
          <span className="text-orange-600">Kula Deivam</span>
        </h1>
        <p className="mt-4 text-base text-zinc-600 sm:text-lg">
          Discover your ancestral temple, preserve your family&apos;s spiritual
          lineage, and stay connected to your roots.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/temples"
            className="inline-flex h-11 items-center justify-center rounded-full bg-orange-600 px-6 text-sm font-medium text-white hover:bg-orange-700"
          >
            Explore Temples
          </Link>
          <Link
            href="/ancestral"
            className="inline-flex h-11 items-center justify-center rounded-full border border-zinc-300 px-6 text-sm font-medium hover:bg-zinc-50"
          >
            Find Your Kula Deivam
          </Link>
        </div>
      </div>
    </div>
  );
}
