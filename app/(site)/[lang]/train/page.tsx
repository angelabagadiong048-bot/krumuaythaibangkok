import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import PhuketBox from "@/components/PhuketBox";
import Photo from "@/components/Photo";
import PriceList from "@/components/PriceList";
import { byGroup } from "@/lib/products";
import { load, type PageProps } from "@/lib/page";

export const metadata: Metadata = { title: "Train" };

export default async function Train({ params }: PageProps) {
  const { lang, t } = await load(params);
  const s = t.train;
  return (
    <>
      <PageHead kicker={s.kicker} title={s.title} sub={s.sub} slot="train" />
      <section className="section paper">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div>
            <h2><span className="mark">{s.scheduleTitle}</span></h2>
            <p className="lead mt-2">{s.schedule}</p>
            <ol className="ticks mt-2">{s.session.map((x) => <li key={x}>{x}</li>)}</ol>
          </div>
          <div>
            <h2><span className="mark">{s.pricesTitle}</span></h2>
            <p className="muted mt-2">{t.common.draftPrices}</p>
            <PriceList items={byGroup("train")} lang={lang} />
            <p className="note-line">{s.gear}</p>
          </div>
        </div>
      </section>
      <Photo slot="rope" className="strip" />
      <PhuketBox t={t} />
    </>
  );
}
