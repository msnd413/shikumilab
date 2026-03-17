import type { Metadata } from "next";
import { Noto_Sans_JP, Playfair_Display } from "next/font/google";
import "./globals.css";

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "しくみラボ | AIで業務を仕組み化",
  description: "中小企業のAI導入支援。業務自動化・チャットボット構築・データ分析。IT補助金対応。無料相談受付中。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${notoSansJP.variable} ${playfair.variable} font-sans antialiased bg-[#0a0a0a] text-[#f5f0e8]`}>
        {children}
      </body>
    </html>
  );
}
