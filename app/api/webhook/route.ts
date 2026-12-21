import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { stripe } from "@/lib/stripe";
import { db } from "@/lib/supabase";
import { sendEmail, staffEmail } from "@/lib/email";
import { byId, baht } from "@/lib/products";

// Stripe calls this after a payment. It records the booking and sends emails.
export async function POST(req: Request) {
  const body = await req.text();
  const sig = req.headers.get("stripe-signature") || "";
  let event: Stripe.Event;
  try {
    event = stripe().webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET || "");
  } catch {
    return NextResponse.json({ error: "Bad signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
    const s = event.data.object as Stripe.Checkout.Session;
    if (s.payment_status !== "paid") return NextResponse.json({ ok: true }); // PromptPay pending
    const m = s.metadata || {};
    const p = byId(m.productId || "");
    const email = s.customer_details?.email || "";
    const name = s.customer_details?.name || "";
    await db().from("bookings").upsert({
      stripe_session: s.id,
      product_id: m.productId,
      fight_request_id: m.fightRequestId || null,
      name, email,
      phone: s.customer_details?.phone || null,
      amount_paid: (s.amount_total || 0) / 100,
      full_price: Number(m.fullPrice || 0),
      is_deposit: m.deposit === "true",
      lang: m.lang || "en",
    }, { onConflict: "stripe_session" });
    if (m.fightRequestId) await db().from("fight_requests").update({ status: "paid" }).eq("id", m.fightRequestId);

    const th = m.lang === "th";
    const item = p ? p.name[th ? "th" : "en"] : m.productId;
    await sendEmail(email, th ? "ยืนยันการจอง — ครูมวยไทย กรุงเทพฯ" : "Your booking — Kru Muay Thai Bangkok",
      th
        ? `สวัสดีคุณ ${name}\n\nเราได้รับการชำระเงิน ${baht((s.amount_total || 0) / 100)} สำหรับ ${item} แล้ว\nทีมงานจะติดต่อทาง LINE/WhatsApp เพื่อยืนยันวันเข้าพักและการเดินทาง\n\nครูมวยไทย กรุงเทพฯ`
        : `Hi ${name},\n\nWe've received ${baht((s.amount_total || 0) / 100)} for ${item}.\nWe'll message you on WhatsApp to confirm your dates and how to get here.\n\nKru Muay Thai Bangkok`);
    await sendEmail(staffEmail(), `New booking: ${item}`, `${name} <${email}> paid ${baht((s.amount_total || 0) / 100)} for ${item}.`);
  }
  return NextResponse.json({ ok: true });
}
