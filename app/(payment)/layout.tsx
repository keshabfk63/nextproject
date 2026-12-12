import { Playfair_Display } from "next/font/google";
import "@/app/globals.css";
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});
export default function PaymentlLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="eng" className={`${playfair.variable} antialiased`}>
      <body className={`${playfair.className}`}>{children}</body>
    </html>
  );
}
