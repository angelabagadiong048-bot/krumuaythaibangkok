import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import WaitlistForm from "@/components/WaitlistForm";
import CheckoutButton from "@/components/CheckoutButton";
import PriceList from "@/components/PriceList";
import { baht, byGroup, DEPOSIT_THRESHOLD, products } from "@/lib/products";
import { load, type PageProps } from "@/lib/page";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Book" };

export default async function Book({ params }: PageProps) {
  const { lang, t } = await load(params);
  const b = t.book;
  const bookable = site.bookingLive
    ? products.filter((p) => p.group !== "founding" && !p.needsApproval && p.id !== "thai-team")
    : byGroup("founding");
  return (
    <>
      <PageHead title={b.title} sub={site.bookingLive ? undefined : b.sub} slot="bags" />
      <section className="section paper">
        <div className="wrap">
          <h2><span className="mark">{site.bookingLive ? b.title : b.preTitle}</span></h2>
          <div className="cards mt-3">
            {bookable.map((p) => (
              <div key={p.id} className="card">
                <span className="tag">{t.home.founding.kicker}</span>
                <h3>{p.name[lang]}</h3>
                <p><b style={{ fontFamily: "Anton", fontSize: "2.6rem" }}>{baht(p.price)}</b> <span className="muted">{p.unit[lang]}</span></p>
                {p.note && <p className="small">{p.note[lang]}</p>}
                <div className="btns mt-1">
                  {p.allowDeposit && p.price > DEPOSIT_THRESHOLD ? (
                    <>
                      <CheckoutButton productId={p.id} lang={lang} label={t.form.payFull} className="btn btn-dark" />
                      <CheckoutButton productId={p.id} lang={lang} deposit label={t.form.payDeposit} className="btn btn-line" />
                    </>
                  ) : (
                    <CheckoutButton productId={p.id} lang={lang} label={`${t.form.pay} ${baht(p.price)}`} className="btn btn-dark" />
                  )}
                </div>
              </div>
            ))}
          </div>
          <p className="note-line">{b.payNote} {t.common.noFees}.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div className="box">
            <h3 style={{ marginBottom: 6 }}>{b.waitTitle}</h3>
            <p className="muted">{b.waitBody}</p>
            <WaitlistForm t={t} lang={lang} />
          </div>
          {!site.bookingLive && (
            <div>
              <h3>{b.laterTitle}</h3>
              <p className="muted mt-1">{b.laterBody}</p>
              <PriceList items={[...byGroup("stay").slice(2, 4), ...byGroup("train").slice(0, 2)]} lang={lang} />
            </div>
          )}
        </div>
      </section>
    </>
  );
}
