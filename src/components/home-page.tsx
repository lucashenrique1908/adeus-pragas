import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { services, pests } from "@/content/services";
import { company } from "@/config/company";

export async function HomePage() {
  const t = await getTranslations("home");
  const f = await getTranslations("form");
  const locale = await getLocale();
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow">{t("eyebrow")}</span>
            <h1>{t("title")}</h1>
            <p>{t("intro")}</p>
            <a className="button button-orange" href="#contact">
              {t("contact")} <span aria-hidden="true">↗</span>
            </a>
            <a className="hero-phone" href={company.phoneHref}>
              {company.phone}
            </a>
          </div>
          <div
            className="hero-art"
            role="img"
            aria-label={
              locale === "en"
                ? "Original hero image pending rights confirmation"
                : "Imagem original da página inicial pendente de confirmação de direitos"
            }
          >
            <span className="hero-art-note">
              {locale === "en"
                ? "Original image pending rights confirmation"
                : "Imagem original pendente de confirmação de direitos"}
            </span>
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
                <div
                  className="process-image-placeholder"
                  role="img"
                  aria-label={
                    locale === "en"
                      ? "Original image pending"
                      : "Imagem original pendente"
                  }
                ></div>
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
                  <div
                    className="pest-image"
                    role="img"
                    aria-label={
                      locale === "en"
                        ? "Original photo pending"
                        : "Fotografia original pendente"
                    }
                  >
                    <span className="image-note">
                      {locale === "en"
                        ? "Original photo pending"
                        : "Fotografia original pendente"}
                    </span>
                  </div>
                  <div className="pest-card-copy">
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
        <section className="services-section section-wrap">
          <div className="section-heading section-heading-row">
            <div>
              <span className="eyebrow">{t("servicesLabel")}</span>
              <h2>{t("servicesTitle")}</h2>
            </div>
            <p>{t("servicesIntro")}</p>
          </div>
          <div className="service-grid">
            {services.map((service, i) => (
              <Link
                className="service-card"
                href={`/service/${service.slug}`}
                key={service.slug}
              >
                <div
                  className="service-card-image"
                  role="img"
                  aria-label={
                    locale === "en"
                      ? "Original photo pending"
                      : "Fotografia original pendente"
                  }
                >
                  <span className="image-note">
                    {locale === "en"
                      ? "Original photo pending"
                      : "Fotografia original pendente"}
                  </span>
                </div>
                <div className="service-card-copy">
                  <h3>{locale === "en" ? service.en : service.pt}</h3>
                  <p>{(t.raw("serviceSummaries") as string[])[i]}</p>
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
            <span className="blog-image">
              <span className="image-note">
                {locale === "en"
                  ? "Original photo pending"
                  : "Fotografia original pendente"}
              </span>
            </span>
            <span className="blog-copy">
              <small>
                {t("blogCategory")} · {t("blogDate")}
              </small>
              <strong>{t("blogArticle")}</strong>
              <span className="text-link">
                {locale === "en" ? "Read more" : "Ler mais"} ↗
              </span>
            </span>
          </Link>
        </section>
        <section className="contact-section" id="contact">
          <div className="section-wrap contact-grid">
            <div className="contact-copy">
              <span className="eyebrow">{t("contactLabel")}</span>
              <h2>{t("contactTitle")}</h2>
              <p>{t("contactIntro")}</p>
              <div className="contact-details">
                <a href={company.phoneHref}>{company.phone}</a>
                <a href={company.emailHref}>{company.email}</a>
                <span>
                  {company.streetAddress}, {company.city}
                </span>
                <span>{company.openingHours}</span>
              </div>
            </div>
            <div className="contact-form">
              <h3>{t("formTitle")}</h3>
              <fieldset disabled>
                <div className="form-grid">
                  <label>
                    {f("name")}
                    <input type="text" />
                  </label>
                  <label>
                    {f("email")}
                    <input type="email" />
                  </label>
                  <label>
                    {f("phone")}
                    <input type="tel" />
                  </label>
                  <label>
                    {f("nif")}
                    <input type="text" />
                  </label>
                  <label>
                    {f("service")}
                    <select defaultValue="">
                      <option value="">{f("select")}</option>
                      {services.map((s) => (
                        <option key={s.slug}>
                          {locale === "en" ? s.en : s.pt}
                        </option>
                      ))}
                      <option>{f("other")}</option>
                    </select>
                  </label>
                  <label>
                    {f("request")}
                    <select defaultValue="">
                      <option value="">{f("select")}</option>
                      <option>{f("new")}</option>
                      <option>{f("existing")}</option>
                    </select>
                  </label>
                  <label className="form-message">
                    {f("message")}
                    <textarea rows={3} />
                  </label>
                </div>
                <button className="button button-orange" type="button">
                  {f("submit")} ↗
                </button>
              </fieldset>
              <p className="form-notice">{t("formUnavailable")}</p>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
