import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import PhuketBox from "@/components/PhuketBox";
import Photo from "@/components/Photo";
import { load, type PageProps } from "@/lib/page";
import type { PhotoSlot } from "@/lib/photos";

export const metadata: Metadata = { title: "Our story" };

export default async function About({ params }: PageProps) {
  const { t } = await load(params);
  const a = t.about;
  const slots: PhotoSlot[] = ["wai", "ring", "fight"];
  return (
    <>
      <PageHead kicker={a.kicker} title={a.title} slot="wai" />
      {a.beats.map((b, i) => (
        <section key={b.title} className={`beat ${i === 1 ? "paper" : ""}`} style={i === 1 ? undefined : { background: "var(--ink)" }}>
          <Photo slot={slots[i]} tint={i === 1} />
          <div className="txt">
            <span className="no">0{i + 1}</span>
            <h2><span className="mark">{b.title}</span></h2>
            <p>{b.body}</p>
          </div>
        </section>
      ))}
      <section className="section paper">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div><h2><span className="mark">{a.familyTitle}</span></h2><p className="lead mt-2">{a.family}</p></div>
          <div><h2><span className="mark">{a.teamTitle}</span></h2><p className="lead mt-2">{a.team}</p></div>
        </div>
      </section>
      <PhuketBox t={t} />
    </>
  );
}
