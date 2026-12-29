import type { Metadata } from "next";
import { Suspense } from "react";
import { Cairo, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const space = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "مدار 360° | وكالة تسويق متكاملة للسوق المصري — MADAR 360° Egypt",
  description:
    "وكالة تسويق 360° متكاملة في مصر تضم كل فروع التسويق: الاستراتيجية، الهوية البصرية، الإعلانات الممولة، السوشيال ميديا، الإنتاج الفني، الـ SEO وGEO، تطوير المواقع والمتاجر والأتمتة، وإعلانات الطرق والفعاليات.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} ${jakarta.variable} ${space.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#07090F] text-[#F8FAFC]">
        <LanguageProvider>
          <Suspense fallback={<div className="h-[72px] border-b border-white/10 bg-[#07090F]" />}>
            <Navbar />
          </Suspense>
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingWhatsApp />
        </LanguageProvider>
      </body>
    </html>
  );
}
