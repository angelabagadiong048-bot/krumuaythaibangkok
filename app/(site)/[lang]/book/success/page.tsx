import PageHead from "@/components/PageHead";
import { load, type PageProps } from "@/lib/page";

export default async function Success({ params }: PageProps) {
  const { t } = await load(params);
  return <PageHead kicker="✓" title={t.success.title} sub={t.success.body} slot="wai" />;
}
