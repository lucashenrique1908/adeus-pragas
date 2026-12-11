import type { Metadata } from "next";
import { localizedMetadata } from "@/config/metadata";
import { company } from "@/config/company";
import { SiteImage } from "@/components/site-image";
import { ContactForm } from "@/components/preview-forms";
import { serviceDetails } from "@/content/service-details";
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
  const home = await getTranslations({ locale, namespace: "home" });
  const description = (home.raw("serviceSummaries") as string[])[
    services.indexOf(service)
  ];
  return localizedMetadata(locale, `/service/${slug}`, title, description);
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
  const detail = serviceDetails[service.slug]?.[locale === "en" ? "en" : "pt"];
  return (
    <>
      <SiteHeader />
      <main className="service-page">
        <div className="service-banner">
          <SiteImage
            id={`SERVICE-${service.slug}-banner`}
            locale={locale}
            className="service-banner-art"
            sizes="50vw"
            stretch
            decorative
          />
          <div className="service-banner-content">
            <nav className="breadcrumbs" aria-label={t("breadcrumb")}>
              <Link href="/">{t("home")}</Link>
              <span aria-hidden="true">/</span>
              <Link href="/#services">{t("all")}</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{name}</span>
            </nav>
            <h1>{name}</h1>
          </div>
        </div>
        <article className="service-content section-wrap">
          <div className="service-main-copy">
            <h2>{detail?.title ?? name}</h2>
            <p>{(home.raw("serviceSummaries") as string[])[index]}</p>
            <SiteImage
              id={`SERVICE-${service.slug}-body`}
              locale={locale}
              className="service-body-image"
              sizes="(max-width: 760px) 100vw, 60vw"
              decorative
            />
            {detail ? (
              <section>
                <h3>{t("methods")}</h3>
                <ul>
                  {detail.methods.map((method) => (
                    <li key={method}>{method}</li>
                  ))}
                </ul>
                <h3>{t("faq")}</h3>
                {detail.faq.map(({ question, answer }) => (
                  <details className="service-faq" key={question}>
                    <summary>{question}</summary>
                    <p>{answer}</p>
                  </details>
                ))}
              </section>
            ) : (
              <p className="unverified-note">{t("unverified")}</p>
            )}
          </div>
          <aside className="service-aside">
            <span className="eyebrow">{t("help")}</span>
            <h2>{t("helpIntro")}</h2>
            <a href={company.phoneHref}>{company.phone}</a>
            <a href={company.emailHref}>{company.email}</a>
            <a href="#contact">{t("quote")}</a>
          </aside>
        </article>
        <section id="contact" className="section-wrap service-form-wrap">
          <div className="contact-form">
            <h2>{t("quote")}</h2>
            <ContactForm initialService={service.slug} />
          </div>
        </section>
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
