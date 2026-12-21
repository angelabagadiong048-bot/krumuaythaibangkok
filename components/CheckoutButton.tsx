"use client";
import { useState } from "react";
import type { Locale } from "@/lib/i18n";

// Sends the guest to Stripe Checkout for one product.
export default function CheckoutButton({ productId, lang, label, deposit = false, className = "btn btn-gold" }:
  { productId: string; lang: Locale; label: string; deposit?: boolean; className?: string }) {
  const [busy, setBusy] = useState(false);
  async function go() {
    setBusy(true);
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ productId, lang, deposit }),
    }).catch(() => null);
    const json = res?.ok ? await res.json() : null;
    if (json?.url) window.location.href = json.url;
    else { setBusy(false); alert(lang === "th" ? "ระบบชำระเงินยังไม่พร้อม กรุณาติดต่อเราทาง LINE" : "Payments aren't switched on yet. Please message us on WhatsApp."); }
  }
  return <button className={className} onClick={go} disabled={busy}>{busy ? "…" : label}</button>;
}
