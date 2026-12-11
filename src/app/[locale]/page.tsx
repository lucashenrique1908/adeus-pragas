import { getTranslations, setRequestLocale } from "next-intl/server";
import { HomePage } from "@/components/home-page";

import { localizedMetadata } from "@/config/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });
  return localizedMetadata(locale, "/", "Adeus Pragas", t("intro"));
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <HomePage />;
}
