import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { services } from "@/content/services";
import { Link } from "@/i18n/navigation";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return services.flatMap(({ slug }) =>
    ["pt-PT", "en"].map((locale) => ({ locale, slug })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return {};
  const title = locale === "en" ? service.en : service.pt;
  const path = `/service/${slug}`;
  const localizedPath = locale === "en" ? `/en${path}` : path;
  return {
    title,
    alternates: {
      canonical: localizedPath,
      languages: { "pt-PT": path, en: `/en${path}` },
    },
    openGraph: { title, type: "website", url: localizedPath },
  };
}

export default async function ServicePage({ params }: Props) {
  const { locale, slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("services");
  const home = await getTranslations("home");
  const index = services.findIndex((item) => item.slug === slug);
  const name = locale === "en" ? service.en : service.pt;
  return (
    <>
      <SiteHeader />
      <main className="service-page">
        <div className="service-banner">
          <div className="service-banner-art">
            <span className="image-note">
              {locale === "en"
                ? "Original image pending rights confirmation"
                : "Imagem original pendente de confirmação de direitos"}
            </span>
          </div>
          <div className="service-banner-content">
            <div className="breadcrumbs">
              <Link href="/">{t("home")}</Link>
              <span>/</span>
              <span>{t("all")}</span>
              <span>/</span>
              <span>{name}</span>
            </div>
            <h1>{name}</h1>
          </div>
        </div>
        <article className="service-content section-wrap">
          <div className="service-main-copy">
            <h2>{name}</h2>
            <p>{(home.raw("serviceSummaries") as string[])[index]}</p>
            <p className="unverified-note">{t("unverified")}</p>
          </div>
          <aside className="service-aside">
            <span className="eyebrow">{t("help")}</span>
            <h2>{t("helpIntro")}</h2>
            <a href="tel:+351932020697">+351 932 020 697</a>
            <a href="mailto:contacto@adeuspragas.pt">contacto@adeuspragas.pt</a>
          </aside>
        </article>
        <section className="related-services section-wrap">
          <h2>{t("related")}</h2>
          <div className="related-grid">
            {services
              .filter((item) => item.slug !== slug)
              .map((item) => (
                <Link key={item.slug} href={`/service/${item.slug}`}>
                  {locale === "en" ? item.en : item.pt}
                  <span>↗</span>
                </Link>
              ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
