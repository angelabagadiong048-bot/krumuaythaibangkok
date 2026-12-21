import { db } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function GET() {
  const { data } = await db().from("waitlist").select("*").order("created_at");
  const rows = [["name", "email", "country", "interest", "lang", "joined"], ...(data || []).map((r) => [r.name, r.email, r.country, r.interest, r.lang, r.created_at])];
  const csv = rows.map((r) => r.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
  return new Response(csv, { headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": "attachment; filename=waitlist.csv" } });
}
