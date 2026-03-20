import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const temple = await prisma.temple.findUnique({ where: { slug } });

  if (!temple) return { title: "Temple Not Found" };

  return {
    title: temple.name,
    description: `${temple.name} — ${temple.deity}. ${temple.address}, ${temple.district}.`,
  };
}

export default async function TempleProfilePage({ params }: Props) {
  const { slug } = await params;
  const temple = await prisma.temple.findUnique({
    where: { slug },
    include: { festivals: true },
  });

  if (!temple) notFound();

  return (
    <div className="px-4 py-8">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-2xl font-bold sm:text-3xl">{temple.name}</h1>
        <p className="mt-1 text-sm text-orange-600">{temple.deity}</p>
        <p className="mt-1 text-xs text-stone-400">
          {temple.address} &middot; {temple.district}, {temple.state}
        </p>

        <div className="mt-6 space-y-6">
          <section>
            <h2 className="text-lg font-semibold">About</h2>
            <p className="mt-2 text-sm text-stone-700 leading-relaxed">
              {temple.description}
            </p>
          </section>

          {temple.history && (
            <section>
              <h2 className="text-lg font-semibold">History</h2>
              <p className="mt-2 text-sm text-stone-700 leading-relaxed">
                {temple.history}
              </p>
            </section>
          )}

          {temple.poojaTimings && (
            <section>
              <h2 className="text-lg font-semibold">Pooja Timings</h2>
              <p className="mt-2 text-sm text-stone-700">{temple.poojaTimings}</p>
            </section>
          )}

          {temple.festivals.length > 0 && (
            <section>
              <h2 className="text-lg font-semibold">Festivals</h2>
              <ul className="mt-2 space-y-2">
                {temple.festivals.map((festival) => (
                  <li key={festival.id} className="text-sm">
                    <span className="font-medium">{festival.name}</span>
                    {festival.description && (
                      <span className="text-stone-600">
                        {" "}
                        — {festival.description}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {(temple.contactPhone || temple.contactEmail) && (
            <section>
              <h2 className="text-lg font-semibold">Contact</h2>
              <div className="mt-2 text-sm text-stone-700 space-y-1">
                {temple.contactPhone && <p>Phone: {temple.contactPhone}</p>}
                {temple.contactEmail && <p>Email: {temple.contactEmail}</p>}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
