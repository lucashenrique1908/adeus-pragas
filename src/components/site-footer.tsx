import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { services } from "@/content/services";
import { company } from "@/config/company";

import { SiteImage } from "./site-image";
import { NewsletterForm } from "./preview-forms";

export async function SiteFooter() {
  const t = await getTranslations("footer");
  const n = await getTranslations("navigation");
  const h = await getTranslations("home");
  const locale = await getLocale();
  return (
    <footer className="site-footer">
      <SiteImage
        id="GLOBAL-FOOTER-BACKGROUND"
        locale={locale}
        className="section-background"
        stretch
        decorative
      />
      <section className="newsletter">
        <SiteImage
          id="GLOBAL-NEWSLETTER-001"
          locale={locale}
          className="newsletter-image"
          sizes="160px"
          decorative
        />
        <div>
          <span className="eyebrow">
            {locale === "en" ? "STAY IN TOUCH" : "MANTENHA-SE A PAR"}
          </span>
          <h2>{h("newsletter")}</h2>
        </div>
        <NewsletterForm />
      </section>
      <div className="footer-grid">
        <div className="footer-brand">
          <Link
            className="wordmark wordmark-light"
            href="/"
            aria-label="Adeus Pragas"
          >
            <SiteImage
              id="GLOBAL-002"
              locale={locale}
              className="brand-image"
              sizes="160px"
              decorative
            />
          </Link>
          <p>{t("company")}</p>
        </div>
        <div>
          <h3>{t("services")}</h3>
          {services.map((s) => (
            <Link key={s.slug} href={`/service/${s.slug}`}>
              {locale === "en" ? s.en : s.pt}
            </Link>
          ))}
        </div>
        <div>
          <h3>{t("useful")}</h3>
          <Link href="/faq">FAQ</Link>
          <Link href="/quem-somos">{n("about")}</Link>
          <a
            href="https://www.livroreclamacoes.pt/"
            target="_blank"
            rel="noreferrer"
          >
            {t("complaints")} ↗
          </a>
          <Link href="/politica-de-privacidade">{t("privacy")}</Link>
        </div>
        <div>
          <h3>{t("contact")}</h3>
          <span>
            {company.streetAddress}, {company.city}
          </span>
          <a href={company.phoneHref}>{company.phone}</a>
          <a href={company.emailHref}>{company.email}</a>
          <span>{company.openingHours}</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} {t("copyright")}
        </span>
        <span>
          {locale === "en"
            ? "Website reconstruction"
            : "Reconstrução do website"}
        </span>
      </div>
    </footer>
  );
}
