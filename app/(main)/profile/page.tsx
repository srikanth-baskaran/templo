import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Profile",
  description: "Manage your Templo profile and spiritual journey.",
};

function StatCard({
  value,
  label,
  icon,
}: {
  value: string | number;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center gap-1 rounded-2xl border border-stone-100 bg-white px-4 py-5 text-center">
      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-50 text-orange-400">
        {icon}
      </div>
      <p className="font-heading text-xl font-bold text-stone-900">{value}</p>
      <p className="text-xs text-stone-400">{label}</p>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <div className="min-h-screen">
      {/* Page header */}
      <div className="border-b border-stone-100 bg-gradient-to-b from-stone-50 to-white px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-orange-500">
            உங்கள் சுயவிவரம் &nbsp;·&nbsp; Your Profile
          </p>
          <h1 className="mt-3 font-heading text-3xl font-bold text-stone-900 sm:text-4xl">
            Profile
          </h1>
          <p className="mt-2 text-sm text-stone-500">
            Your spiritual journey, native connections, and family heritage.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-2xl px-4 py-10">
        {/* Auth-gated — sign in prompt */}
        <div className="mb-10 rounded-3xl border border-stone-100 bg-stone-50 px-6 py-10 text-center">
          {/* Avatar placeholder */}
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-orange-50 border-2 border-orange-100">
            <svg
              className="h-10 w-10 text-orange-200"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z"
                clipRule="evenodd"
              />
            </svg>
          </div>

          <h2 className="mt-5 font-heading text-xl font-semibold text-stone-700">
            Sign in to view your profile
          </h2>
          <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-stone-500">
            Your profile tracks your spiritual journey, family connections, and
            ancestral temple links.
          </p>

          <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/login"
              className="inline-flex h-11 items-center justify-center rounded-full bg-orange-600 px-7 text-sm font-semibold text-white hover:bg-orange-700 active:scale-[0.98] transition-all"
            >
              Sign in
            </Link>
            <Link
              href="/register"
              className="inline-flex h-11 items-center justify-center rounded-full border border-stone-200 px-7 text-sm font-medium text-stone-600 hover:bg-stone-50 active:scale-[0.98] transition-all"
            >
              Create account
            </Link>
          </div>
        </div>

        {/* Stats preview — greyed out */}
        <div className="mb-8">
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-stone-400">
            Your journey (preview)
          </p>
          <div className="grid grid-cols-2 gap-3 opacity-40 pointer-events-none select-none sm:grid-cols-4">
            <StatCard
              value="—"
              label="Temples visited"
              icon={
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              }
            />
            <StatCard
              value="—"
              label="Family members"
              icon={
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a4 4 0 00-5.916-3.528M9 20H4v-2a4 4 0 015.916-3.528M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM5 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              }
            />
            <StatCard
              value="—"
              label="Kula Deivam linked"
              icon={
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              }
            />
            <StatCard
              value="—"
              label="Districts explored"
              icon={
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
            />
          </div>
        </div>

        {/* Settings stub */}
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-stone-400">
            Account settings
          </p>
          <div className="space-y-2 opacity-40 pointer-events-none select-none">
            {[
              "Edit profile information",
              "Notification preferences",
              "Privacy settings",
              "Connected family groups",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center justify-between rounded-xl border border-stone-100 bg-white px-4 py-3.5"
              >
                <span className="text-sm text-stone-700">{item}</span>
                <svg
                  className="h-4 w-4 text-stone-400"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
