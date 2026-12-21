import Photo from "./Photo";
import type { PhotoSlot } from "@/lib/photos";

export default function PageHead({ kicker, title, sub, slot = "ring" }: { kicker?: string; title: string; sub?: string; slot?: PhotoSlot }) {
  return (
    <Photo slot={slot} className="page-head">
      <div className="wash" />
      <div className="wrap">
        {kicker && <p className="kicker">{kicker}</p>}
        <h1 style={{ maxWidth: 1000 }}>{title}</h1>
        {sub && <p className="lead">{sub}</p>}
      </div>
      <div className="grad-bar" />
    </Photo>
  );
}
