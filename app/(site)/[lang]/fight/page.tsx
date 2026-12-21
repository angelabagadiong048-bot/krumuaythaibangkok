import Link from "next/link";
import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import Photo from "@/components/Photo";
import FightCardForm from "@/components/FightCardForm";
import CheckoutButton from "@/components/CheckoutButton";
import { byId, baht } from "@/lib/products";
import { href } from "@/lib/i18n";
import { load, type PageProps } from "@/lib/page";
import { site } from "@/lib/site";
import type { PhotoSlot } from "@/lib/photos";

export const metadata: Metadata = { title: "Fight in Thailand" };

export default async function Fight({ params }: PageProps) {
  const { lang, t } = await load(params);
  const f = t.fight;
  const slots: PhotoSlot[] = ["knee", "corner", "wraps"];
  return (
    <>
      <PageHead kicker={f.kicker} title={f.title} sub={f.sub} slot="fight" />
      {f.programs.map((p, i) => (
        <section key={p.id} id={p.id} className={i === 1 ? "beat paper" : "beat"} style={i === 1 ? undefined : { background: "var(--ink)" }}>
          <Photo slot={slots[i]} tint={i === 0} />
          <div className="txt">
            <p className="kicker" style={i === 1 ? { color: "var(--maroon)" } : undefined}>{p.tag}</p>
            <h2><span className="mark">{p.title}</span></h2>
            <p>{p.body}</p>
            <ul className="ticks">{p.includes.map((x) => <li key={x}>{x}</li>)}</ul>
            <div className="mt-2" style={{ display: "flex", gap: 30, flexWrap: "wrap", alignItems: "end" }}>
              {p.priceIds.map((id) => {
                const prod = byId(id)!;
                return (
                  <div key={id}>
                    <div className="small" style={{ opacity: 0.7 }}>{prod.name[lang].split("—")[1]?.trim() || prod.unit[lang]}</div>
                    <div className="offer-price" style={{ fontSize: "3.6rem" }}>{baht(prod.price)}</div>
                    {prod.note && <div className="small" style={{ opacity: 0.7 }}>{prod.note[lang]}</div>}
                  </div>
                );
              })}
            </div>
            <div className="btns mt-2">
              {p.id === "first-fight" && (site.bookingLive
                ? <CheckoutButton productId="first-fight-dorm" lang={lang} label={f.ctaFirst} className="btn btn-light" />
                : <CheckoutButton productId="founding-first-fight" lang={lang} label={`${f.ctaFirst} · ฿3,000`} className="btn btn-light" />)}
              {p.id === "fight-week" && <a className="btn btn-dark" href="#fight-card">{f.ctaFightCard}</a>}
              {p.id === "get-a-fight" && <Link className="btn btn-light" href={href(lang, "/stay")}>{t.nav.stay} →</Link>}
            </div>
            <p className="note-line">{t.common.noFees}</p>
          </div>
        </section>
      ))}

      <section className="section" id="fight-card">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div>
            <h2><span className="mark">{f.rulesTitle}</span></h2>
            <ul className="ticks mt-2">{f.rules.map((r) => <li key={r}>{r}</li>)}</ul>
            <h3 className="mt-3">{f.venuesTitle}</h3>
            <div className="venues mt-1">
              <div><p className="kicker">Bangkok</p><ul className="ticks mt-0">{f.venues.bangkok.map((v) => <li key={v}>{v}</li>)}</ul></div>
              <div><p className="kicker">Phuket</p><ul className="ticks mt-0">{f.venues.phuket.map((v) => <li key={v}>{v}</li>)}</ul></div>
            </div>
            <p className="disclaimer">{f.disclaimer}</p>
          </div>
          <div className="box"><h3 style={{ marginBottom: 20 }}>{f.ctaFightCard}</h3><FightCardForm t={t} lang={lang} /></div>
        </div>
      </section>

      <section className="section-sm paper">
        <div className="wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
          <h3>{f.thai}</h3>
          <Link className="btn btn-dark" href={href(lang, "/fighters")}>{f.thaiCta} →</Link>
        </div>
      </section>
    </>
  );
}
