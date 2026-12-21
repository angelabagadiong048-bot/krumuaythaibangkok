import "../globals.css";
export const metadata = { title: "Admin · Kru Muay Thai Bangkok", robots: { index: false } };
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body><main className="wrap" style={{ padding: "40px 0 80px" }}>{children}</main></body></html>);
}
