import { Resend } from "resend";

// Sends an email through Resend. Silently skips if no API key is set (e.g. in previews).
export async function sendEmail(to: string, subject: string, text: string) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return;
  const from = process.env.EMAIL_FROM || "Kru Muay Thai Bangkok <booking@krumuaythaibangkok.com>";
  await new Resend(key).emails.send({ from, to, subject, text });
}

export const staffEmail = () => process.env.STAFF_EMAIL || "info@krumuaythaibangkok.com";
