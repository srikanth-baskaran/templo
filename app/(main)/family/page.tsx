import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Family",
  description: "Manage your family and link your Kula Deivam temple.",
};

export default function FamilyPage() {
  return (
    <div className="px-4 py-8">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-2xl font-bold sm:text-3xl">Family</h1>
        <p className="mt-2 text-sm text-stone-600">
          Create your family group and link your ancestral temple.
        </p>
        <p className="mt-8 text-center text-stone-400 text-sm">
          Sign in to manage your family and Kula Deivam.
        </p>
      </div>
    </div>
  );
}
