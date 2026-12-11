"use client";

import { useEffect, useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import { SiteImage } from "./site-image";
import { Link, usePathname } from "@/i18n/navigation";
import { services, pests } from "@/content/services";

export function SiteHeader() {
  const t = useTranslations("navigation");
  const locale = useLocale();
  const pathname = usePathname();
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = header.current;
    if (!root) return;
    function closeOutside(event: PointerEvent) {
      for (const menu of root!.querySelectorAll<HTMLDetailsElement>(
        "details[open]",
      )) {
        if (event.target instanceof Node && !menu.contains(event.target))
          menu.open = false;
      }
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, []);
  const serviceLabel = (service: (typeof services)[number]) =>
    locale === "en" ? service.en : service.pt;
  const pestLabel = (pest: (typeof pests)[number]) =>
    locale === "en" ? pest.en : pest.pt;
  return (
    <header
      ref={header}
      className="site-header"
      onClick={(event) => {
        if (!(event.target instanceof Element) || !event.target.closest("a"))
          return;
        event.currentTarget
          .querySelectorAll<HTMLDetailsElement>("details[open]")
          .forEach((menu) => (menu.open = false));
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !(event.target instanceof Element))
          return;
        const menu = event.target.closest<HTMLDetailsElement>("details[open]");
        if (!menu) return;
        menu.open = false;
        menu.querySelector("summary")?.focus();
        event.preventDefault();
      }}
    >
      <Link
        className="wordmark"
        href="/"
        aria-label={"Adeus Pragas — " + t("home")}
      >
        <SiteImage
          id="GLOBAL-001"
          locale={locale}
          className="brand-image"
          sizes="160px"
          decorative
        />
      </Link>
      <nav
        className="desktop-nav"
        aria-label={locale === "en" ? "Main navigation" : "Navegação principal"}
      >
        <Link href="/" aria-current={pathname === "/" ? "page" : undefined}>
          {t("home")}
        </Link>
        <details
          className="nav-dropdown"
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse" && !event.currentTarget.open) {
              event.currentTarget.open = true;
              event.currentTarget.dataset.hover = "true";
            }
          }}
          onPointerLeave={(event) => {
            if (
              event.currentTarget.dataset.hover &&
              !event.currentTarget.contains(document.activeElement)
            )
              event.currentTarget.open = false;
            delete event.currentTarget.dataset.hover;
          }}
        >
          <summary
            onClick={(event) => {
              const menu = event.currentTarget.parentElement;
              if (menu?.dataset.hover) {
                event.preventDefault();
                delete menu.dataset.hover;
              }
            }}
          >
            {t("services")} <span aria-hidden="true">⌄</span>
          </summary>
          <div className="dropdown-panel">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/service/${service.slug}`}
                aria-current={
                  pathname === `/service/${service.slug}` ? "page" : undefined
                }
              >
                {serviceLabel(service)}
              </Link>
            ))}
          </div>
        </details>
        <details
          className="nav-dropdown"
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse" && !event.currentTarget.open) {
              event.currentTarget.open = true;
              event.currentTarget.dataset.hover = "true";
            }
          }}
          onPointerLeave={(event) => {
            if (
              event.currentTarget.dataset.hover &&
              !event.currentTarget.contains(document.activeElement)
            )
              event.currentTarget.open = false;
            delete event.currentTarget.dataset.hover;
          }}
        >
          <summary
            onClick={(event) => {
              const menu = event.currentTarget.parentElement;
              if (menu?.dataset.hover) {
                event.preventDefault();
                delete menu.dataset.hover;
              }
            }}
          >
            {t("pests")} <span aria-hidden="true">⌄</span>
          </summary>
          <div className="dropdown-panel">
            {pests.map((pest) => (
              <Link
                key={pest.slug}
                href={`/portfolios/${pest.slug}`}
                aria-current={
                  pathname === `/portfolios/${pest.slug}` ? "page" : undefined
                }
              >
                {pestLabel(pest)}
              </Link>
            ))}
          </div>
        </details>
        <Link
          href="/blog"
          aria-current={pathname === "/blog" ? "page" : undefined}
        >
          {t("blog")}
        </Link>
        <Link
          href="/quem-somos"
          aria-current={pathname === "/quem-somos" ? "page" : undefined}
        >
          {t("about")}
        </Link>
        <Link
          href="/contact"
          aria-current={pathname === "/contact" ? "page" : undefined}
        >
          {t("contact")}
        </Link>
      </nav>
      <Link
        className="header-cta"
        href={
          pathname === "/" || pathname.startsWith("/service/")
            ? "#contact"
            : "/#contact"
        }
      >
        {t("quote")} <span aria-hidden="true">↗</span>
      </Link>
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
          <Link href="/" aria-current={pathname === "/" ? "page" : undefined}>
            {t("home")}
          </Link>
          <details>
            <summary>{t("services")}</summary>
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/service/${service.slug}`}
                aria-current={
                  pathname === `/service/${service.slug}` ? "page" : undefined
                }
              >
                {serviceLabel(service)}
              </Link>
            ))}
          </details>
          <details>
            <summary>{t("pests")}</summary>
            {pests.map((pest) => (
              <Link
                key={pest.slug}
                href={`/portfolios/${pest.slug}`}
                aria-current={
                  pathname === `/portfolios/${pest.slug}` ? "page" : undefined
                }
              >
                {pestLabel(pest)}
              </Link>
            ))}
          </details>
          <Link
            href="/blog"
            aria-current={pathname === "/blog" ? "page" : undefined}
          >
            {t("blog")}
          </Link>
          <Link
            href="/quem-somos"
            aria-current={pathname === "/quem-somos" ? "page" : undefined}
          >
            {t("about")}
          </Link>
          <Link
            href="/contact"
            aria-current={pathname === "/contact" ? "page" : undefined}
          >
            {t("contact")}
          </Link>
        </nav>
      </details>
    </header>
  );
}
