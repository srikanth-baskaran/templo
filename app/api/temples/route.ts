import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const query = searchParams.get("q");
    const district = searchParams.get("district");
    const deity = searchParams.get("deity");

    const temples = await prisma.temple.findMany({
      where: {
        AND: [
          query
            ? {
                OR: [
                  { name: { contains: query, mode: "insensitive" } },
                  { deity: { contains: query, mode: "insensitive" } },
                  { district: { contains: query, mode: "insensitive" } },
                ],
              }
            : {},
          district
            ? { district: { equals: district, mode: "insensitive" } }
            : {},
          deity ? { deity: { contains: deity, mode: "insensitive" } } : {},
        ],
      },
      orderBy: { name: "asc" },
      take: 50,
    });

    return NextResponse.json(temples);
  } catch (error) {
    console.error("GET /api/temples failed:", error);
    return NextResponse.json(
      { error: "Failed to fetch temples" },
      { status: 500 }
    );
  }
}
