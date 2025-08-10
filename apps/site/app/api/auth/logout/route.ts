import { NextResponse } from "next/server";
import { LogoutRequestZ } from "@printland/contracts";

export async function POST(req: Request) {
  const data = await req.json();
  const parsed = LogoutRequestZ.safeParse(data);
  if (!parsed.success) return NextResponse.json({ error: "Invalid" }, { status: 400 });
  return NextResponse.json({ ok: true });
}
