// Contact details and links. Fill these in before launch (see README).
export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://krumuaythaibangkok.com",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "66000000000", // digits only, with country code
  line: process.env.NEXT_PUBLIC_LINE_URL || "https://line.me/R/ti/p/@krumuaythaibkk",
  email: process.env.NEXT_PUBLIC_EMAIL || "info@krumuaythaibangkok.com",
  instagram: "https://instagram.com/krumuaythaibangkok",
  tiktok: "https://tiktok.com/@krumuaythaibangkok",
  phuket: "https://krumuaythaiphuket.com",
  maps: "https://maps.app.goo.gl/mcEJ9NjuZYz1yAzX9",
  mapsEmbed: "https://www.google.com/maps?q=13.768477,100.625607&z=15&output=embed",
  // false = pre-launch: only founding offers and the waitlist are bookable.
  bookingLive: process.env.NEXT_PUBLIC_BOOKING_LIVE === "1",
};

export const waLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
