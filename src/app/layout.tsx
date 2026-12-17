import type { Metadata } from "next";
import { Rubik, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const displayFont = Rubik({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-display",
  display: "swap",
});

const sansFont = Manrope({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const monoFont = JetBrains_Mono({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["500", "700", "800"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Тилеубай Мақсат — «Үздік машықкер» электронды портфолиосы",
  description:
    "Ж. Мусин атындағы Көкшетау жоғары қазақ педагогикалық колледжі, «Дене тәрбиесі және спорт» мамандығының 4-курс студенті Тилеубай Мақсаттың «Үздік машықкер» байқауына арналған Модуль III электронды портфолиосы.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="kk"
      className={`${displayFont.variable} ${sansFont.variable} ${monoFont.variable}`}
    >
      <body className="bg-asphalt font-sans text-chalk antialiased">
        {children}
      </body>
    </html>
  );
}
