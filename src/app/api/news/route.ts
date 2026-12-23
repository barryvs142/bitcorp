import { NextResponse } from "next/server";
import { fetchAllNews } from "@/lib/news-feed";

export const runtime = "nodejs";
export const maxDuration = 20;
export const dynamic = "force-dynamic";

export async function GET() {
  const data = await fetchAllNews();
  const healthy = data.groups.every((group) => group.sourcesAvailable > 0);
  return NextResponse.json(data, {
    headers: {
      // Cache a common response at the edge rather than polling upstream for
      // every visitor. Retry more quickly if a topic's feeds are unavailable.
      "Cache-Control": healthy ? "public, max-age=0, s-maxage=600, stale-while-revalidate=120" : "public, max-age=0, s-maxage=120, stale-while-revalidate=60",
    },
  });
}
