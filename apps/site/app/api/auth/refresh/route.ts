import { NextResponse } from "next/server";
import { RefreshRequestZ } from "@printland/contracts";

export async function POST(req: Request) {
  const data = await req.json();
  const parsed = RefreshRequestZ.safeParse(data);
  if (!parsed.success) return NextResponse.json({ error: "Invalid" }, { status: 400 });
  return NextResponse.json({ accessToken: "new-demo-access-token" });
}
