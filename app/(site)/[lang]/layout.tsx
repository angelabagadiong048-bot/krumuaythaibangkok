import "../../globals.css";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RoyalHomage from "@/components/RoyalHomage";
import { getDict, isLocale, locales } from "@/lib/i18n";
import { mourning } from "@/lib/royal";
import { site } from "@/lib/site";

export const generateStaticParams = () => locales.map((lang) => ({ lang }));

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDict(lang);
  return {
    metadataBase: new URL(site.url),
    title: { default: t.meta.title, template: "%s · Kru Muay Thai Bangkok" },
    description: t.meta.description,
    icons: { icon: "/icon.png", apple: "/apple-touch-icon.png" },
    openGraph: { title: t.meta.title, description: t.meta.description, images: ["/crest.webp"], locale: lang === "th" ? "th_TH" : "en_US" },
    alternates: { languages: { en: "/", th: "/th" } },
  };
}

export default async function Layout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDict(lang);
  return (
    <html lang={lang}>
      <body className={mourning ? "mourning" : undefined}>
        <a className="skip" href="#main">Skip to content</a>
        <RoyalHomage lang={lang} />
        <Header lang={lang} t={t} />
        <main id="main">{children}</main>
        <Footer lang={lang} t={t} />
      </body>
    </html>
  );
}
