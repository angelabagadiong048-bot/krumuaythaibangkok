import Link from "next/link";
import type { Dict } from "@/lib/dict/en";
import { href, type Locale } from "@/lib/i18n";
import { site, waLink } from "@/lib/site";

export default function Footer({ lang, t }: { lang: Locale; t: Dict }) {
  return (
    <>
      <div className="grad-bar" />
      <footer className="site-footer">
        <div className="wrap">
          <p className="footer-big">{t.footer.tagline}</p>
          <div className="footer-grid">
            <div>
              <img src="/crest-96.png" alt="Kru Muay Thai" width={80} height={80} />
              <p className="muted small mt-2">{t.common.opening}</p>
              <Link className="btn btn-light mt-1" href={href(lang, "/book")}>{t.nav.book}</Link>
            </div>
            <div>
              <h4>Kru Muay Thai</h4>
              <Link href={href(lang, "/fight")}>{t.nav.fight}</Link>
              <Link href={href(lang, "/stay")}>{t.nav.stay}</Link>
              <Link href={href(lang, "/train")}>{t.nav.train}</Link>
              <Link href={href(lang, "/kru-program")}>{t.nav.kru}</Link>
              <Link href={href(lang, "/fighters")}>{t.nav.fighters}</Link>
              <Link href={href(lang, "/about")}>{t.nav.about}</Link>
            </div>
            <div>
              <h4>{t.nav.contact}</h4>
              <a href={waLink("Hi Kru Muay Thai Bangkok!")}>WhatsApp</a>
              <a href={site.line}>LINE</a>
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <a href={site.instagram}>Instagram</a>
              <a href={site.tiktok}>TikTok</a>
              <a href={site.phuket}>{t.common.phuket} →</a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} {t.footer.rights}</span>
            <span>
              <Link href={href(lang, "/legal/terms")}>{t.footer.legal.terms}</Link> ·{" "}
              <Link href={href(lang, "/legal/waiver")}>{t.footer.legal.waiver}</Link> ·{" "}
              <Link href={href(lang, "/legal/privacy")}>{t.footer.legal.privacy}</Link>
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
