import { notFound } from "next/navigation";
import PageHead from "@/components/PageHead";
import { load } from "@/lib/page";
import { legal } from "@/lib/legal";

export const generateStaticParams = () => ["terms", "waiver", "privacy"].map((doc) => ({ doc }));

export default async function Legal({ params }: { params: Promise<{ lang: string; doc: string }> }) {
  const { lang } = await load(params);
  const { doc } = await params;
  const d = legal[doc as keyof typeof legal];
  if (!d) notFound();
  return (
    <>
      <PageHead title={d.title[lang]} sub={lang === "th" ? "ฉบับร่าง รอตรวจสอบทางกฎหมาย" : "Draft — to be reviewed by a Thai lawyer before launch."} />
      <section className="section paper">
        <div className="wrap" style={{ maxWidth: 820 }}>
          {d.body[lang].map((p) => <p key={p} className="muted">{p}</p>)}
        </div>
      </section>
    </>
  );
}
