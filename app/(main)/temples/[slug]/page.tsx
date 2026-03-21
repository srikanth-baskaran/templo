import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const temple = await prisma.temple.findUnique({ where: { slug } });

  if (!temple) return { title: "Temple Not Found" };

  return {
    title: temple.name,
    description: `${temple.name} — dedicated to ${temple.deity}. ${temple.address}, ${temple.district}, Tamil Nadu.`,
    openGraph: {
      title: `${temple.name} | Templo`,
      description: temple.description,
    },
  };
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-orange-500">
        {icon}
      </div>
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-stone-400">
          {label}
        </p>
        <p className="mt-0.5 text-sm text-stone-700">{value}</p>
      </div>
    </div>
  );
}

export default async function TempleProfilePage({ params }: Props) {
  const { slug } = await params;
  const temple = await prisma.temple.findUnique({
    where: { slug },
    include: { festivals: { orderBy: { startDate: "asc" } } },
  });

  if (!temple) notFound();

  return (
    <div className="min-h-screen">
      {/* ── Hero header ── */}
      <div className="relative overflow-hidden bg-gradient-to-b from-amber-50 via-orange-50 to-white px-4 pb-12 pt-12 sm:pb-16 sm:pt-16">
        {/* Background temple silhouette */}
        <div className="absolute right-0 top-0 hidden h-full items-end pr-8 sm:flex opacity-[0.06] text-orange-600">
          <svg viewBox="0 0 200 200" className="w-48 h-48" fill="currentColor" aria-hidden="true">
            <rect x="60" y="170" width="80" height="20" rx="1" />
            <rect x="70" y="148" width="60" height="24" rx="1" />
            <rect x="78" y="128" width="44" height="22" rx="1" />
            <rect x="84" y="110" width="32" height="20" rx="1" />
            <rect x="89" y="94" width="22" height="18" rx="1" />
            <rect x="93" y="80" width="14" height="16" rx="1" />
            <path d="M97 80 L100 60 L103 80Z" />
            <circle cx="100" cy="58" r="4" />
            <rect x="86" y="155" width="28" height="15" rx="2" />
            <path d="M86 155 Q100 146 114 155" />
          </svg>
        </div>

        <div className="relative mx-auto max-w-3xl">
          {/* Breadcrumb */}
          <nav className="mb-6 flex items-center gap-2 text-xs text-stone-400">
            <Link href="/" className="hover:text-orange-600 transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link
              href="/temples"
              className="hover:text-orange-600 transition-colors"
            >
              Temples
            </Link>
            <span>/</span>
            <span className="text-stone-600 line-clamp-1">{temple.name}</span>
          </nav>

          <div className="flex flex-wrap items-start gap-3">
            <div className="flex-1">
              {/* Deity tag */}
              <span className="inline-flex items-center rounded-full bg-amber-50 border border-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
                {temple.deity}
              </span>

              <h1 className="mt-3 font-heading text-2xl font-bold leading-tight text-stone-900 sm:text-3xl lg:text-4xl">
                {temple.name}
              </h1>

              <div className="mt-3 flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-1.5 text-xs text-stone-500">
                  <svg
                    className="h-3.5 w-3.5 text-stone-400"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  {temple.address}, {temple.district}, {temple.state}
                  {temple.pincode && ` — ${temple.pincode}`}
                </div>

                {temple.isVerified && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-green-50 border border-green-100 px-2.5 py-1 text-xs font-semibold text-green-700">
                    <svg
                      className="h-3 w-3"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Verified Temple
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main content ── */}
      <div className="mx-auto max-w-3xl px-4 py-10 space-y-10">
        {/* About */}
        <section>
          <h2 className="font-heading text-xl font-semibold text-stone-900">
            About this Temple
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-stone-600">
            {temple.description}
          </p>
        </section>

        {/* History */}
        {temple.history && (
          <section className="rounded-2xl bg-amber-50 border border-amber-100 px-6 py-6">
            <div className="flex items-center gap-2 mb-3">
              <svg
                className="h-4 w-4 text-amber-600"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <h2 className="font-heading text-base font-semibold text-stone-900">
                History
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-stone-600">
              {temple.history}
            </p>
          </section>
        )}

        {/* Info grid */}
        <section>
          <h2 className="mb-5 font-heading text-xl font-semibold text-stone-900">
            Visitor Information
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 rounded-2xl border border-stone-100 bg-white p-5 sm:p-6">
            {temple.poojaTimings && (
              <InfoRow
                icon={
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path
                      strokeLinecap="round"
                      d="M12 6v6l4 2"
                    />
                  </svg>
                }
                label="Pooja Timings"
                value={temple.poojaTimings}
              />
            )}
            <InfoRow
              icon={
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              }
              label="District"
              value={`${temple.district}, ${temple.state}`}
            />
            {temple.contactPhone && (
              <InfoRow
                icon={
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                }
                label="Phone"
                value={temple.contactPhone}
              />
            )}
            {temple.contactEmail && (
              <InfoRow
                icon={
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                }
                label="Email"
                value={temple.contactEmail}
              />
            )}
            {temple.latitude && temple.longitude && (
              <InfoRow
                icon={
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                  >
                    <circle cx="12" cy="12" r="3" />
                    <path
                      strokeLinecap="round"
                      d="M12 2v2M12 20v2M2 12h2M20 12h2"
                    />
                  </svg>
                }
                label="Coordinates"
                value={`${temple.latitude.toFixed(4)}°N, ${temple.longitude.toFixed(4)}°E`}
              />
            )}
          </div>
        </section>

        {/* Festivals */}
        {temple.festivals.length > 0 && (
          <section>
            <h2 className="mb-5 font-heading text-xl font-semibold text-stone-900">
              Festivals &amp; Celebrations
            </h2>
            <div className="space-y-3">
              {temple.festivals.map((festival, i) => (
                <div
                  key={festival.id}
                  className="flex gap-4 rounded-2xl border border-stone-100 bg-white px-5 py-4"
                >
                  <div className="flex flex-col items-center pt-1">
                    <div className="h-3 w-3 rounded-full bg-orange-300" />
                    {i < temple.festivals.length - 1 && (
                      <div className="mt-1 w-0.5 flex-1 bg-stone-100" />
                    )}
                  </div>
                  <div className="pb-2">
                    <p className="font-semibold text-stone-900">
                      {festival.name}
                    </p>
                    {festival.description && (
                      <p className="mt-1 text-sm leading-relaxed text-stone-500">
                        {festival.description}
                      </p>
                    )}
                    {festival.isRecurring && (
                      <span className="mt-2 inline-flex items-center gap-1 text-xs text-amber-600">
                        <svg
                          className="h-3 w-3"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                          />
                        </svg>
                        Annual festival
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Map placeholder */}
        <section>
          <h2 className="mb-4 font-heading text-xl font-semibold text-stone-900">
            Location
          </h2>
          <div className="flex items-center justify-center rounded-2xl border border-stone-100 bg-stone-50 h-44">
            <div className="text-center">
              <svg
                className="mx-auto h-8 w-8 text-stone-300"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6-10l6-3m0 13l5.447 2.724A1 1 0 0021 18.382V7.618a1 1 0 00-1.447-.894L15 9m0 4l-6-3"
                />
              </svg>
              <p className="mt-2 text-xs text-stone-400">
                Map integration coming soon
              </p>
              {temple.latitude && temple.longitude && (
                <p className="mt-1 text-xs text-stone-400">
                  {temple.latitude.toFixed(4)}°N,{" "}
                  {temple.longitude.toFixed(4)}°E
                </p>
              )}
            </div>
          </div>
        </section>

        {/* CTA — Add to Family */}
        <section className="rounded-3xl bg-gradient-to-br from-orange-50 to-amber-50 border border-orange-100 px-6 py-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 mb-4">
            <svg
              className="h-6 w-6 text-orange-600"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 20h5v-2a4 4 0 00-5.916-3.528M9 20H4v-2a4 4 0 015.916-3.528M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM5 10a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
          </div>
          <h3 className="font-heading text-lg font-semibold text-stone-900">
            Is this your Kula Deivam?
          </h3>
          <p className="mx-auto mt-2 max-w-xs text-sm text-stone-500 leading-relaxed">
            Link this temple to your family profile and preserve your ancestral
            connection for future generations.
          </p>
          <button
            disabled
            className="mt-5 inline-flex h-11 items-center justify-center rounded-full bg-orange-600 px-7 text-sm font-semibold text-white opacity-60 cursor-not-allowed"
            title="Sign in to link this temple to your family"
          >
            Add to My Family Temple
          </button>
          <p className="mt-2 text-xs text-stone-400">
            Sign in to link this temple to your family
          </p>
        </section>

        {/* Back link */}
        <div className="pt-4 pb-8">
          <Link
            href="/temples"
            className="inline-flex items-center gap-2 text-sm text-stone-500 hover:text-orange-600 transition-colors"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to all temples
          </Link>
        </div>
      </div>
    </div>
  );
}
