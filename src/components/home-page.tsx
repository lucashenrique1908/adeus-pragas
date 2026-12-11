import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { services, pests } from "@/content/services";
import { company } from "@/config/company";

import { SiteImage } from "./site-image";
import { ContactForm } from "./preview-forms";

const processImages = [
  "HOME-PROCESS-001",
  "HOME-PROCESS-002",
  "HOME-PROCESS-003",
] as const;
const testimonialImages = ["filipa", "rui", "catarina", "joao"] as const;
const homeServiceOrder = [0, 6, 1, 4, 5, 2, 3] as const;

export async function HomePage() {
  const t = await getTranslations("home");
  const locale = await getLocale();
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero">
          <SiteImage
            id="HOME-HERO-001"
            locale={locale}
            className="hero-background"
            stretch
            decorative
          />
          <div className="hero-copy">
            <span className="eyebrow">{t("eyebrow")}</span>
            <h1>{t("title")}</h1>
            <p>{t("intro")}</p>
            <a className="button button-orange" href="#contact">
              {t("quote")} <span aria-hidden="true">↗</span>
            </a>
            <a className="hero-phone" href={company.phoneHref}>
              {company.phone}
            </a>
          </div>
          <div className="hero-art">
            <SiteImage
              id="HOME-HERO-002"
              locale={locale}
              className="hero-worker"
              sizes="(max-width: 760px) 65vw, 50vw"
              stretch
            />
            <SiteImage
              id="HOME-HERO-003"
              locale={locale}
              className="hero-badge"
              sizes="150px"
              decorative
            />
          </div>
        </section>
        <section className="process section-wrap">
          <div className="section-heading">
            <span className="eyebrow">{t("processLabel")}</span>
            <h2>{t("processTitle")}</h2>
          </div>
          <div className="process-grid">
            {(t.raw("steps") as string[]).map((step, i) => (
              <article className="process-item" key={step}>
                <span className="step-number">0{i + 1}</span>
                <SiteImage
                  id={processImages[i]}
                  locale={locale}
                  className="process-image-placeholder"
                  sizes="112px"
                  decorative
                />
                {i < 2 && (
                  <SiteImage
                    id="HOME-PROCESS-DECOR"
                    locale={locale}
                    className="process-connector"
                    sizes="80px"
                    decorative
                  />
                )}
                <h3>{step}</h3>
                <p>{(t.raw("stepDescriptions") as string[])[i]}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="pests-section">
          <div className="section-wrap">
            <div className="section-heading">
              <span className="eyebrow">{t("pestsLabel")}</span>
              <h2>{t("pestsTitle")}</h2>
            </div>
            <div className="pest-grid">
              {pests.map((pest, i) => (
                <Link
                  className="pest-card"
                  href={`/portfolios/${pest.slug}`}
                  key={pest.slug}
                >
                  <SiteImage
                    id={`HOME-PEST-${pest.slug}-photo`}
                    locale={locale}
                    className="pest-image"
                    sizes="(max-width: 760px) 38vw, 17vw"
                    stretch
                    decorative
                  />
                  <div className="pest-card-copy">
                    <SiteImage
                      id={`HOME-PEST-${pest.slug}-icon`}
                      locale={locale}
                      className="pest-icon"
                      sizes="32px"
                      decorative
                    />
                    <h3>{locale === "en" ? pest.en : pest.pt}</h3>
                    <p>{(t.raw("pestDescriptions") as string[])[i]}</p>
                    <span className="text-link">
                      {locale === "en" ? "Learn more" : "Saiba mais"} ↗
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
        <section className="services-section section-wrap" id="services">
          <div className="section-heading section-heading-row">
            <div>
              <span className="eyebrow">{t("servicesLabel")}</span>
              <h2>{t("servicesTitle")}</h2>
            </div>
            <p>{t("servicesIntro")}</p>
          </div>
          <div className="service-grid">
            {homeServiceOrder
              .map((i) => services[i])
              .map((service) => (
                <Link
                  className="service-card"
                  href={`/service/${service.slug}`}
                  key={service.slug}
                >
                  <SiteImage
                    id={`HOME-SERVICE-${service.slug}`}
                    locale={locale}
                    className="service-card-image"
                    sizes="(max-width: 760px) 50vw, 25vw"
                    decorative
                  />
                  <div className="service-card-copy">
                    <h3>{locale === "en" ? service.en : service.pt}</h3>
                    <p>
                      {
                        (t.raw("serviceSummaries") as string[])[
                          services.indexOf(service)
                        ]
                      }
                    </p>
                    <span aria-hidden="true">↗</span>
                  </div>
                </Link>
              ))}
          </div>
        </section>
        <section className="testimonials">
          <div className="section-wrap">
            <div className="section-heading">
              <span className="eyebrow">{t("testimonialsLabel")}</span>
              <h2>{t("testimonialsTitle")}</h2>
            </div>
            <div className="testimonial-grid">
              {(t.raw("testimonialNames") as string[]).map((name, i) => (
                <article className="testimonial-card" key={name}>
                  <SiteImage
                    id={`HOME-TESTIMONIAL-${testimonialImages[i]}`}
                    locale={locale}
                    className="testimonial-image"
                    sizes="54px"
                    decorative
                  />
                  <p>“{(t.raw("testimonialQuotes") as string[])[i]}”</p>
                  {locale === "en" && (
                    <small className="translation-note">
                      {t("testimonialTranslation")}
                    </small>
                  )}
                  <h3>{name}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="blog-section section-wrap">
          <div className="section-heading section-heading-row">
            <div>
              <span className="eyebrow">{t("blogLabel")}</span>
              <h2>{t("blogTitle")}</h2>
            </div>
            <Link className="text-link" href="/blog">
              {locale === "en" ? "All articles" : "Ver todos os artigos"} ↗
            </Link>
          </div>
          <Link className="blog-card" href="/como-ratos-transmitem-doencas">
            <SiteImage
              id="HOME-BLOG-001"
              locale={locale}
              className="blog-image"
              sizes="(max-width: 760px) 100vw, 50vw"
              decorative
            />
            <span className="blog-copy">
              <small>
                {t("blogCategory")} · {t("blogDate")}
              </small>
              <strong>{t("blogArticle")}</strong>
              <span className="blog-summary">{t("blogSummary")}</span>
              <span className="text-link">
                {locale === "en" ? "Read more" : "Ler mais"} ↗
              </span>
            </span>
          </Link>
        </section>
        <section className="contact-section" id="contact">
          <SiteImage
            id="HOME-CONTACT-001"
            locale={locale}
            className="section-background"
            stretch
            decorative
          />
          <div className="section-wrap contact-grid">
            <div className="contact-copy">
              <span className="eyebrow">{t("contactLabel")}</span>
              <h2>{t("contactTitle")}</h2>
              <p>{t("contactIntro")}</p>
              <div className="contact-details">
                <a href={company.phoneHref}>
                  <SiteImage
                    id="GLOBAL-CONTACT-telefone"
                    locale={locale}
                    className="contact-icon"
                    sizes="20px"
                    decorative
                  />
                  {company.phone}
                </a>
                <a href={company.emailHref}>
                  <SiteImage
                    id="GLOBAL-CONTACT-email"
                    locale={locale}
                    className="contact-icon"
                    sizes="20px"
                    decorative
                  />
                  {company.email}
                </a>
                <span>
                  <SiteImage
                    id="GLOBAL-CONTACT-morada"
                    locale={locale}
                    className="contact-icon"
                    sizes="20px"
                    decorative
                  />
                  {company.streetAddress}, {company.city}
                </span>
                <span>
                  <SiteImage
                    id="GLOBAL-CONTACT-horario"
                    locale={locale}
                    className="contact-icon"
                    sizes="20px"
                    decorative
                  />
                  {company.openingHours}
                </span>
              </div>
            </div>
            <div className="contact-form">
              <h3>{t("formTitle")}</h3>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
