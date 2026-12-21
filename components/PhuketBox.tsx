import Photo from "./Photo";
import type { Dict } from "@/lib/dict/en";
import { site } from "@/lib/site";

// The Phuket sister gym: deliberately a different look (solid gold, colour photo)
// so it reads as its own gym with its own website.
export default function PhuketBox({ t }: { t: Dict }) {
  const p = t.phuketBox;
  return (
    <section className="phuket-wrap">
      <div className="wrap">
        <a className="phuket" href={site.phuket} target="_blank" rel="noopener">
          <Photo slot="phuket" color className="phuket-photo" />
          <div className="phuket-txt">
            <p className="phuket-kicker">{p.kicker}</p>
            <h2>{p.title}</h2>
            <p className="phuket-body">{p.body}</p>
            <span className="phuket-url">krumuaythaiphuket.com <span aria-hidden>↗</span></span>
            <span className="btn btn-dark">{p.cta} ↗</span>
            <p className="phuket-note">{p.note}</p>
          </div>
        </a>
      </div>
    </section>
  );
}
