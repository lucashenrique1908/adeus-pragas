import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { services, pests } from "@/content/services";

export async function SiteHeader() {
  const t = await getTranslations("navigation");
  const locale = await getLocale();
  const serviceLabel = (service: (typeof services)[number]) =>
    locale === "en" ? service.en : service.pt;
  const pestLabel = (pest: (typeof pests)[number]) =>
    locale === "en" ? pest.en : pest.pt;
  return (
    <header className="site-header">
      <Link className="wordmark" href="/" aria-label="Adeus Pragas — início">
        <span>adeus</span>
        <b>pragas</b>
        <i>●</i>
      </Link>
      <nav className="desktop-nav" aria-label="Navegação principal">
        <Link href="/">{t("home")}</Link>
        <details className="nav-dropdown">
          <summary>
            {t("services")} <span aria-hidden="true">⌄</span>
          </summary>
          <div className="dropdown-panel">
            {services.map((service) => (
              <Link key={service.slug} href={`/service/${service.slug}`}>
                {serviceLabel(service)}
              </Link>
            ))}
          </div>
        </details>
        <details className="nav-dropdown">
          <summary>
            {t("pests")} <span aria-hidden="true">⌄</span>
          </summary>
          <div className="dropdown-panel">
            {pests.map((pest) => (
              <Link key={pest.slug} href={`/portfolios/${pest.slug}`}>
                {pestLabel(pest)}
              </Link>
            ))}
          </div>
        </details>
        <Link href="/blog">{t("blog")}</Link>
        <Link href="/quem-somos">{t("about")}</Link>
        <Link href="/contact">{t("contact")}</Link>
      </nav>
      <a className="header-cta" href="#contact">
        {t("quote")} <span aria-hidden="true">↗</span>
      </a>
      <details className="mobile-nav">
        <summary aria-label={locale === "en" ? "Open menu" : "Abrir menu"}>
          <span></span>
          <span></span>
          <span></span>
        </summary>
        <nav
          aria-label={
            locale === "en" ? "Main navigation" : "Navegação principal"
          }
        >
          <Link href="/">{t("home")}</Link>
          <details>
            <summary>{t("services")}</summary>
            {services.map((service) => (
              <Link key={service.slug} href={`/service/${service.slug}`}>
                {serviceLabel(service)}
              </Link>
            ))}
          </details>
          <details>
            <summary>{t("pests")}</summary>
            {pests.map((pest) => (
              <Link key={pest.slug} href={`/portfolios/${pest.slug}`}>
                {pestLabel(pest)}
              </Link>
            ))}
          </details>
          <Link href="/blog">{t("blog")}</Link>
          <Link href="/quem-somos">{t("about")}</Link>
          <Link href="/contact">{t("contact")}</Link>
        </nav>
      </details>
    </header>
  );
}
