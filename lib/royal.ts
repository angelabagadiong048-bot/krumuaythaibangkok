// Royal homage pop-up — occasions and display windows.
// PK confirms this list every year. Wording must be checked by PK before going live.
//
// To show a portrait: put the OFFICIAL royal portrait released for that occasion
// (Government Public Relations Department / Bureau of the Royal Household) in
// /public/royal/<id>.jpg and set `portrait: true`. Never crop, filter or overlay it.

export type Occasion = {
  id: string;
  month: number; // 1–12
  day: number;
  before: number; // days before the date to start showing
  after: number; // days after the date to keep showing
  accent: string; // ribbon colour
  commemorative?: boolean; // remembrance rather than celebration
  portrait?: boolean;
  title: { th: string; en: string };
  line: { th: string; en: string };
};

const SIGN_TH = "ด้วยเกล้าด้วยกระหม่อม ข้าพระพุทธเจ้า คณะผู้บริหารและพนักงาน ครูมวยไทย";

export const occasions: Occasion[] = [
  {
    id: "queen-suthida", month: 6, day: 3, before: 3, after: 1, accent: "#7B4FA0",
    title: { th: "ทรงพระเจริญ", en: "Long live Her Majesty the Queen" },
    line: {
      th: "เนื่องในโอกาสวันเฉลิมพระชนมพรรษา สมเด็จพระนางเจ้าฯ พระบรมราชินี ๓ มิถุนายน",
      en: "On the occasion of Her Majesty Queen Suthida's birthday, 3 June",
    },
  },
  {
    id: "king-rama-x", month: 7, day: 28, before: 7, after: 1, accent: "#F2C230",
    title: { th: "ทรงพระเจริญ", en: "Long live His Majesty the King" },
    line: {
      th: "เนื่องในโอกาสวันเฉลิมพระชนมพรรษา พระบาทสมเด็จพระเจ้าอยู่หัว ๒๘ กรกฎาคม",
      en: "On the occasion of His Majesty King Maha Vajiralongkorn's birthday, 28 July",
    },
  },
  {
    id: "queen-sirikit", month: 8, day: 12, before: 3, after: 1, accent: "#2F5DA8", commemorative: true,
    title: { th: "น้อมรำลึกในพระมหากรุณาธิคุณ", en: "In loving remembrance" },
    line: {
      th: "สมเด็จพระนางเจ้าสิริกิติ์ พระบรมราชินีนาถ พระบรมราชชนนีพันปีหลวง · วันแม่แห่งชาติ ๑๒ สิงหาคม",
      en: "Her Majesty Queen Sirikit The Queen Mother · National Mother's Day, 12 August",
    },
  },
  {
    id: "rama-ix-memorial", month: 10, day: 13, before: 1, after: 0, accent: "#111111", commemorative: true,
    title: { th: "น้อมรำลึกในพระมหากรุณาธิคุณอันหาที่สุดมิได้", en: "In remembrance" },
    line: {
      th: "พระบาทสมเด็จพระบรมชนกาธิเบศร มหาภูมิพลอดุลยเดชมหาราช บรมนาถบพิตร · ๑๓ ตุลาคม",
      en: "His Majesty King Bhumibol Adulyadej The Great · 13 October",
    },
  },
  {
    id: "rama-ix-birthday", month: 12, day: 5, before: 3, after: 1, accent: "#F2C230", commemorative: true,
    title: { th: "น้อมรำลึกในพระมหากรุณาธิคุณ", en: "In loving remembrance" },
    line: {
      th: "วันคล้ายวันพระบรมราชสมภพ พระบาทสมเด็จพระบรมชนกาธิเบศร มหาภูมิพลอดุลยเดชมหาราช บรมนาถบพิตร · วันชาติ และวันพ่อแห่งชาติ ๕ ธันวาคม",
      en: "Birthday of His Majesty King Bhumibol Adulyadej The Great · National Day and Father's Day, 5 December",
    },
  },
];

export const signature = { th: SIGN_TH, en: "With the deepest respect, from the team at Kru Muay Thai" };

// Returns the occasion to show on `now` (Bangkok time), or null.
export function activeOccasion(now: Date = new Date()): Occasion | null {
  // Shift to Bangkok (UTC+7) so the window flips at local midnight.
  const bkk = new Date(now.getTime() + 7 * 3600 * 1000);
  const y = bkk.getUTCFullYear();
  const today = Date.UTC(y, bkk.getUTCMonth(), bkk.getUTCDate());
  const DAY = 86400000;
  for (const o of occasions) {
    for (const yr of [y - 1, y, y + 1]) {
      const d = Date.UTC(yr, o.month - 1, o.day);
      if (today >= d - o.before * DAY && today <= d + o.after * DAY) return o;
    }
  }
  return null;
}

// Mourning mode: set NEXT_PUBLIC_MOURNING=1 in Vercel to turn the site black and white.
export const mourning = process.env.NEXT_PUBLIC_MOURNING === "1";
