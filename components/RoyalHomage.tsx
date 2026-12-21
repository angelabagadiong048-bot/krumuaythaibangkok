"use client";
import { useEffect, useState } from "react";
import { activeOccasion, occasions, signature, type Occasion } from "@/lib/royal";
import type { Locale } from "@/lib/i18n";

// Full-screen homage page on royal occasions. Shown once per visitor per day.
export default function RoyalHomage({ lang }: { lang: Locale }) {
  const [occ, setOcc] = useState<Occasion | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const preview = params.get("royal"); // ?royal=king-rama-x to preview a specific one
    const o = preview
      ? occasions.find((x) => x.id === preview) ?? null
      : activeOccasion();
    if (!o) return;
    const key = `royal-${o.id}-${new Date().toDateString()}`;
    try {
      if (!preview && localStorage.getItem(key)) return;
      localStorage.setItem(key, "1");
    } catch {}
    setOcc(o);
  }, []);

  if (!occ) return null;
  return (
    <div className="royal" role="dialog" aria-modal="true" aria-label={occ.title.en}>
      <div className="royal-card">
        <div className="royal-ribbon" style={{ background: occ.accent }} />
        {occ.portrait && <img className="royal-portrait" src={`/royal/${occ.id}.jpg`} alt="" />}
        <h2>{occ.title.th}</h2>
        <p className="en-title">{occ.title.en}</p>
        <p className="line">{occ.line.th}</p>
        <p className="en">{occ.line.en}</p>
        <p className="sign">{signature.th}</p>
        <button className="btn btn-gold" onClick={() => setOcc(null)} autoFocus>
          {lang === "th" ? "เข้าสู่เว็บไซต์" : "Enter site"}
        </button>
      </div>
    </div>
  );
}
