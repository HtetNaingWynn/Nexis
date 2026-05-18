import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/contexts/language-context";
import { getLocale } from "@/lib/locale";
import { getDictionary } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Nexis - Online Store",
  description: "Thailand's online store for quality products at great prices, delivered fast.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  const dict = getDictionary(locale);

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className="min-h-screen bg-gray-50 flex flex-col">
        <LanguageProvider locale={locale} dict={dict}>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
