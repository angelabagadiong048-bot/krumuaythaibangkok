import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import { load, type PageProps } from "@/lib/page";

export const metadata: Metadata = { title: "FAQ" };

export default async function Faq({ params }: PageProps) {
  const { t } = await load(params);
  return (
    <>
      <PageHead title={t.faq.title} slot="bags" />
      <section className="section paper">
        <div className="wrap faq" style={{ maxWidth: 900 }}>
          {t.faq.items.map((x) => <details key={x.q}><summary>{x.q}</summary><p>{x.a}</p></details>)}
        </div>
      </section>
    </>
  );
}
