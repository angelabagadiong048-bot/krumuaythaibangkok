import type { Product } from "@/lib/products";
import type { Locale } from "@/lib/i18n";
import Price from "./Price";

export default function PriceList({ items, lang }: { items: Product[]; lang: Locale }) {
  return (
    <table className="prices">
      <tbody>
        {items.map((p) => (
          <tr key={p.id} className={p.launchPrice ? "hl" : ""}>
            <td>
              <span className="name">{p.name[lang]}</span>
              {p.launchPrice != null && <span className="launch-tag">{lang === "th" ? "ราคาเปิดตัว" : "Launch rate"}</span>}
              <span className="unit">{p.unit[lang]}{p.note ? ` · ${p.note[lang]}` : ""}</span>
            </td>
            <td className="amt"><Price p={p} /></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
