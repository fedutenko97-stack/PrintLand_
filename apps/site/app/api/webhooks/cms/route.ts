import { NextResponse } from "next/server";
export async function POST() {
  // In real-world we'd call revalidateTag("posts") or specific paths
  return NextResponse.json({ revalidated: true, now: Date.now() });
}
