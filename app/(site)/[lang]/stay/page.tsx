import Link from "next/link";
import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import Photo from "@/components/Photo";
import PriceList from "@/components/PriceList";
import { byGroup } from "@/lib/products";
import { href } from "@/lib/i18n";
import { load, type PageProps } from "@/lib/page";
import type { PhotoSlot } from "@/lib/photos";

export const metadata: Metadata = { title: "Stay & Train" };

export default async function Stay({ params }: PageProps) {
  const { lang, t } = await load(params);
  const s = t.stay;
  const slots: PhotoSlot[] = ["dorm", "twin", "private"];
  return (
    <>
      <PageHead kicker={s.kicker} title={s.title} sub={s.sub} slot="stay" />
      <section className="section paper">
        <div className="wrap">
          <div className="cards three">
            {s.rooms.map((r, i) => (
              <div key={r.title} className="card">
                <Photo slot={slots[i]} color concept={s.concept} />
                <h3>{r.title}</h3>
                <p>{r.body}</p>
              </div>
            ))}
          </div>
          <p className="note-line">{s.roomsNote}</p>
        </div>
      </section>
      <section className="duo">
        <Photo slot="messhall" color concept={s.concept} className="duo-img"><span className="duo-cap">{s.messHall}</span></Photo>
        <Photo slot="garden" color concept={s.concept} className="duo-img"><span className="duo-cap">{s.garden}</span></Photo>
      </section>
      <section className="section">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div>
            <h2><span className="mark">{s.pricesTitle}</span></h2>
            <p className="muted mt-2">{t.common.draftPrices}</p>
            <h3 className="mt-3">{s.facilitiesTitle}</h3>
            <ul className="ticks">{s.facilities.map((x) => <li key={x}>{x}</li>)}</ul>
            <Link className="btn btn-light mt-3" href={href(lang, "/book")}>{s.cta}</Link>
          </div>
          <div>
            <PriceList items={byGroup("stay")} lang={lang} />
            <p className="note-line">{t.book.depositNote} {t.common.noFees}.</p>
          </div>
        </div>
      </section>
    </>
  );
}
