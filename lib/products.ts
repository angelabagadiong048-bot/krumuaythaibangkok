// Single source of truth for everything the gym sells.
// Change a price here and it changes on every page and in checkout.
// All prices in Thai baht (THB). Draft prices — to be approved by Angela and PK.

export type Lang = "en" | "th";
type L = Record<Lang, string>;

export type Product = {
  id: string;
  group: "train" | "stay" | "fight" | "founding";
  name: L;
  price: number; // THB
  unit: L; // what the price buys, e.g. "per class"
  note?: L;
  // Online payment rules (see brief): full payment up to 15,000 THB,
  // above that the guest may choose a 30% deposit.
  allowDeposit?: boolean;
  // Fight Week Base needs staff approval of a fight card before payment.
  needsApproval?: boolean;
  // Bookable before the gym opens (founding offers only).
  prelaunch?: boolean;
  highlight?: boolean;
};

export const DEPOSIT_THRESHOLD = 15000;
export const DEPOSIT_RATE = 0.3;

export const products: Product[] = [
  // ---- Training only ----
  { id: "drop-in", group: "train", price: 500,
    name: { en: "Drop-in group class", th: "คลาสกลุ่ม รายครั้ง" },
    unit: { en: "per class", th: "ต่อครั้ง" } },
  { id: "pass-10", group: "train", price: 4000,
    name: { en: "10-class pass", th: "บัตร 10 ครั้ง" },
    unit: { en: "valid 60 days", th: "ใช้ได้ 60 วัน" } },
  { id: "week-unlimited", group: "train", price: 2800,
    name: { en: "1 week unlimited", th: "รายสัปดาห์ ไม่จำกัด" },
    unit: { en: "2 sessions a day, Mon–Sat", th: "วันละ 2 รอบ จันทร์–เสาร์" } },
  { id: "month-1x", group: "train", price: 8500,
    name: { en: "1 month, 1 class a day", th: "รายเดือน วันละ 1 คลาส" },
    unit: { en: "per month", th: "ต่อเดือน" } },
  { id: "month-unlimited", group: "train", price: 12000,
    name: { en: "1 month unlimited", th: "รายเดือน ไม่จำกัด" },
    unit: { en: "per month", th: "ต่อเดือน" } },
  { id: "private-60", group: "train", price: 1000,
    name: { en: "Private session, 60 min", th: "เทรนส่วนตัว 60 นาที" },
    unit: { en: "per session", th: "ต่อครั้ง" } },

  // ---- Stay & Train ----
  { id: "dorm-night", group: "stay", price: 500,
    name: { en: "Fighter Dorm bed, bed only", th: "เตียงหอนักมวย (เฉพาะที่พัก)" },
    unit: { en: "per night", th: "ต่อคืน" } },
  { id: "dorm-day", group: "stay", price: 900,
    name: { en: "Fighter Dorm + training", th: "หอนักมวย + ฝึกซ้อม" },
    unit: { en: "per day", th: "ต่อวัน" } },
  { id: "dorm-week", group: "stay", price: 5500,
    name: { en: "Fighter Dorm, 1 week", th: "หอนักมวย 1 สัปดาห์" },
    unit: { en: "7 nights + training", th: "7 คืน + ฝึกซ้อม" } },
  { id: "dorm-month", group: "stay", price: 12000, allowDeposit: false,
    name: { en: "Fighter Dorm, 1 month", th: "หอนักมวย 1 เดือน" },
    unit: { en: "30 nights + training", th: "30 คืน + ฝึกซ้อม" } },
  { id: "twin-week", group: "stay", price: 6500,
    name: { en: "Twin room, 1 week", th: "ห้องเตียงคู่ 1 สัปดาห์" },
    unit: { en: "per person", th: "ต่อคน" } },
  { id: "twin-month", group: "stay", price: 16000, allowDeposit: true,
    name: { en: "Twin room, 1 month", th: "ห้องเตียงคู่ 1 เดือน" },
    unit: { en: "per person", th: "ต่อคน" } },
  { id: "private-week", group: "stay", price: 8500,
    name: { en: "Private room, 1 week", th: "ห้องส่วนตัว 1 สัปดาห์" },
    unit: { en: "1 person", th: "1 คน" } },
  { id: "private-month", group: "stay", price: 22000, allowDeposit: true,
    name: { en: "Private room, 1 month", th: "ห้องส่วนตัว 1 เดือน" },
    unit: { en: "1 person", th: "1 คน" } },

  // ---- Fight programs ----
  { id: "first-fight-dorm", group: "fight", price: 15000, highlight: true,
    name: { en: "First Fight in Thailand — Fighter Dorm", th: "ไฟต์แรกในไทย — หอนักมวย" },
    unit: { en: "4 weeks Stay & Train + your fight", th: "พัก+ฝึก 4 สัปดาห์ + จัดไฟต์" } },
  { id: "first-fight-private", group: "fight", price: 24000, highlight: true, allowDeposit: true,
    name: { en: "First Fight in Thailand — Private room", th: "ไฟต์แรกในไทย — ห้องส่วนตัว" },
    unit: { en: "4 weeks Stay & Train + your fight", th: "พัก+ฝึก 4 สัปดาห์ + จัดไฟต์" } },
  { id: "fight-week-base", group: "fight", price: 600, needsApproval: true,
    name: { en: "Fight Week Base", th: "Fight Week Base (มีไฟต์แล้ว)" },
    unit: { en: "per day · confirmed fight card", th: "ต่อวัน · ต้องมีไฟต์ยืนยันแล้ว" },
    note: { en: "฿900 a day without the promotion agreement", th: "฿900 ต่อวัน หากไม่ร่วมโปรโมตยิม" } },
  { id: "get-a-fight", group: "fight", price: 4000,
    name: { en: "Get a Fight — arrangement fee", th: "ค่าจัดไฟต์" },
    unit: { en: "on top of 2+ weeks Stay & Train", th: "ซื้อคู่กับแพ็กเกจพัก+ฝึก 2 สัปดาห์ขึ้นไป" } },
  { id: "thai-team", group: "fight", price: 400,
    name: { en: "Thai Team Rate", th: "เรตทีมนักมวยไทย" },
    unit: { en: "per bed per night, training included", th: "ต่อเตียงต่อคืน รวมฝึกซ้อม" } },

  // ---- Founding offers (bookable before opening) ----
  { id: "founding-dorm-month", group: "founding", price: 2000, prelaunch: true, highlight: true,
    name: { en: "Founding Fighter Dorm month — reserve", th: "จองเรตผู้ก่อตั้ง หอนักมวย 1 เดือน" },
    unit: { en: "deposit, credited to your ฿10,000 month", th: "มัดจำ หักจากค่าแพ็กเกจ ฿10,000" },
    note: { en: "First 20 bookings only. Fully refunded if we open later than your dates.", th: "เฉพาะ 20 ท่านแรก คืนเงินเต็มจำนวนหากยิมเปิดไม่ทันวันที่ของคุณ" } },
  { id: "founding-first-fight", group: "founding", price: 3000, prelaunch: true,
    name: { en: "Founding First Fight — reserve", th: "จองไฟต์แรกในไทย (ผู้ก่อตั้ง)" },
    unit: { en: "deposit, credited to your package", th: "มัดจำ หักจากค่าแพ็กเกจ" },
    note: { en: "Locks in launch pricing. Fully refunded if we open later than your dates.", th: "ล็อกราคาเปิดตัว คืนเงินเต็มจำนวนหากยิมเปิดไม่ทัน" } },
];

export const byId = (id: string) => products.find((p) => p.id === id);
export const byGroup = (g: Product["group"]) => products.filter((p) => p.group === g);

export const baht = (n: number) => "฿" + n.toLocaleString("en-US");

// Online checkout amount for a product, in THB.
export function chargeAmount(p: Product, payDeposit: boolean) {
  if (payDeposit && p.allowDeposit && p.price > DEPOSIT_THRESHOLD) {
    return Math.round(p.price * DEPOSIT_RATE);
  }
  return p.price;
}
