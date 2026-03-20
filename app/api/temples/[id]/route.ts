import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

type Props = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: NextRequest, { params }: Props) {
  const { id } = await params;

  try {
    const temple = await prisma.temple.findUnique({
      where: { id },
      include: { festivals: true },
    });

    if (!temple) {
      return NextResponse.json({ error: "Temple not found" }, { status: 404 });
    }

    return NextResponse.json(temple);
  } catch (error) {
    console.error(`GET /api/temples/${id} failed:`, error);
    return NextResponse.json(
      { error: "Failed to fetch temple" },
      { status: 500 }
    );
  }
}
