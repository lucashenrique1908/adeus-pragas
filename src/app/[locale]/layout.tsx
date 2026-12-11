import type { Metadata } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import "@/styles/globals.css";
import { assetSource, getAsset } from "@/config/assets";

export const metadata: Metadata = {
  title: { default: "Adeus Pragas", template: "%s | Adeus Pragas" },
  metadataBase: new URL("https://adeuspragas.pt"),
  icons: { icon: assetSource(getAsset("GLOBAL-003")) ?? "/favicon.ico" },
  robots: { index: false, follow: false },
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html
      data-scroll-behavior="smooth"
      lang={locale === "pt-PT" ? "pt-PT" : "en"}
    >
      <body>
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
