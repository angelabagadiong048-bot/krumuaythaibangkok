"use server";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/supabase";
import { stripe } from "@/lib/stripe";
import { sendEmail } from "@/lib/email";
import { baht } from "@/lib/products";
import { site } from "@/lib/site";

// Approve a fight card: create a payment link and email it to the fighter.
export async function approveFight(id: string) {
  const { data: r } = await db().from("fight_requests").select("*").eq("id", id).single();
  if (!r) return;
  const perDay = r.promote ? 600 : 900;
  const days = Number(r.nights) + 1; // nights before the fight + 1 night after
  const amount = perDay * days;
  const th = r.lang === "th";
  const base = site.url.replace(/\/$/, "") + (th ? "/th" : "");
  const session = await stripe().checkout.sessions.create({
    mode: "payment",
    customer_email: r.email,
    line_items: [{ quantity: 1, price_data: { currency: "thb", unit_amount: amount * 100,
      product_data: { name: `Fight Week Base — ${days} days (${r.event})` } } }],
    metadata: { productId: "fight-week-base", fightRequestId: r.id, deposit: "false", fullPrice: String(amount), lang: r.lang },
    success_url: `${base}/book/success`,
    cancel_url: `${base}/fight`,
    expires_at: Math.floor(Date.now() / 1000) + 23 * 3600,
  });
  await db().from("fight_requests").update({ status: "approved", payment_url: session.url, amount }).eq("id", id);
  await sendEmail(r.email, th ? "ไฟต์ของคุณได้รับการยืนยันแล้ว — ชำระเงิน" : "Your fight is confirmed — complete your booking",
    th
      ? `สวัสดีคุณ ${r.name}\n\nเรายืนยันไฟต์ ${r.event} แล้ว Fight Week Base ${days} วัน ราคา ${baht(amount)}\nชำระเงินที่นี่ (ลิงก์ใช้ได้ 23 ชั่วโมง): ${session.url}\n\nครูมวยไทย กรุงเทพฯ`
      : `Hi ${r.name},\n\nWe've confirmed your fight at ${r.event}. Fight Week Base, ${days} days: ${baht(amount)}.\nPay here (link valid for 23 hours): ${session.url}\n\nKru Muay Thai Bangkok`);
  revalidatePath("/admin");
}

export async function rejectFight(id: string, formData: FormData) {
  const reason = String(formData.get("reason") || "We couldn't confirm the fight with the promoter.");
  const { data: r } = await db().from("fight_requests").select("*").eq("id", id).single();
  if (!r) return;
  await db().from("fight_requests").update({ status: "rejected", note: reason }).eq("id", id);
  await sendEmail(r.email, "About your Fight Week Base request",
    `Hi ${r.name},\n\n${reason}\nYou can still book at the standard rate. Message us on WhatsApp and we'll sort it out.\n\nKru Muay Thai Bangkok`);
  revalidatePath("/admin");
}
