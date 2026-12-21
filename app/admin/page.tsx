import { db } from "@/lib/supabase";
import { baht, byId } from "@/lib/products";
import { approveFight, rejectFight } from "./actions";

export const dynamic = "force-dynamic";

// Staff screen: fight cards to check, latest bookings, waitlist.
// Payments and refunds are handled in the Stripe dashboard.
export default async function Admin() {
  const [{ data: fights }, { data: bookings }, { count: waitCount }] = await Promise.all([
    db().from("fight_requests").select("*").order("created_at", { ascending: false }).limit(50),
    db().from("bookings").select("*").order("created_at", { ascending: false }).limit(50),
    db().from("waitlist").select("*", { count: "exact", head: true }),
  ]);
  const pending = (fights || []).filter((f) => f.status === "pending");
  const signed = await Promise.all(pending.map((f) => db().storage.from("fight-cards").createSignedUrl(f.card_path, 3600)));

  return (
    <>
      <h1 style={{ fontSize: "3rem" }}>Admin</h1>
      <p className="muted">Payments and refunds: <a href="https://dashboard.stripe.com">Stripe dashboard</a> · Waitlist: <b>{waitCount ?? 0}</b> people · <a href="/admin/waitlist-csv">Download waitlist (CSV)</a></p>

      <h2 className="mt-3" style={{ fontSize: "2rem" }}>Fight cards to check ({pending.length})</h2>
      {pending.length === 0 && <p className="muted">Nothing waiting.</p>}
      <div className="cards mt-1">
        {pending.map((f, i) => (
          <div key={f.id} className="card">
            <b>{f.name}</b> · {f.email} · {f.phone}
            <p className="muted mt-1">{f.event} at {f.venue} · fight {f.fight_date}<br />Arrives {f.arrival} · {f.nights} nights · promotion: {f.promote ? "yes (฿600/day)" : "no (฿900/day)"}</p>
            {signed[i].data?.signedUrl && <p><a href={signed[i].data!.signedUrl} target="_blank">Open fight card ↗</a></p>}
            <div className="btns mt-1">
              <form action={approveFight.bind(null, f.id)}><button className="btn btn-light">Approve &amp; send payment link</button></form>
              <form action={rejectFight.bind(null, f.id)} style={{ display: "flex", gap: 8 }}>
                <input name="reason" placeholder="Reason (optional)" style={{ padding: 10, borderRadius: 8 }} />
                <button className="btn btn-line">Reject</button>
              </form>
            </div>
          </div>
        ))}
      </div>

      <h2 className="mt-3" style={{ fontSize: "2rem" }}>Latest bookings</h2>
      <table className="prices mt-1">
        <tbody>
          {(bookings || []).map((b) => (
            <tr key={b.id}>
              <td><span className="name">{b.name} · {b.email}</span><span className="unit">{byId(b.product_id)?.name.en || b.product_id} · {new Date(b.created_at).toLocaleString("en-GB", { timeZone: "Asia/Bangkok" })}{b.is_deposit ? ` · deposit (balance ${baht(b.full_price - b.amount_paid)} on arrival)` : ""}</span></td>
              <td className="amt">{baht(b.amount_paid)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 className="mt-3" style={{ fontSize: "2rem" }}>Recent fight requests</h2>
      <table className="prices mt-1"><tbody>
        {(fights || []).filter((f) => f.status !== "pending").map((f) => (
          <tr key={f.id}><td><span className="name">{f.name} — {f.event}</span><span className="unit">{f.status}{f.note ? ` · ${f.note}` : ""}</span></td><td className="amt">{f.amount ? baht(f.amount) : ""}</td></tr>
        ))}
      </tbody></table>
    </>
  );
}
