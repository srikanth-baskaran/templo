import { prisma } from "@/lib/prisma";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Temples",
  description: "Discover temples across Tamil Nadu — search by name, deity, or district.",
};

export default async function TemplesPage() {
  const temples = await prisma.temple.findMany({
    orderBy: { name: "asc" },
    take: 50,
  });

  return (
    <div className="px-4 py-8">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-2xl font-bold sm:text-3xl">Discover Temples</h1>
        <p className="mt-2 text-sm text-stone-600">
          Browse temples across Tamil Nadu by name, deity, or district.
        </p>

        {temples.length === 0 ? (
          <p className="mt-8 text-center text-stone-500">
            No temples found. Run the seed script to populate data.
          </p>
        ) : (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {temples.map((temple) => (
              <Link
                key={temple.id}
                href={`/temples/${temple.slug}`}
                className="rounded-lg border p-4 hover:border-orange-300 hover:shadow-sm transition-all"
              >
                <h2 className="font-semibold">{temple.name}</h2>
                <p className="mt-1 text-sm text-stone-600">{temple.deity}</p>
                <p className="mt-1 text-xs text-stone-400">
                  {temple.district}, {temple.state}
                </p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
