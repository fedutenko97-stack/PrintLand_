import { NextResponse } from "next/server";
import { LoginRequestZ } from "@printland/contracts";

export async function POST(req: Request) {
  const data = await req.json();
  const parsed = LoginRequestZ.safeParse(data);
  if (!parsed.success) return NextResponse.json({ error: "Invalid" }, { status: 400 });

  return NextResponse.json({ accessToken: "demo-access-token", refreshToken: "demo-refresh-token" });
}
