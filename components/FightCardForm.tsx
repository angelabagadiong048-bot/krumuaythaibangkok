"use client";
import { useState } from "react";
import type { Dict } from "@/lib/dict/en";
import type { Locale } from "@/lib/i18n";

// Fight Week Base request: the fight card is checked by staff before payment.
export default function FightCardForm({ t, lang }: { t: Dict; lang: Locale }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const fd = new FormData(e.currentTarget);
    fd.set("lang", lang);
    const res = await fetch("/api/fight-request", { method: "POST", body: fd }).catch(() => null);
    setState(res?.ok ? "done" : "error");
  }
  if (state === "done") return <p className="form-msg">{t.form.fightThanks}</p>;
  return (
    <form className="form" onSubmit={submit}>
      <div className="row">
        <label>{t.form.name}<input name="name" required /></label>
        <label>{t.form.email}<input name="email" type="email" required /></label>
      </div>
      <div className="row">
        <label>{t.form.phone}<input name="phone" required /></label>
        <label>{t.form.event}<input name="event" required /></label>
      </div>
      <div className="row">
        <label>{t.form.venue}<input name="venue" required /></label>
        <label>{t.form.fightDate}<input name="fight_date" type="date" required /></label>
      </div>
      <div className="row">
        <label>{t.form.arrival}<input name="arrival" type="date" required /></label>
        <label>{t.form.nights}<input name="nights" type="number" min={1} max={7} defaultValue={3} required /></label>
      </div>
      <label>{t.form.card}<input name="card" type="file" accept="image/*,application/pdf" required /></label>
      <label className="check"><input type="checkbox" name="promote" defaultChecked /> {t.form.promote}</label>
      <button className="btn btn-gold" disabled={state === "sending"}>{state === "sending" ? t.form.sending : t.form.submitFight}</button>
      {state === "error" && <p className="form-msg">{t.form.error}</p>}
    </form>
  );
}
