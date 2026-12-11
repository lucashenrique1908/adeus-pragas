import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const pages: Record<string, { pt: string; en: string }> = {
  blog: { pt: "Blog", en: "Blog" },
  contact: { pt: "Contactos", en: "Contact" },
  "quem-somos": { pt: "Quem Somos", en: "About Us" },
  faq: { pt: "FAQ", en: "FAQ" },
  "politica-de-privacidade": {
    pt: "Política de Privacidade",
    en: "Privacy Policy",
  },
  "como-ratos-transmitem-doencas": {
    pt: "Como Ratos Transmitem Doenças: Perigos e Prevenção",
    en: "How Rats Spread Disease: Risks and Prevention",
  },
  pragas: { pt: "Pragas", en: "Pests" },
  portfolios: { pt: "Pragas", en: "Pests" },
  baratas: { pt: "Baratas", en: "Cockroaches" },
  formigas: { pt: "Formigas", en: "Ants" },
  "peixinho-prata": { pt: "Peixinho-prata", en: "Silverfish" },
  "percevejos-de-cama": { pt: "Percevejos de Cama", en: "Bed bugs" },
  "persevejos-de-cama": { pt: "Percevejos de Cama", en: "Bed bugs" },
  ratos: { pt: "Ratos", en: "Rats" },
  termitas: { pt: "Térmitas", en: "Termites" },
};

export default async function FuturePage({
  params,
}: {
  params: Promise<{ locale: string; path: string[] }>;
}) {
  const { locale, path } = await params;
  const route = path.join("/");
  const last = path.at(-1) ?? "";
  const isPest = [
    "baratas",
    "formigas",
    "peixinho-prata",
    "persevejos-de-cama",
    "ratos",
    "termitas",
  ].includes(last);
  const key = isPest
    ? route === `portfolios/${last}`
      ? last
      : ""
    : path.length === 1
      ? last
      : "";
  const page =
    Object.hasOwn(pages, key) && key !== "percevejos-de-cama"
      ? pages[key]
      : undefined;
  if (!page) notFound();
  setRequestLocale(locale);
  const serviceText = await getTranslations("services");
  const name = locale === "en" ? page.en : page.pt;
  const message =
    locale === "en"
      ? "This page has not been reconstructed yet. Its original URL is being retained."
      : "Esta página ainda não foi reconstruída. O endereço original está a ser preservado.";
  return (
    <>
      <SiteHeader />
      <main className="future-page">
        <span className="eyebrow">
          {locale === "en" ? "NOT IMPLEMENTED" : "NÃO IMPLEMENTADA"}
        </span>
        <h1>{name}</h1>
        <p>{message}</p>
        <p>{serviceText("unverified")}</p>
        <Link className="button button-orange" href="/">
          {locale === "en" ? "Back to home" : "Voltar ao início"} ↗
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
