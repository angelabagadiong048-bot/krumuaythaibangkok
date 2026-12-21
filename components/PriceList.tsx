import { baht, type Product } from "@/lib/products";
import type { Locale } from "@/lib/i18n";

export default function PriceList({ items, lang }: { items: Product[]; lang: Locale }) {
  return (
    <table className="prices">
      <tbody>
        {items.map((p) => (
          <tr key={p.id} className={p.highlight ? "hl" : ""}>
            <td>
              <span className="name">{p.name[lang]}</span>
              <span className="unit">{p.unit[lang]}{p.note ? ` · ${p.note[lang]}` : ""}</span>
            </td>
            <td className="amt">{baht(p.price)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
