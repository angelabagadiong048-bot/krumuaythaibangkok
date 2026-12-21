import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import WaitlistForm from "@/components/WaitlistForm";
import { load, type PageProps } from "@/lib/page";

export const metadata: Metadata = { title: "Kru Master Program" };

export default async function Kru({ params }: PageProps) {
  const { lang, t } = await load(params);
  return (
    <>
      <PageHead kicker={t.kru.kicker} title={t.kru.title} sub={t.kru.sub} slot="kru" />
      <section className="section paper">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div>{t.kru.body.map((p) => <p key={p} className="lead">{p}</p>)}</div>
          <div className="box"><h3 style={{ marginBottom: 20 }}>{t.kru.cta}</h3><WaitlistForm t={t} lang={lang} interest="kru" /></div>
        </div>
      </section>
    </>
  );
}
