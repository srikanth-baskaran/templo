import Link from "next/link";

/* ── Decorative SVGs ── */

function GopuramSilhouette() {
  return (
    <svg
      viewBox="0 0 320 280"
      fill="none"
      className="w-full max-w-xs opacity-[0.07] select-none pointer-events-none"
      aria-hidden="true"
    >
      {/* Base platform */}
      <rect x="10" y="255" width="300" height="20" fill="currentColor" rx="2" />
      {/* Main tower body — tiered gopuram layers */}
      <rect x="80" y="230" width="160" height="25" fill="currentColor" rx="1" />
      <rect x="95" y="205" width="130" height="27" fill="currentColor" rx="1" />
      <rect x="108" y="183" width="104" height="24" fill="currentColor" rx="1" />
      <rect x="118" y="163" width="84" height="22" fill="currentColor" rx="1" />
      <rect x="126" y="145" width="68" height="20" fill="currentColor" rx="1" />
      <rect x="132" y="128" width="56" height="19" fill="currentColor" rx="1" />
      <rect x="137" y="113" width="46" height="17" fill="currentColor" rx="1" />
      <rect x="141" y="100" width="38" height="15" fill="currentColor" rx="1" />
      <rect x="144" y="88" width="32" height="14" fill="currentColor" rx="1" />
      <rect x="147" y="77" width="26" height="13" fill="currentColor" rx="1" />
      <rect x="149" y="67" width="22" height="12" fill="currentColor" rx="1" />
      <rect x="151" y="58" width="18" height="11" fill="currentColor" rx="1" />
      {/* Pinnacle */}
      <path
        d="M156 58 L160 35 L164 58Z"
        fill="currentColor"
      />
      <circle cx="160" cy="33" r="4" fill="currentColor" />
      {/* Entrance arch */}
      <rect x="143" y="235" width="34" height="20" fill="currentColor" rx="2" />
      <path d="M143 235 Q160 222 177 235" fill="currentColor" />
      {/* Side pillars */}
      <rect x="60" y="220" width="14" height="35" fill="currentColor" rx="1" />
      <rect x="246" y="220" width="14" height="35" fill="currentColor" rx="1" />
      <rect x="40" y="230" width="10" height="25" fill="currentColor" rx="1" />
      <rect x="270" y="230" width="10" height="25" fill="currentColor" rx="1" />
      {/* Decorative roof detail elements */}
      <path
        d="M95 205 Q100 198 108 205"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        opacity="0.5"
      />
      <path
        d="M212 205 Q220 198 225 205"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        opacity="0.5"
      />
    </svg>
  );
}

function LotusOrDivider() {
  return (
    <div className="flex items-center justify-center gap-4 py-2">
      <div className="h-px w-20 bg-gradient-to-r from-transparent to-orange-200" />
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        className="text-orange-300 fill-current"
        aria-hidden="true"
      >
        <ellipse cx="10" cy="10" rx="3.5" ry="6" />
        <ellipse cx="10" cy="10" rx="3.5" ry="6" transform="rotate(45 10 10)" />
        <ellipse cx="10" cy="10" rx="3.5" ry="6" transform="rotate(90 10 10)" />
        <ellipse
          cx="10"
          cy="10"
          rx="3.5"
          ry="6"
          transform="rotate(135 10 10)"
        />
        <circle cx="10" cy="10" r="2.5" fill="white" />
        <circle cx="10" cy="10" r="1.5" />
      </svg>
      <div className="h-px w-20 bg-gradient-to-l from-transparent to-orange-200" />
    </div>
  );
}

function KolamnPattern() {
  return (
    <svg
      viewBox="0 0 200 200"
      className="absolute inset-0 w-full h-full opacity-[0.035] pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Kolam-inspired dot grid and circular patterns */}
      <g fill="currentColor">
        {[30, 70, 110, 150, 190].map((x) =>
          [30, 70, 110, 150, 190].map((y) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="2" />
          ))
        )}
      </g>
      <circle
        cx="100"
        cy="100"
        r="50"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      />
      <circle
        cx="100"
        cy="100"
        r="35"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.75"
      />
      <circle
        cx="100"
        cy="100"
        r="20"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.5"
      />
      {[0, 60, 120, 180, 240, 300].map((deg) => {
        const r = deg * (Math.PI / 180);
        const x1 = 100 + 20 * Math.cos(r);
        const y1 = 100 + 20 * Math.sin(r);
        const x2 = 100 + 50 * Math.cos(r);
        const y2 = 100 + 50 * Math.sin(r);
        return (
          <line
            key={deg}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="currentColor"
            strokeWidth="0.75"
          />
        );
      })}
    </svg>
  );
}

const steps = [
  {
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.6}
      >
        <circle cx="11" cy="11" r="8" />
        <path strokeLinecap="round" d="M21 21l-4.35-4.35" />
      </svg>
    ),
    title: "Discover your temple",
    description:
      "Search temples across Tamil Nadu by name, deity, district, or village. Find the one your family belongs to.",
  },
  {
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.6}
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
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.6}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
        />
      </svg>
    ),
    title: "Preserve the lineage",
    description:
      "The connection your grandparents kept alive doesn't have to end with them. Pass it forward to the next generation.",
  },
];

export default function HomePage() {
  return (
    <div className="overflow-x-hidden">
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-amber-50 via-orange-50 to-white px-4 pb-28 pt-20 sm:pb-36 sm:pt-32">
        {/* Kolam background texture */}
        <div className="absolute inset-0 text-orange-500">
          <KolamnPattern />
        </div>

        {/* Gopuram silhouette — right side, desktop only */}
        <div className="absolute right-0 top-0 hidden h-full items-end justify-end pr-4 sm:flex lg:pr-12">
          <div className="text-orange-600">
            <GopuramSilhouette />
          </div>
        </div>

        {/* Left side gopuram mirrored */}
        <div className="absolute left-0 top-0 hidden h-full items-end justify-start pl-4 sm:flex lg:pl-12">
          <div className="text-orange-600 scale-x-[-1]">
            <GopuramSilhouette />
          </div>
        </div>

        <div className="relative mx-auto max-w-2xl text-center">
          {/* Tamil script label */}
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/70 px-4 py-1.5 backdrop-blur-sm">
            <span className="text-sm text-orange-700 font-medium">
              கோயில்
            </span>
            <span className="text-stone-300">·</span>
            <span className="text-xs font-semibold uppercase tracking-widest text-orange-500">
              Kula Deivam
            </span>
          </div>

          <h1 className="mt-6 font-heading text-4xl font-bold leading-tight tracking-tight text-stone-900 sm:text-5xl sm:leading-tight lg:text-6xl lg:leading-[1.1]">
            Find the temple your{" "}
            <span className="relative inline-block">
              <span className="relative z-10 text-orange-600">
                family has called home
              </span>
              <svg
                className="absolute -bottom-1 left-0 w-full"
                height="6"
                viewBox="0 0 200 6"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M0 5 Q50 0 100 5 Q150 10 200 5"
                  stroke="#f97316"
                  strokeWidth="2"
                  fill="none"
                  opacity="0.4"
                />
              </svg>
            </span>{" "}
            for centuries.
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg">
            Every South Indian family has a Kula Deivam — an ancestral temple
            that has watched over your lineage for generations. Templo helps you
            find it, link your family to it, and carry that thread forward.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/ancestral"
              className="inline-flex h-13 items-center justify-center rounded-full bg-orange-600 px-8 text-sm font-semibold text-white shadow-md hover:bg-orange-700 active:scale-[0.98] transition-all duration-150"
            >
              Find Your Kula Deivam
            </Link>
            <Link
              href="/temples"
              className="inline-flex h-13 items-center justify-center rounded-full border border-stone-200 bg-white/80 px-8 text-sm font-medium text-stone-700 backdrop-blur-sm hover:bg-white hover:border-stone-300 active:scale-[0.98] transition-all duration-150"
            >
              Explore Temples
            </Link>
          </div>

          <p className="mt-7 text-xs text-stone-400">
            Free to use &nbsp;·&nbsp; Built for South Indian families everywhere
          </p>
        </div>

        {/* Arch divider at bottom */}
        <div
          className="absolute bottom-0 left-0 right-0 h-16 bg-white"
          style={{ clipPath: "ellipse(65% 100% at 50% 100%)" }}
        />
      </section>

      {/* ── The Disconnection ── */}
      <section className="relative bg-white px-4 pb-20 pt-10 sm:py-24">
        <div className="mx-auto max-w-3xl">
          <div className="mb-12 text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-orange-500">
              The Disconnection
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold text-stone-900 sm:text-4xl">
              Do you know your Kula Deivam?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-stone-500">
              Three generations. One fraying thread. A story shared by millions
              of South Indian families.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                who: "Your grandparents",
                tamilLabel: "தாத்தா / பாட்டி",
                text: "Visited every year. Knew the deity's name by heart. The journey to the temple was sacred and unbroken.",
                accent: "bg-amber-50 border-amber-100",
                dotColor: "bg-amber-400",
              },
              {
                who: "Your parents",
                tamilLabel: "அம்மா / அப்பா",
                text: "Remember the name, faintly. Have not visited in years. Always meaning to go back — someday.",
                accent: "bg-orange-50 border-orange-100",
                dotColor: "bg-orange-400",
              },
              {
                who: "You",
                tamilLabel: "நீங்கள்",
                text: "Live far from home. Heard the name once. Want to reconnect — but don't know where to begin.",
                accent: "bg-stone-50 border-stone-100",
                dotColor: "bg-stone-400",
              },
            ].map((item, i) => (
              <div
                key={item.who}
                className={`relative rounded-2xl border px-6 py-7 text-center ${item.accent}`}
              >
                {/* Connection arrow */}
                {i < 2 && (
                  <div className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 sm:block">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="text-stone-300"
                    >
                      <path
                        d="M5 12h14M13 6l6 6-6 6"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                )}

                <div
                  className={`mx-auto mb-3 h-2 w-2 rounded-full ${item.dotColor}`}
                />
                <p className="text-xs text-stone-400 mb-0.5">{item.tamilLabel}</p>
                <p className="mb-3 text-sm font-bold uppercase tracking-wider text-stone-700">
                  {item.who}
                </p>
                <p className="text-sm leading-relaxed text-stone-600">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          <p className="mx-auto mt-10 max-w-lg text-center text-base italic text-stone-400 leading-relaxed">
            &ldquo;The thread has not broken — it has only stretched thin.
            Templo helps you find the other end.&rdquo;
          </p>
        </div>
      </section>

      <div className="flex justify-center bg-white py-2">
        <LotusOrDivider />
      </div>

      {/* ── What is Kula Deivam ── */}
      <section className="bg-white px-4 pb-20 pt-6 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-orange-600 via-orange-500 to-amber-500 px-8 py-12 text-center text-white shadow-lg sm:px-14 sm:py-16">
            {/* Background Kolam texture */}
            <div className="absolute inset-0 opacity-10">
              <svg
                viewBox="0 0 300 200"
                className="w-full h-full"
                preserveAspectRatio="xMidYMid slice"
              >
                {[50, 150, 250].map((cx) =>
                  [50, 100, 150].map((cy) => (
                    <g key={`${cx}-${cy}`}>
                      <circle
                        cx={cx}
                        cy={cy}
                        r="20"
                        fill="none"
                        stroke="white"
                        strokeWidth="0.5"
                      />
                      <circle
                        cx={cx}
                        cy={cy}
                        r="12"
                        fill="none"
                        stroke="white"
                        strokeWidth="0.5"
                      />
                    </g>
                  ))
                )}
              </svg>
            </div>

            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-widest text-orange-200">
                What is
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold sm:text-4xl">
                Kula Deivam{" "}
                <span className="text-xl font-normal opacity-75">
                  (குல தெய்வம்)
                </span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-orange-50">
                Kula Deivam is the family deity — the presiding god or goddess
                of a specific temple that has protected your ancestral lineage
                for generations. It is passed down through bloodlines, not
                chosen. It is the spiritual home you were born into, whether you
                know it or not.
              </p>

              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/20 pt-8">
                {[
                  { label: "Ancestral", desc: "Passed through bloodlines" },
                  { label: "Sacred", desc: "A lifelong spiritual protection" },
                  { label: "Yours", desc: "Unique to your family" },
                ].map((item) => (
                  <div key={item.label}>
                    <p className="font-heading text-lg font-bold text-white">
                      {item.label}
                    </p>
                    <p className="mt-1 text-xs text-orange-200 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="relative overflow-hidden bg-stone-50 px-4 py-20 sm:py-28">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 text-stone-400 opacity-30">
          <KolamnPattern />
        </div>

        <div className="relative mx-auto max-w-3xl">
          <div className="mb-14 text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-orange-500">
              How it works
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold text-stone-900 sm:text-4xl">
              Your journey, in three steps
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-stone-500">
              From not knowing to deeply reconnected — the path is simpler than
              you think.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            {steps.map((step, i) => (
              <div
                key={step.title}
                className="group relative rounded-2xl border border-stone-100 bg-white px-6 py-8 transition-all duration-300 hover:border-orange-200 hover:shadow-lg"
              >
                {/* Step number — top right */}
                <span className="absolute right-5 top-5 font-heading text-4xl font-bold text-stone-50 select-none group-hover:text-orange-50 transition-colors">
                  {i + 1}
                </span>

                <div className="relative mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600 group-hover:bg-orange-100 transition-colors">
                  {step.icon}
                </div>

                <h3 className="mb-2 font-heading text-base font-semibold text-stone-900">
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

      {/* ── Featured Temples teaser ── */}
      <section className="bg-white px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-orange-500">
            Our Temple Collection
          </p>
          <h2 className="mt-4 font-heading text-3xl font-bold text-stone-900">
            25+ verified temples and growing
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-stone-500">
            From the grandeur of Meenakshi Amman in Madurai to the serenity of
            Vaitheeswaran Koil — every temple is real, verified, and ready for
            your family to discover.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {[
              "Madurai",
              "Chennai",
              "Thanjavur",
              "Kanchipuram",
              "Rameswaram",
              "Tirunelveli",
              "Kumbakonam",
              "Chidambaram",
            ].map((district) => (
              <span
                key={district}
                className="rounded-full border border-stone-100 bg-stone-50 px-3 py-1 text-xs text-stone-600"
              >
                {district}
              </span>
            ))}
          </div>
          <div className="mt-8">
            <Link
              href="/temples"
              className="inline-flex items-center gap-2 text-sm font-semibold text-orange-600 hover:text-orange-700 transition-colors"
            >
              Browse all temples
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
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-amber-50 to-orange-50 px-4 py-24 text-center sm:py-36">
        {/* Background gopuram, centered */}
        <div className="absolute inset-0 flex items-end justify-center pb-0 opacity-[0.04] text-orange-600">
          <div className="w-96">
            <GopuramSilhouette />
          </div>
        </div>

        <div className="relative mx-auto max-w-xl">
          <LotusOrDivider />
          <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-orange-500">
            The thread is still there
          </p>
          <h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-stone-900 sm:text-5xl">
            Begin your journey home.
          </h2>
          <p className="mx-auto mt-5 max-w-sm text-base leading-relaxed text-stone-600">
            Your Kula Deivam has not forgotten your family. Take the first step
            to reconnect — today.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4">
            <Link
              href="/ancestral"
              className="inline-flex h-14 items-center justify-center rounded-full bg-orange-600 px-10 text-sm font-semibold text-white shadow-md hover:bg-orange-700 active:scale-[0.98] transition-all"
            >
              Find Your Kula Deivam
            </Link>
            <Link
              href="/register"
              className="text-sm text-stone-500 underline underline-offset-4 hover:text-orange-600 transition-colors"
            >
              Create a free account
            </Link>
          </div>
          <p className="mt-8 text-xs text-stone-400">
            Free forever &nbsp;·&nbsp; Takes less than 2 minutes &nbsp;·&nbsp;
            No credit card required
          </p>
        </div>
      </section>
    </div>
  );
}
