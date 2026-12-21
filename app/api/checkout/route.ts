import { NextResponse } from "next/server";
import { byId, chargeAmount } from "@/lib/products";
import { stripe } from "@/lib/stripe";
import { site } from "@/lib/site";

// Creates a Stripe Checkout page for one product and returns its URL.
export async function POST(req: Request) {
  const { productId, lang = "en", deposit = false } = await req.json().catch(() => ({}));
  const p = byId(productId);
  if (!p || p.needsApproval || p.id === "thai-team") return NextResponse.json({ error: "Not bookable online" }, { status: 400 });
  if (!site.bookingLive && !p.prelaunch) return NextResponse.json({ error: "Opens with the gym" }, { status: 400 });

  const amount = chargeAmount(p, deposit);
  const isDeposit = amount !== p.price;
  const base = site.url.replace(/\/$/, "") + (lang === "th" ? "/th" : "");
  try {
    const session = await stripe().checkout.sessions.create({
      mode: "payment",
      line_items: [{
        quantity: 1,
        price_data: {
          currency: "thb",
          unit_amount: amount * 100, // satang
          product_data: { name: p.name[lang as "en" | "th"] + (isDeposit ? " — 30% deposit" : "") },
        },
      }],
      metadata: { productId: p.id, deposit: String(isDeposit), fullPrice: String(p.price), lang },
      phone_number_collection: { enabled: true },
      success_url: `${base}/book/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${base}/book`,
      locale: lang === "th" ? "th" : "en",
    });
    return NextResponse.json({ url: session.url });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Payments unavailable" }, { status: 503 });
  }
}
