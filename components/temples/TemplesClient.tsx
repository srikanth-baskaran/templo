"use client";

import { useState, useMemo } from "react";
import TempleCard from "@/components/ui/TempleCard";
import EmptyState from "@/components/ui/EmptyState";

type Temple = {
  id: string;
  slug: string;
  name: string;
  deity: string;
  district: string;
  state: string;
  isVerified: boolean;
  description: string;
};

const DEITY_FILTERS = [
  { label: "All", value: "" },
  { label: "Shiva", value: "shiva" },
  { label: "Vishnu", value: "vishnu" },
  { label: "Amman", value: "amman" },
  { label: "Murugan", value: "murugan" },
  { label: "Ambal", value: "ambal" },
];

export default function TemplesClient({ temples }: { temples: Temple[] }) {
  const [query, setQuery] = useState("");
  const [deityFilter, setDeityFilter] = useState("");
  const [districtFilter, setDistrictFilter] = useState("");

  const districts = useMemo(() => {
    const all = temples.map((t) => t.district);
    return Array.from(new Set(all)).sort();
  }, [temples]);

  const filtered = useMemo(() => {
    return temples.filter((t) => {
      const q = query.toLowerCase();
      const matchesQuery =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.deity.toLowerCase().includes(q) ||
        t.district.toLowerCase().includes(q);

      const matchesDeity =
        !deityFilter || t.deity.toLowerCase().includes(deityFilter);

      const matchesDistrict =
        !districtFilter ||
        t.district.toLowerCase() === districtFilter.toLowerCase();

      return matchesQuery && matchesDeity && matchesDistrict;
    });
  }, [temples, query, deityFilter, districtFilter]);

  const hasActiveFilters = query || deityFilter || districtFilter;

  return (
    <div>
      {/* Search + filters */}
      <div className="space-y-4">
        {/* Search input */}
        <div className="relative">
          <svg
            className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
          >
            <circle cx="11" cy="11" r="8" />
            <path strokeLinecap="round" d="M21 21l-4.35-4.35" />
          </svg>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, deity, or district…"
            className="w-full rounded-2xl border border-stone-200 bg-white py-3.5 pl-11 pr-4 text-sm text-stone-900 placeholder:text-stone-400 focus:border-orange-300 focus:outline-none focus:ring-2 focus:ring-orange-100 transition-all"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 transition-colors"
              aria-label="Clear search"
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
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          )}
        </div>

        {/* Deity filter chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <span className="shrink-0 text-xs font-medium text-stone-400">
            Deity:
          </span>
          {DEITY_FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => setDeityFilter(f.value)}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                deityFilter === f.value
                  ? "border-orange-400 bg-orange-50 text-orange-700"
                  : "border-stone-200 bg-white text-stone-600 hover:border-orange-200 hover:text-orange-600"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* District filter */}
        <div className="flex items-center gap-3">
          <span className="shrink-0 text-xs font-medium text-stone-400">
            District:
          </span>
          <select
            value={districtFilter}
            onChange={(e) => setDistrictFilter(e.target.value)}
            className="rounded-xl border border-stone-200 bg-white px-3 py-1.5 text-xs text-stone-700 focus:border-orange-300 focus:outline-none focus:ring-2 focus:ring-orange-100 transition-all"
          >
            <option value="">All districts</option>
            {districts.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>

          {hasActiveFilters && (
            <button
              onClick={() => {
                setQuery("");
                setDeityFilter("");
                setDistrictFilter("");
              }}
              className="text-xs text-orange-600 hover:text-orange-700 font-medium underline underline-offset-2 transition-colors"
            >
              Clear all
            </button>
          )}
        </div>
      </div>

      {/* Results count */}
      <p className="mt-6 text-xs text-stone-400">
        {filtered.length === temples.length
          ? `${temples.length} temples`
          : `${filtered.length} of ${temples.length} temples`}
      </p>

      {/* Temple grid */}
      {filtered.length === 0 ? (
        <EmptyState
          icon="search"
          title="No temples match your search"
          message="Try different keywords, or clear the filters to browse all temples."
        />
      ) : (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((temple) => (
            <TempleCard key={temple.id} temple={temple} />
          ))}
        </div>
      )}
    </div>
  );
}
