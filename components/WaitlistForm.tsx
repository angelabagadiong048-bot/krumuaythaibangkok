"use client";
import { useState } from "react";
import type { Dict } from "@/lib/dict/en";
import type { Locale } from "@/lib/i18n";

export default function WaitlistForm({ t, lang, interest = "fight" }: { t: Dict; lang: Locale; interest?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const res = await fetch("/api/waitlist", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...data, lang }) }).catch(() => null);
    setState(res?.ok ? "done" : "error");
  }
  if (state === "done") return <p className="form-msg">{t.form.thanks}</p>;
  return (
    <form className="form" onSubmit={submit}>
      <div className="row">
        <label>{t.form.name}<input name="name" required autoComplete="name" /></label>
        <label>{t.form.email}<input name="email" type="email" required autoComplete="email" /></label>
      </div>
      <div className="row">
        <label>{t.form.country}<input name="country" autoComplete="country-name" /></label>
        <label>{t.form.interest}
          <select name="interest" defaultValue={interest}>
            {Object.entries(t.form.interests).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </label>
      </div>
      <button className="btn btn-gold" disabled={state === "sending"}>{state === "sending" ? t.form.sending : t.form.submit}</button>
      {state === "error" && <p className="form-msg">{t.form.error}</p>}
    </form>
  );
}
