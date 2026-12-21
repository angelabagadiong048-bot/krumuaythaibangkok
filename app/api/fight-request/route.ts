import { NextResponse } from "next/server";
import { db } from "@/lib/supabase";
import { sendEmail, staffEmail } from "@/lib/email";

// Fight Week Base request: stores the fight card and tells staff to check it.
export async function POST(req: Request) {
  const f = await req.formData();
  const card = f.get("card");
  if (!(card instanceof File) || card.size === 0) return NextResponse.json({ error: "Fight card required" }, { status: 400 });
  if (card.size > 10 * 1024 * 1024) return NextResponse.json({ error: "File too large" }, { status: 400 });

  const ext = (card.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
  const path = `${Date.now()}-${crypto.randomUUID()}.${ext}`;
  const up = await db().storage.from("fight-cards").upload(path, card, { contentType: card.type });
  if (up.error) return NextResponse.json({ error: up.error.message }, { status: 500 });

  const row = {
    name: String(f.get("name") || ""), email: String(f.get("email") || ""), phone: String(f.get("phone") || ""),
    event: String(f.get("event") || ""), venue: String(f.get("venue") || ""),
    fight_date: String(f.get("fight_date") || ""), arrival: String(f.get("arrival") || ""),
    nights: Number(f.get("nights") || 1), promote: f.get("promote") === "on",
    card_path: path, lang: String(f.get("lang") || "en"), status: "pending",
  };
  const { error } = await db().from("fight_requests").insert(row);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  await sendEmail(staffEmail(), `Fight card to check: ${row.name} — ${row.event}`,
    `${row.name} (${row.email}, ${row.phone})\n${row.event} at ${row.venue} on ${row.fight_date}\nArriving ${row.arrival}, ${row.nights} nights. Promotion agreement: ${row.promote ? "yes" : "no"}.\n\nApprove or reject in the admin: /admin`);
  return NextResponse.json({ ok: true });
}
