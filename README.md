# Kru Muay Thai Bangkok — website + booking

Next.js site in English and Thai with online booking (Stripe), a waitlist, Fight Week
fight-card checks, a royal homage pop-up and a small staff admin.

Running cost at launch: Vercel Pro (about US$20/month, required for a business site)
+ Stripe fees per payment. Supabase and Resend start on their free tiers.

## Where things live

| To change… | Edit |
| --- | --- |
| Any price or package | `lib/products.ts` (one place, used everywhere incl. checkout) |
| English text | `lib/dict/en.ts` |
| Thai text (PK to review) | `lib/dict/th.ts` |
| Royal occasions, wording, dates | `lib/royal.ts` |
| Contact details, links | Vercel environment variables (see `.env.example`) |
| Photos | drop JPGs into `public/photos/` (names below) |
| Terms, waiver, privacy (draft) | `lib/legal.ts` |

## Photos

Every photo shows in black & white automatically. Name the files exactly:

`hero.jpg` (wide action shot) · `fight.jpg` · `stay.jpg` · `train.jpg` · `wai.jpg` · `ring.jpg` ·
`bags.jpg` · `wraps.jpg` · `corner.jpg` · `kru.jpg` · `knee.jpg` · `rope.jpg`

Suggested Phuket photos for each slot are listed in `lib/photos.ts`. Use 2000px wide JPGs.
Until a file exists, the slot shows a dark panel with the crest.

## Royal homage pop-up

Shows full-screen on the dates in `lib/royal.ts`, once per visitor per day. To add the official
portrait for an occasion, save it as `public/royal/<id>.jpg` (e.g. `king-rama-x.jpg`) and set
`portrait: true` for that occasion. Use only the official portrait released for the occasion.
Preview any occasion with `?royal=king-rama-x` on any page.

Mourning mode: set `NEXT_PUBLIC_MOURNING=1` in Vercel and redeploy.

## Going live — one-time setup (about 1 hour)

1. **GitHub**: put this folder in a new private repository.
2. **Supabase**: create a project (region Singapore). SQL Editor → paste `supabase/schema.sql` → Run.
3. **Stripe**: create the account as Kru Muay Thai Corporation. In Settings → Payment methods,
   turn on **Cards** and **PromptPay**. Developers → Webhooks → add endpoint
   `https://<your-domain>/api/webhook` with events `checkout.session.completed` and
   `checkout.session.async_payment_succeeded`. Copy the signing secret.
4. **Resend**: add the domain, add the DNS records it shows, create an API key.
5. **Vercel**: import the GitHub repo, add every variable from `.env.example`, deploy.
   Add the domain krumuaythaibangkok.com under Settings → Domains.
6. Test: Stripe test keys first, book any package with card `4242 4242 4242 4242`,
   check the booking appears in `/admin` and the emails arrive. Then switch to live keys.

## Launch rates

Give any product a `launchPrice` in `lib/products.ts`. The site then shows the regular price
struck through next to the launch rate, and checkout charges the launch rate.
Remove `launchPrice` to end the promotion.

## Staff admin — `/admin`

- **Fight cards to check**: open the card, then *Approve & send payment link* (emails the fighter a
  Stripe link valid 23 hours) or *Reject* with a reason.
- **Latest bookings**: who paid what, and any balance due on arrival.
- **Waitlist**: count + CSV download.
- Payments, refunds and payouts are handled in the Stripe dashboard.

## Planned next (February)

Room inventory and bed calendar, so Stay & Train bookings pick dates and only show free beds.
