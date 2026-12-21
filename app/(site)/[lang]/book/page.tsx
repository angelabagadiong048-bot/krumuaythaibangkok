import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import WaitlistForm from "@/components/WaitlistForm";
import CheckoutButton from "@/components/CheckoutButton";
import Price from "@/components/Price";
import { byGroup, DEPOSIT_THRESHOLD, salePrice, baht, type Product } from "@/lib/products";
import { href } from "@/lib/i18n";
import { load, type PageProps } from "@/lib/page";

export const metadata: Metadata = { title: "Book" };

export default async function Book({ params }: PageProps) {
  const { lang, t } = await load(params);
  const b = t.book;
  const online = (p: Product) => !p.needsApproval && p.id !== "thai-team";
  const groups: [string, Product[]][] = [
    [t.nav.fight, byGroup("fight").filter(online)],
    [t.nav.stay, byGroup("stay")],
    [t.nav.train, byGroup("train")],
  ];
  return (
    <>
      <PageHead title={b.title} sub={b.sub} slot="bags" />
      {groups.map(([title, items], gi) => (
        <section key={title} className={`section ${gi % 2 === 0 ? "paper" : ""}`}>
          <div className="wrap">
            <h2><span className="mark">{title}</span></h2>
            <div className="cards three mt-3">
              {items.map((p) => (
                <div key={p.id} className="card">
                  {p.launchPrice != null && <span className="launch-tag" style={{ marginLeft: 0, alignSelf: "flex-start" }}>{lang === "th" ? "ราคาเปิดตัว" : "Launch rate"}</span>}
                  <h3>{p.name[lang]}</h3>
                  <p style={{ opacity: 1 }}><b style={{ fontFamily: "Anton", fontSize: "2.4rem", fontWeight: 400 }}><Price p={p} /></b></p>
                  <p className="small">{p.unit[lang]}{p.note ? ` · ${p.note[lang]}` : ""}</p>
                  <div className="btns mt-1" style={{ marginTop: "auto", paddingTop: 12 }}>
                    {p.allowDeposit && salePrice(p) > DEPOSIT_THRESHOLD ? (
                      <>
                        <CheckoutButton productId={p.id} lang={lang} label={t.form.payFull} className={gi % 2 === 0 ? "btn btn-dark" : "btn btn-light"} />
                        <CheckoutButton productId={p.id} lang={lang} deposit label={t.form.payDeposit} className="btn btn-line" />
                      </>
                    ) : (
                      <CheckoutButton productId={p.id} lang={lang} label={`${t.form.pay} ${baht(salePrice(p))}`} className={gi % 2 === 0 ? "btn btn-dark" : "btn btn-light"} />
                    )}
                  </div>
                </div>
              ))}
            </div>
            {gi === 0 && <p className="note-line">{lang === "th" ? "มีไฟต์แล้ว? จอง Fight Week Base ได้ที่" : "Already have a fight? Book Fight Week Base on the"} <a href={href(lang, "/fight#fight-card")}>{t.nav.fight}</a>.</p>}
            <p className="note-line">{b.payNote} {t.common.noFees}. {b.depositNote}</p>
          </div>
        </section>
      ))}
      <section className="section dark">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div><h2><span className="mark">{b.waitTitle}</span></h2><p className="lead mt-2">{b.waitBody}</p></div>
          <div className="box"><WaitlistForm t={t} lang={lang} /></div>
        </div>
      </section>
    </>
  );
}
