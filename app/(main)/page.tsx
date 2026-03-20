import Link from "next/link";

function Divider() {
  return (
    <div className="flex items-center justify-center gap-3 py-2">
      <div className="h-px w-16 bg-orange-200" />
      <svg
        width="12"
        height="12"
        viewBox="0 0 24 24"
        className="fill-orange-300"
      >
        <path d="M12 2L9.19 8.63L2 9.24L7 13.47L5.82 20.5L12 17L18.18 20.5L17 13.47L22 9.24L14.81 8.63L12 2Z" />
      </svg>
      <div className="h-px w-16 bg-orange-200" />
    </div>
  );
}

const steps = [
  {
    icon: (
      <svg
        className="h-5 w-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.8}
      >
        <circle cx="11" cy="11" r="8" />
        <path strokeLinecap="round" d="M21 21l-4.35-4.35" />
      </svg>
    ),
    title: "Discover your temple",
    description:
      "Search thousands of temples by name, deity, district, or village. Find the one your family belongs to.",
  },
  {
    icon: (
      <svg
        className="h-5 w-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.8}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M17 20h5v-2a4 4 0 00-5.916-3.528M9 20H4v-2a4 4 0 015.916-3.528M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM5 10a2 2 0 11-4 0 2 2 0 014 0z"
        />
      </svg>
    ),
    title: "Link your family",
    description:
      "Create your family profile and tag your Kula Deivam. Invite family members to join and build a shared record.",
  },
  {
    icon: (
      <svg
        className="h-5 w-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.8}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
        />
      </svg>
    ),
    title: "Preserve the lineage",
    description:
      "The connection your grandparents kept alive doesn't have to end with them. Pass it forward.",
  },
];

export default function HomePage() {
  return (
    <div className="overflow-x-hidden">
      {/* ── Hero ── */}
      <section className="relative bg-gradient-to-b from-amber-50 via-orange-50 to-white px-4 pb-24 pt-20 sm:pb-32 sm:pt-32">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-orange-500">
            குல தெய்வம் &nbsp;·&nbsp; Kula Deivam
          </p>

          <h1 className="mt-5 font-heading text-4xl font-bold leading-tight tracking-tight text-stone-900 sm:text-6xl sm:leading-tight">
            Find the temple your{" "}
            <span className="text-orange-600">family has called home</span> for
            centuries.
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg">
            Every South Indian family has a Kula Deivam — an ancestral temple
            that has watched over your lineage for generations. Templo helps you
            find it, link your family to it, and carry that thread forward.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/ancestral"
              className="inline-flex h-12 items-center justify-center rounded-full bg-orange-600 px-8 text-sm font-semibold text-white shadow-sm hover:bg-orange-700 active:scale-95 transition-transform"
            >
              Find Your Kula Deivam
            </Link>
            <Link
              href="/temples"
              className="inline-flex h-12 items-center justify-center rounded-full border border-stone-300 bg-white px-8 text-sm font-medium text-stone-700 hover:bg-stone-50 active:scale-95 transition-transform"
            >
              Explore Temples
            </Link>
          </div>

          <p className="mt-8 text-xs text-stone-400">
            Free to use &nbsp;·&nbsp; Built for South Indian families
            everywhere
          </p>
        </div>

        {/* Decorative arch at bottom */}
        <div
          className="absolute bottom-0 left-0 right-0 h-16 bg-white"
          style={{ clipPath: "ellipse(60% 100% at 50% 100%)" }}
        />
      </section>

      {/* ── The Disconnection ── */}
      <section className="bg-white px-4 pb-20 pt-8 sm:py-24">
        <div className="mx-auto max-w-3xl">
          <div className="mb-12 text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-orange-500">
              The Disconnection
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold text-stone-900 sm:text-4xl">
              Do you know your Kula Deivam?
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                who: "Your grandparents",
                text: "Visited every year. Knew the deity's name by heart. The journey was sacred and unbroken.",
              },
              {
                who: "Your parents",
                text: "Remember the name, faintly. Have not visited in years. Meaning to go back — someday.",
              },
              {
                who: "You",
                text: "Live far from home. Heard the name once. Want to reconnect — but don't know where to begin.",
              },
            ].map((item) => (
              <div
                key={item.who}
                className="rounded-2xl bg-amber-50 px-6 py-7 text-center"
              >
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-orange-600">
                  {item.who}
                </p>
                <p className="text-sm leading-relaxed text-stone-600">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          <p className="mx-auto mt-10 max-w-lg text-center text-base italic text-stone-500">
            This is the story of millions of South Indian families. The thread
            has not broken — it has only stretched thin. Templo helps you find
            the other end.
          </p>
        </div>
      </section>

      <div className="flex justify-center bg-white pb-8">
        <Divider />
      </div>

      {/* ── What is Kula Deivam ── */}
      <section className="bg-white px-4 pb-20 pt-4 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-orange-600 to-amber-500 px-8 py-12 text-center text-white sm:px-14 sm:py-16">
            <p className="text-xs font-semibold uppercase tracking-widest text-orange-200">
              What is
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold sm:text-4xl">
              Kula Deivam{" "}
              <span className="font-normal opacity-80">(குல தெய்வம்)</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-orange-100">
              Kula Deivam is the family deity — the presiding god or goddess of
              a specific temple that has protected your ancestral lineage for
              generations. It is passed down through bloodlines, not chosen. It
              is the spiritual home you were born into, whether you know it or
              not.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-orange-400/40 pt-8">
              {[
                { label: "Ancestral", desc: "Passed through bloodlines" },
                { label: "Sacred", desc: "A lifelong protection" },
                { label: "Yours", desc: "Unique to your family" },
              ].map((item) => (
                <div key={item.label}>
                  <p className="font-semibold text-white">{item.label}</p>
                  <p className="mt-1 text-xs text-orange-200">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="bg-stone-50 px-4 py-20 sm:py-28">
        <div className="mx-auto max-w-3xl">
          <div className="mb-12 text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-orange-500">
              How it works
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold text-stone-900 sm:text-4xl">
              Your journey, in three steps
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            {steps.map((step, i) => (
              <div
                key={step.title}
                className="group rounded-2xl border border-stone-100 bg-white px-6 py-7 transition-all hover:border-orange-200 hover:shadow-md"
              >
                <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-full bg-orange-50 text-orange-600 group-hover:bg-orange-100 transition-colors">
                  {step.icon}
                </div>
                <p className="mb-1 text-xs font-bold uppercase tracking-widest text-orange-500">
                  Step {i + 1}
                </p>
                <h3 className="mb-2 font-semibold text-stone-900">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-stone-500">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="bg-gradient-to-b from-amber-50 to-orange-50 px-4 py-24 text-center sm:py-36">
        <div className="mx-auto max-w-xl">
          <Divider />
          <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-orange-500">
            The thread is still there
          </p>
          <h2 className="mt-4 font-heading text-3xl font-bold text-stone-900 sm:text-5xl">
            Begin your journey home.
          </h2>
          <p className="mx-auto mt-4 max-w-sm text-base leading-relaxed text-stone-600">
            Your Kula Deivam has not forgotten your family. Take the first step
            to reconnect.
          </p>
          <div className="mt-10">
            <Link
              href="/ancestral"
              className="inline-flex h-12 items-center justify-center rounded-full bg-orange-600 px-10 text-sm font-semibold text-white shadow hover:bg-orange-700 active:scale-95 transition-transform"
            >
              Find Your Kula Deivam
            </Link>
          </div>
          <p className="mt-6 text-xs text-stone-400">
            Takes less than 2 minutes &nbsp;·&nbsp; No credit card required
          </p>
        </div>
      </section>
    </div>
  );
}
