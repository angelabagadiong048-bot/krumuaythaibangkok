import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import { byId, baht } from "@/lib/products";
import { load, type PageProps } from "@/lib/page";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Thai fighters & gyms" };

export default async function Fighters({ params }: PageProps) {
  const { lang, t } = await load(params);
  const f = t.fighters;
  const rate = byId("thai-team")!;
  return (
    <>
      <PageHead kicker={f.kicker} title={f.title} sub={f.sub} slot="knee" />
      <section className="section paper">
        <div className="wrap split">
          <ul className="ticks" style={{ fontSize: "1.2rem" }}>{f.points.map((x) => <li key={x}>{x}</li>)}</ul>
          <div className="box">
            <p className="kicker" style={{ color: "var(--maroon)" }}>{f.rateTitle}</p>
            <div className="offer-price">{baht(rate.price)}</div>
            <p className="muted mt-1">{rate.unit[lang]}</p>
            <p>{f.rateBody}</p>
            <a className="btn btn-dark" href={site.line}>{f.cta}</a>
          </div>
        </div>
      </section>
    </>
  );
}
