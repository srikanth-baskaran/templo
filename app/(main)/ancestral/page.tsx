import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Find Your Kula Deivam",
  description: "Discover your family's ancestral temple based on your native place and lineage.",
};

export default function AncestralPage() {
  return (
    <div className="px-4 py-8">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-2xl font-bold sm:text-3xl">
          Find Your Kula Deivam
        </h1>
        <p className="mt-2 text-sm text-stone-600">
          Every South Indian family has an ancestral temple. Let us help you
          discover yours.
        </p>
        <p className="mt-8 text-stone-400 text-sm">
          This feature is coming soon. In Phase 2, AI will help match your
          family to your Kula Deivam based on your native place and lineage.
        </p>
      </div>
    </div>
  );
}
