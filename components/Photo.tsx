import Link from "next/link";
import fs from "node:fs";
import path from "node:path";
import type { PhotoSlot } from "@/lib/photos";

// A black & white photo box. Shows /public/photos/<slot>.jpg if it exists,
// otherwise a dark branded fallback with the crest.
export default function Photo({ slot, className = "", tint = false, color = false, concept, children, style, href }:
  { slot: PhotoSlot; className?: string; tint?: boolean; color?: boolean; concept?: string; children?: React.ReactNode; style?: React.CSSProperties; href?: string }) {
  const file = `/photos/${slot}.jpg`;
  const exists = fs.existsSync(path.join(process.cwd(), "public", file));
  const inner = (
    <>
      {exists ? <img className="ph-img" src={file} alt="" loading="lazy" /> : <img className="ph-crest" src="/crest-320.webp" alt="" />}
      {concept && exists && <span className="concept-tag">{concept}</span>}
      {children}
    </>
  );
  const cls = `photo ${tint ? "tint" : ""} ${color ? "in-color" : ""} ${className}`;
  return href ? <Link className={cls} style={style} href={href}>{inner}</Link> : <div className={cls} style={style}>{inner}</div>;
}
