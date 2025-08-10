import { NextRequest, NextResponse } from "next/server";
import { rateLimit } from "@/lib/utils/rateLimit";
import { ContactRequestZ } from "@printland/contracts";

export async function POST(req: NextRequest) {
  const ip = req.ip ?? "127.0.0.1";
  if (!rateLimit(ip, 5, 60_000)) {
    return NextResponse.json({ ok: false, error: "Too many requests" }, { status: 429 });
  }
  let data: unknown;
  try {
    if (req.headers.get("content-type")?.includes("application/json")) {
      data = await req.json();
    } else {
      const form = await req.formData();
      data = {
        name: String(form.get("name") || ""),
        email: String(form.get("email") || ""),
        message: String(form.get("message") || ""),
      };
    }
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const parsed = ContactRequestZ.safeParse(data);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Invalid payload" }, { status: 400 });
  }
  return NextResponse.json({ ok: true });
}
