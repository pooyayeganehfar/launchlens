import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";

const vazirmatn = Vazirmatn({
  variable: "--font-vazirmatn",
  subsets: ["arabic", "latin"],
});

export const metadata: Metadata = {
  title: "لانچ‌لنز - ارزیابی ایده‌های استارتاپی با هوش مصنوعی",
  description: "تحلیل و امتیازدهی ایده‌های استارتاپی خود را با کمک هوش مصنوعی دریافت کنید",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className="dark">
      <head>
        <meta name="apple-mobile-web-app-title" content="LaunchLens" />
      </head>
      <body
        className={`${vazirmatn.variable} font-sans antialiased bg-black text-gray-100 min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
