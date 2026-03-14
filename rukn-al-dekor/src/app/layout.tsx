import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "بسمة للديكور | ديكورات جدران مودرن تضيف الفخامة لمنزلك",
  description: "متخصصون في ديكورات الجدران العصرية - بديل الخشب - ديكور الشاشات - ألواح PVC - مرايا ديكور - تصميم جدران مودرن - إضاءة مخفية",
  keywords: "ديكور, ديكورات جدران, بديل الخشب, ديكور شاشات, PVC, مرايا, تصميم داخلي, ديكور عصري",
  authors: [{ name: "بسمة للديكور" }],
  icons: {
    icon: '/logo.webp',
  },
  openGraph: {
    title: "بسمة للديكور | ديكورات جدران مودرن تضيف الفخامة لمنزلك",
    description: "متخصصون في ديكورات الجدران العصرية والفخمة",
    type: "website",
    locale: "ar_SA",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className="font-cairo antialiased">
        {children}
      </body>
    </html>
  );
}