import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Family",
  description:
    "Create your family group, link your ancestral temple, and preserve your Kula Deivam for generations.",
};

function FamilyTreeIllustration() {
  return (
    <svg
      viewBox="0 0 160 120"
      fill="none"
      className="w-32 h-24 text-stone-200"
      aria-hidden="true"
    >
      {/* Tree trunk */}
      <rect x="76" y="70" width="8" height="40" rx="4" fill="currentColor" />
      {/* Main branches */}
      <path
        d="M80 70 Q40 60 20 40"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M80 70 Q120 60 140 40"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M80 55 Q80 30 80 15"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Sub-branches */}
      <path
        d="M40 55 Q25 45 15 30"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        opacity="0.6"
      />
      <path
        d="M40 55 Q50 45 55 30"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        opacity="0.6"
      />
      <path
        d="M120 55 Q110 45 105 30"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        opacity="0.6"
      />
      <path
        d="M120 55 Q135 45 145 30"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        opacity="0.6"
      />
      {/* Leaf circles at branch ends */}
      {[
        [15, 27], [55, 27], [80, 12], [105, 27], [145, 27],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="6" fill="currentColor" opacity="0.5" />
      ))}
    </svg>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex gap-4 rounded-2xl border border-stone-100 bg-white px-5 py-5">
      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
        {icon}
      </div>
      <div>
        <p className="text-sm font-semibold text-stone-900">{title}</p>
        <p className="mt-1 text-xs leading-relaxed text-stone-500">
          {description}
        </p>
      </div>
    </div>
  );
}

export default function FamilyPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="border-b border-stone-100 bg-gradient-to-b from-amber-50/60 to-white px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-orange-500">
            குடும்பம் &nbsp;·&nbsp; Family
          </p>
          <h1 className="mt-3 font-heading text-3xl font-bold text-stone-900 sm:text-4xl">
            Your Family Temple Journey
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-stone-600">
            Create your family group, link your Kula Deivam, and invite family
            members to build a shared spiritual record.
          </p>
        </div>
      </div>

      {/* Auth-gated empty state */}
      <div className="mx-auto max-w-2xl px-4 py-16">
        <div className="flex flex-col items-center text-center">
          <FamilyTreeIllustration />

          <h2 className="mt-6 font-heading text-xl font-semibold text-stone-700">
            Your family temple journey starts here
          </h2>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-stone-500">
            Sign in to create your family group, link your ancestral temple,
            and invite family members near and far.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/login"
              className="inline-flex h-11 items-center justify-center rounded-full bg-orange-600 px-7 text-sm font-semibold text-white hover:bg-orange-700 active:scale-[0.98] transition-all"
            >
              Sign in to continue
            </Link>
            <Link
              href="/register"
              className="inline-flex h-11 items-center justify-center rounded-full border border-stone-200 px-7 text-sm font-medium text-stone-700 hover:bg-stone-50 active:scale-[0.98] transition-all"
            >
              Create free account
            </Link>
          </div>
        </div>

        {/* What you can do section */}
        <div className="mt-16">
          <p className="mb-5 text-center text-xs font-semibold uppercase tracking-widest text-stone-400">
            What you can do
          </p>
          <div className="space-y-3">
            <FeatureCard
              icon={
                <svg
                  className="h-5 w-5"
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
              }
              title="Create a family group"
              description="Set up your family profile with your family name, native village, and district."
            />
            <FeatureCard
              icon={
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
              }
              title="Link your Kula Deivam"
              description="Tag your ancestral temple and mark it as your family's Kula Deivam for future generations."
            />
            <FeatureCard
              icon={
                <svg
                  className="h-5 w-5"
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
              title="Invite family members"
              description="Share your family profile with relatives so everyone can stay connected to your ancestral roots."
            />
          </div>
        </div>

        {/* Phase note */}
        <div className="mt-10 rounded-2xl border border-amber-100 bg-amber-50 px-5 py-4 text-center">
          <p className="text-xs text-amber-700 leading-relaxed">
            <strong>Phase 1:</strong> Family creation and temple linking coming
            soon. In the meantime,{" "}
            <Link
              href="/temples"
              className="underline underline-offset-2 hover:text-amber-800 transition-colors"
            >
              explore our temple directory
            </Link>{" "}
            to find your Kula Deivam.
          </p>
        </div>
      </div>
    </div>
  );
}
