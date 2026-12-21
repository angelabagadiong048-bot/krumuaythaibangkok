import { NextResponse } from "next/server";
import { db } from "@/lib/supabase";

export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  if (!b?.email || !b?.name) return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  const { error } = await db().from("waitlist").upsert(
    { email: String(b.email).toLowerCase().trim(), name: b.name, country: b.country || null, interest: b.interest || null, lang: b.lang || "en" },
    { onConflict: "email" },
  );
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
