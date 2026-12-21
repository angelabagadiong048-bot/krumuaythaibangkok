import { baht, type Product } from "@/lib/products";

// Shows the price; with a launch rate, the regular price is struck through (like Bangtao).
export default function Price({ p, className = "" }: { p: Product; className?: string }) {
  if (p.launchPrice == null) return <span className={className}>{baht(p.price)}</span>;
  return (
    <span className={`price-promo ${className}`}>
      <s className="was">{baht(p.price)}</s> <span className="now">{baht(p.launchPrice)}</span>
    </span>
  );
}
