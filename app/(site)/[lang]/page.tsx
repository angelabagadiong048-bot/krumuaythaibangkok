import Link from "next/link";
import { href } from "@/lib/i18n";
import { load, type PageProps } from "@/lib/page";
import { site } from "@/lib/site";
import Photo from "@/components/Photo";
import PhuketBox from "@/components/PhuketBox";
import Price from "@/components/Price";
import { byId } from "@/lib/products";
import WaitlistForm from "@/components/WaitlistForm";
import type { PhotoSlot } from "@/lib/photos";

export default async function Home({ params }: PageProps) {
  const { lang, t } = await load(params);
  const h = t.home;
  const tileSlots: PhotoSlot[] = ["fight", "stay", "train"];
  return (
    <>
      <Photo slot="hero" color className="hero hero-color">
        <div className="wash" />
        <div className="wrap">
          <span className="badge-line">{h.kicker}</span>
          <h1><span>{h.h1a}</span><span>{h.h1b}</span><span>{h.h1c}</span></h1>
          <p className="lead">{h.sub}</p>
          <div className="btns">
            <Link className="btn btn-light" href={href(lang, "/fight")}>{h.ctaPrimary}</Link>
            <a className="btn btn-line" href="#launch">{h.ctaSecondary}</a>
          </div>
        </div>
        <div className="grad-bar" />
      </Photo>

      <section className="section paper center">
        <div className="wrap">
          <h2><span className="mark">{h.pathsTitle}</span></h2>
          <p className="lead narrow mt-2">{h.sub}</p>
          <div className="tiles">
            {h.paths.map((p, i) => (
              <Photo key={p.href} slot={tileSlots[i]} tint={i === 0} className="tile" href={href(lang, p.href)}>
                <h3>{p.tag}</h3>
                <p className="tile-sub">{p.body}</p>
                <span className="btn btn-dark">{t.common.learnMore}</span>
              </Photo>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <p className="kicker">{h.heroOffer.tag}</p>
            <h2><span className="mark">{h.heroOffer.title}</span></h2>
            <p className="lead mt-2">{h.heroOffer.body}</p>
            <ul className="ticks">{h.heroOffer.points.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div className="box">
            <p className="kicker">{t.common.from}</p>
            <div className="offer-price">฿15,000</div>
            <p className="muted mt-1">{lang === "th" ? "4 สัปดาห์ รวมไฟต์" : "4 weeks, fight included"}</p>
            <Link className="btn btn-light mt-1" href={href(lang, "/fight")}>{h.heroOffer.cta}</Link>
            <p className="note-line">{t.common.noFees}</p>
          </div>
        </div>
      </section>

      <Photo slot="wai" className="strip" />

      <section className="section dark">
        <div className="wrap split">
          <div>
            <p className="kicker">{h.story.kicker}</p>
            <h2><span className="mark">{h.story.title}</span></h2>
          </div>
          <div>
            <p className="lead" style={{ fontSize: "1.2rem" }}>{h.story.body}</p>
            <Link className="btn btn-line mt-1" href={href(lang, "/about")}>{h.story.cta}</Link>
          </div>
        </div>
      </section>

      <section className="section paper" id="launch">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div>
            <p className="kicker" style={{ color: "var(--maroon)" }}>{h.founding.kicker}</p>
            <h2><span className="mark">{h.founding.title}</span></h2>
            <p className="lead mt-2">{h.founding.body}</p>
            <div className="offer-price mt-2"><Price p={byId("dorm-month")!} /></div>
            <p className="muted">{byId("dorm-month")!.unit[lang]}</p>
            <Link className="btn btn-dark mt-1" href={href(lang, "/book")}>{h.founding.cta}</Link>
          </div>
          <div className="box">
            <h3>{t.book.waitTitle}</h3>
            <p className="muted mt-1">{t.book.waitBody}</p>
            <WaitlistForm t={t} lang={lang} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2><span className="mark">{h.soon.title}</span></h2>
          <div className="cards mt-3">
            {h.soon.items.map((s, i) => {
              const body = (<><span className="tag">{t.common.comingSoon}</span><h3>{s.title}</h3><p>{s.body}</p>{s.href && <span className="arrow">{t.common.learnMore} →</span>}</>);
              return s.href
                ? <Link key={i} className="card" href={href(lang, s.href)}>{body}</Link>
                : <div key={i} className="card">{body}</div>;
            })}
          </div>
        </div>
      </section>

      <PhuketBox t={t} />

      <section className="section dark">
        <div className="wrap split">
          <div>
            <p className="kicker">{t.nav.contact}</p>
            <h2><span className="mark">{h.location.title}</span></h2>
            <p className="lead mt-2">{h.location.body}</p>
            <div className="btns mt-1">
              <a className="btn btn-light" href={site.maps}>{h.location.cta}</a>
            </div>
          </div>
          <iframe className="map" src={site.mapsEmbed} loading="lazy" title="Map" />
        </div>
      </section>
    </>
  );
}
