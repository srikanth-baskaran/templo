"use client";

import Link from "next/link";
import { useState } from "react";

function AstrolabeSVG() {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      className="w-full h-full"
      aria-hidden="true"
    >
      {/* Outer ring */}
      <circle
        cx="100"
        cy="100"
        r="92"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.3"
      />
      {/* Middle rings */}
      <circle
        cx="100"
        cy="100"
        r="70"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.25"
      />
      <circle
        cx="100"
        cy="100"
        r="50"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.2"
      />
      <circle
        cx="100"
        cy="100"
        r="30"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.2"
      />
      {/* Cross lines */}
      <line x1="100" y1="8" x2="100" y2="192" stroke="currentColor" strokeWidth="0.75" opacity="0.15" />
      <line x1="8" y1="100" x2="192" y2="100" stroke="currentColor" strokeWidth="0.75" opacity="0.15" />
      {/* Diagonal lines */}
      <line x1="35" y1="35" x2="165" y2="165" stroke="currentColor" strokeWidth="0.75" opacity="0.1" />
      <line x1="165" y1="35" x2="35" y2="165" stroke="currentColor" strokeWidth="0.75" opacity="0.1" />
      {/* Tick marks on outer ring */}
      {Array.from({ length: 24 }).map((_, i) => {
        const angle = (i * 360) / 24;
        const r = angle * (Math.PI / 180);
        const x1 = 100 + 88 * Math.cos(r);
        const y1 = 100 + 88 * Math.sin(r);
        const x2 = 100 + 92 * Math.cos(r);
        const y2 = 100 + 92 * Math.sin(r);
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="currentColor"
            strokeWidth={i % 6 === 0 ? "1.5" : "0.75"}
            opacity="0.4"
          />
        );
      })}
      {/* Center lotus */}
      <circle cx="100" cy="100" r="10" fill="currentColor" opacity="0.2" />
      <circle cx="100" cy="100" r="5" fill="currentColor" opacity="0.4" />
      {/* 8 petal lotus at center */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i * 360) / 8;
        const r = angle * (Math.PI / 180);
        const cx = 100 + 16 * Math.cos(r);
        const cy = 100 + 16 * Math.sin(r);
        return (
          <ellipse
            key={i}
            cx={cx}
            cy={cy}
            rx="4"
            ry="8"
            fill="currentColor"
            opacity="0.15"
            transform={`rotate(${angle} ${cx} ${cy})`}
          />
        );
      })}
      {/* Pointer arm */}
      <line
        x1="100"
        y1="100"
        x2="100"
        y2="35"
        stroke="currentColor"
        strokeWidth="1.5"
        opacity="0.35"
        strokeLinecap="round"
      />
      <circle cx="100" cy="35" r="3" fill="currentColor" opacity="0.4" />
    </svg>
  );
}

function FeaturePreviewCard({
  icon,
  title,
  description,
  badge,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  badge?: string;
}) {
  return (
    <div className="relative rounded-2xl border border-stone-100 bg-white px-5 py-5">
      {badge && (
        <span className="absolute right-4 top-4 rounded-full bg-amber-50 border border-amber-100 px-2.5 py-1 text-[10px] font-semibold text-amber-700">
          {badge}
        </span>
      )}
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
        {icon}
      </div>
      <h3 className="text-sm font-semibold text-stone-900">{title}</h3>
      <p className="mt-1 text-xs leading-relaxed text-stone-500">{description}</p>
    </div>
  );
}

export default function AncestralPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleNotify(e: React.FormEvent) {
    e.preventDefault();
    if (email) setSubmitted(true);
  }

  return (
    <div className="min-h-screen">
      {/* Hero section */}
      <div className="relative overflow-hidden bg-gradient-to-b from-stone-900 via-stone-800 to-stone-700 px-4 pb-20 pt-16 text-white sm:pb-28 sm:pt-24">
        {/* Astrolabe background */}
        <div className="absolute inset-0 flex items-center justify-center text-orange-400 opacity-20">
          <div className="w-[600px] h-[600px]">
            <AstrolabeSVG />
          </div>
        </div>

        <div className="relative mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 backdrop-blur-sm mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-orange-400 animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-widest text-orange-300">
              Phase 2 — Coming Soon
            </span>
          </div>

          <h1 className="font-heading text-3xl font-bold leading-tight sm:text-5xl">
            Discover Your{" "}
            <span className="text-orange-400">Kula Deivam</span>
            <br />
            <span className="text-2xl sm:text-3xl font-normal text-stone-300">
              with AI guidance
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-stone-300">
            Tell us your native village, district, and family lineage. Our AI
            will analyze thousands of temple records to help identify your
            ancestral deity and family temple with remarkable accuracy.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-stone-400">
            <div className="flex items-center gap-2">
              <svg className="h-4 w-4 text-orange-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
              AI-powered matching
            </div>
            <div className="flex items-center gap-2">
              <svg className="h-4 w-4 text-orange-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              Private & secure
            </div>
            <div className="flex items-center gap-2">
              <svg className="h-4 w-4 text-orange-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              Verified temple data
            </div>
          </div>
        </div>
      </div>

      {/* In the meantime — explore temples */}
      <div className="bg-white px-4 py-12">
        <div className="mx-auto max-w-2xl">
          <div className="rounded-3xl bg-gradient-to-br from-amber-50 to-orange-50 border border-orange-100 px-6 py-8 text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-orange-500 mb-3">
              While you wait
            </p>
            <h2 className="font-heading text-xl font-bold text-stone-900">
              Explore our temple directory
            </h2>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-stone-600">
              Browse 25+ verified temples across Tamil Nadu. You might recognize
              your Kula Deivam from the list.
            </p>
            <Link
              href="/temples"
              className="mt-5 inline-flex h-11 items-center justify-center rounded-full bg-orange-600 px-7 text-sm font-semibold text-white hover:bg-orange-700 active:scale-[0.98] transition-all"
            >
              Explore Temples
            </Link>
          </div>
        </div>
      </div>

      {/* Email early access */}
      <div className="bg-stone-50 px-4 py-14">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-orange-500">
            Get early access
          </p>
          <h2 className="mt-3 font-heading text-2xl font-bold text-stone-900">
            Be the first to find your Kula Deivam
          </h2>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-stone-500">
            Join the waitlist. We&apos;ll notify you when the AI Kula Deivam
            finder launches.
          </p>

          {submitted ? (
            <div className="mt-8 flex flex-col items-center gap-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-50 border border-green-100">
                <svg
                  className="h-6 w-6 text-green-600"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <p className="font-semibold text-stone-800">
                You&apos;re on the list!
              </p>
              <p className="text-sm text-stone-500">
                We&apos;ll notify you at{" "}
                <span className="font-medium text-stone-700">{email}</span>
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleNotify}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 focus:border-orange-300 focus:outline-none focus:ring-2 focus:ring-orange-100 transition-all sm:w-72"
              />
              <button
                type="submit"
                className="rounded-xl bg-orange-600 px-6 py-3 text-sm font-semibold text-white hover:bg-orange-700 active:scale-[0.99] transition-all whitespace-nowrap"
              >
                Notify me
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Feature preview */}
      <div className="bg-white px-4 py-14">
        <div className="mx-auto max-w-2xl">
          <p className="mb-2 text-center text-xs font-semibold uppercase tracking-widest text-stone-400">
            What&apos;s coming in Phase 2
          </p>
          <h2 className="mb-8 text-center font-heading text-2xl font-bold text-stone-900">
            How the AI finder will work
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <FeaturePreviewCard
              badge="Phase 2"
              icon={
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              }
              title="Tell us your roots"
              description="Share your native village, district, and family name. Our AI uses this to search temple lineage records."
            />
            <FeaturePreviewCard
              badge="Phase 2"
              icon={
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              }
              title="AI matches temples"
              description="Our model cross-references village histories, deity patterns, and temple records from across Tamil Nadu."
            />
            <FeaturePreviewCard
              badge="Phase 2"
              icon={
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
              }
              title="Verified results"
              description="You receive a ranked list of possible Kula Deivam temples, each with confidence scores and evidence."
            />
            <FeaturePreviewCard
              badge="Phase 2"
              icon={
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a4 4 0 00-5.916-3.528M9 20H4v-2a4 4 0 015.916-3.528M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM5 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              }
              title="Link to your family"
              description="Confirm your Kula Deivam and instantly link it to your family profile for all members to share."
            />
          </div>
        </div>
      </div>
    </div>
  );
}
