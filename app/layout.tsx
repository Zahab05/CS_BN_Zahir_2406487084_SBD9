import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-plus-jakarta",
});

export const metadata: Metadata = {
  title: "BNI - Bank Negara Indonesia | Buka Rekening Online",
  description:
    "Buka rekening BNI secara online langsung dari smartphone. Nikmati kemudahan layanan perbankan digital dengan keamanan bertaraf internasional dan jaringan terluas di Indonesia.",
  keywords: [
    "BNI",
    "Bank Negara Indonesia",
    "buka rekening online",
    "mobile banking",
    "tabungan",
    "bank digital",
  ],
  icons: {
    icon: "/bni-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${plusJakarta.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
