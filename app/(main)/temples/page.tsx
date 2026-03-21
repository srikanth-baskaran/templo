import { prisma } from "@/lib/prisma";
import type { Metadata } from "next";
import TemplesClient from "@/components/temples/TemplesClient";

export const metadata: Metadata = {
  title: "Temples",
  description:
    "Discover temples across Tamil Nadu — search by name, deity, or district.",
};

export default async function TemplesPage() {
  const temples = await prisma.temple.findMany({
    orderBy: { name: "asc" },
    take: 100,
    select: {
      id: true,
      slug: true,
      name: true,
      deity: true,
      district: true,
      state: true,
      isVerified: true,
      description: true,
    },
  });

  return (
    <div className="min-h-screen">
      {/* Page header */}
      <div className="border-b border-stone-100 bg-gradient-to-b from-amber-50/60 to-white px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-5xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-orange-500">
            திருக்கோயில் &nbsp;·&nbsp; Temple Directory
          </p>
          <h1 className="mt-3 font-heading text-3xl font-bold text-stone-900 sm:text-4xl">
            Discover Temples
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-stone-600">
            Browse verified temples across Tamil Nadu. Search by name, deity,
            district, or filter to find your ancestral temple.
          </p>
        </div>
      </div>

      {/* Search + Grid */}
      <div className="mx-auto max-w-5xl px-4 py-8 sm:py-12">
        <TemplesClient temples={temples} />
      </div>
    </div>
  );
}
