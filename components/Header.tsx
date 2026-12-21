"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Dict } from "@/lib/dict/en";
import { href, type Locale } from "@/lib/i18n";

export default function Header({ lang, t }: { lang: Locale; t: Dict }) {
  const [open, setOpen] = useState(false);
  const path = usePathname() || "/";
  const bare = path.startsWith("/th") ? path.slice(3) || "/" : path;
  const items: [string, string][] = [
    ["/fight", t.nav.fight], ["/stay", t.nav.stay], ["/train", t.nav.train],
    ["/kru-program", t.nav.kru], ["/about", t.nav.about], ["/faq", t.nav.faq], ["/contact", t.nav.contact],
  ];
  return (
    <header className="site-header">
      <div className="bar">
        <Link className="brand" href={href(lang, "/")} aria-label="Kru Muay Thai Bangkok">
          <img src="/crest-96.png" alt="" width={44} height={44} />
          <span className="brand-txt"><b>KRU MUAY THAI</b><small>Bangkok</small></span>
        </Link>
        <div className="lang" aria-label="Language">
          <Link href={href("en", bare)} aria-current={lang === "en"}>EN</Link>
          <Link href={href("th", bare)} aria-current={lang === "th"}>ไทย</Link>
        </div>
        <button className="menu-btn" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu">
          <span className="word">MENU</span><span className="ico"><i /><i /><i /></span>
        </button>
      </div>
      <nav id="menu" className={`menu-panel ${open ? "open" : ""}`} onClick={() => setOpen(false)}>
        {items.map(([p, label]) => (
          <Link key={p} className="main" href={href(lang, p)} aria-current={bare === p ? "page" : undefined}>{label}</Link>
        ))}
        <div className="sub">
          <Link href={href(lang, "/fighters")}>{t.nav.fighters}</Link>
          <a href="https://krumuaythaiphuket.com">Phuket</a>
        </div>
        <Link className="btn btn-light" href={href(lang, "/book")}>{t.nav.book}</Link>
      </nav>
    </header>
  );
}
