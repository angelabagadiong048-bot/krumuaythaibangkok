import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import PhuketBox from "@/components/PhuketBox";
import { load, type PageProps } from "@/lib/page";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = { title: "Contact" };

export default async function Contact({ params }: PageProps) {
  const { t } = await load(params);
  const c = t.contact;
  return (
    <>
      <PageHead title={c.title} sub={c.sub} slot="corner" />
      <section className="section dark">
        <div className="wrap split">
          <div>
            <h2><span className="mark">{t.home.location.title}</span></h2>
            <p className="lead mt-2">{c.address}</p>
            <div className="btns mt-2">
              <a className="btn btn-light" href={waLink("Hi Kru Muay Thai Bangkok!")}>{c.whatsapp}</a>
              <a className="btn btn-line" href={site.line}>{c.line}</a>
              <a className="btn btn-line" href={`mailto:${site.email}`}>{c.email}</a>
              <a className="btn btn-line" href={site.maps}>{c.map}</a>
            </div>
          </div>
          <iframe className="map" src={site.mapsEmbed} loading="lazy" title="Map" />
        </div>
      </section>
      <PhuketBox t={t} />
    </>
  );
}
