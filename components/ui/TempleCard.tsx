import Link from "next/link";

type TempleCardProps = {
  id: string;
  slug: string;
  name: string;
  deity: string;
  district: string;
  state: string;
  isVerified: boolean;
  description: string;
};

export default function TempleCard({ temple }: { temple: TempleCardProps }) {
  return (
    <Link
      href={`/temples/${temple.slug}`}
      className="group relative block overflow-hidden rounded-2xl bg-white border border-stone-100 p-5 shadow-sm hover:shadow-lg hover:border-orange-200 transition-all duration-300"
    >
      {/* Top accent line on hover */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-orange-400 to-amber-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-t-2xl" />

      <div className="flex items-start justify-between gap-2">
        <h2 className="font-heading text-base font-semibold leading-snug text-stone-900 group-hover:text-orange-700 transition-colors line-clamp-2">
          {temple.name}
        </h2>
        {temple.isVerified && (
          <span className="mt-0.5 shrink-0 inline-flex items-center gap-1 rounded-full bg-green-50 border border-green-100 px-2 py-0.5 text-[10px] font-semibold text-green-700">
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
            Verified
          </span>
        )}
      </div>

      <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-amber-700">
        {temple.deity}
      </p>

      <div className="mt-3 flex items-center gap-1.5 text-xs text-stone-400">
        <svg
          className="h-3.5 w-3.5 shrink-0 text-stone-300"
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
        <span>
          {temple.district}, {temple.state}
        </span>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-stone-500 line-clamp-2">
        {temple.description}
      </p>

      <div className="mt-4 flex items-center gap-1 text-xs font-medium text-orange-500 opacity-0 group-hover:opacity-100 transition-opacity">
        View temple
        <svg
          className="h-3.5 w-3.5 translate-x-0 group-hover:translate-x-0.5 transition-transform"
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
    </Link>
  );
}
