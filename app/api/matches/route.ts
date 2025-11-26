import { NextResponse } from "next/server";
import { getMatches, updateMatches } from "@/lib/mockMatches";

export async function GET() {
  try {
    // Update matches to simulate live changes
    const matches = updateMatches();

    return NextResponse.json({ matches });
  } catch (error) {
    console.error("Failed to fetch matches:", error);
    return NextResponse.json(
      { error: "Failed to fetch matches" },
      { status: 500 }
    );
  }
}
