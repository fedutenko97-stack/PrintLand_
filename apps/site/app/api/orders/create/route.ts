import { NextResponse } from "next/server";
import { OrderCreateRequestZ } from "@printland/contracts";

export async function POST(req: Request) {
  let data: unknown;
  if (req.headers.get("content-type")?.includes("application/json")) {
    data = await req.json();
  } else {
    const form = await req.formData();
    data = { items: [{ sku: String(form.get("sku")||"demo"), qty: Number(form.get("qty")||1) }], currency: "UAH" };
  }
  const parsed = OrderCreateRequestZ.safeParse(data);
  if (!parsed.success) return NextResponse.json({ error: "Invalid" }, { status: 400 });
  return NextResponse.json({ clientSecret: "stripe_intent_secret_mock" });
}
