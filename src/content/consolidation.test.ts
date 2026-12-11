import { describe, expect, it } from "vitest";
import { assets, assetSource, getAsset } from "../config/assets";
import { localizedMetadata } from "../config/metadata";
import { company } from "../config/company";
import { preferredLocale } from "../i18n/preferred-locale";
import {
  contactSchema,
  emailSchema,
  nifSchema,
  newsletterSchema,
  phoneSchema,
} from "./form-validation";
import { pests, services } from "./services";
import en from "../messages/en.json";
import pt from "../messages/pt.json";

describe("assets and company", () => {
  it("allocates local, distinct assets for each service and pest", () => {
    expect(new Set(Object.values(assets).map((asset) => asset.path)).size).toBe(
      Object.keys(assets).length,
    );
    for (const { slug } of services)
      for (const section of ["banner", "body"] as const) {
        expect(getAsset(`SERVICE-${slug}-${section}`).path).toContain(
          `/images/services/${slug}/`,
        );
      }
    for (const { slug } of pests) {
      expect(getAsset(`HOME-PEST-${slug}-icon`).type).toBe("icon");
      expect(assetSource(getAsset(`HOME-PEST-${slug}-photo`))).toBeUndefined();
    }
  });
  it("resolves authorized assets", () => {
    expect(
      assetSource({
        ...getAsset("GLOBAL-001"),
        status: "verified",
        rights: "authorized",
      }),
    ).toBe("/logos/header.webp");
  });
  it("keeps contact display and links consistent", () => {
    expect(company.phoneHref).toBe(`tel:${company.phone.replaceAll(" ", "")}`);
    expect(company.emailHref).toBe(`mailto:${company.email}`);
  });
});

describe("locale and metadata", () => {
  it.each([
    ["en-GB,pt;q=0.8", undefined, "en"],
    ["en;q=0, pt;q=0.3", undefined, "pt-PT"],
    ["pt-BR;q=0.9,en;q=0.5", undefined, "pt-PT"],
    ["fr-FR", undefined, "pt-PT"],
    ["fr, en ; q = 0.6", undefined, "en"],
    ["en;q=2", undefined, "pt-PT"],
    ["pt", "en", "en"],
    ["en", "pt-PT", "pt-PT"],
    ["eng, pt", "invalid", "pt-PT"],
  ])("negotiates %s with saved preference %s", (header, saved, locale) => {
    expect(preferredLocale(header, saved)).toBe(locale);
  });
  it("preserves explicit English and Portuguese paths in SEO", () => {
    expect(localizedMetadata("en", "/", "Home", "Intro").alternates).toEqual({
      canonical: "/en",
      languages: { "pt-PT": "/", "x-default": "/", en: "/en" },
    });
    expect(
      localizedMetadata(
        "pt-PT",
        "/service/desinfecao",
        "Desinfeção",
        "Descrição",
      ).openGraph,
    ).toMatchObject({ url: "/service/desinfecao", locale: "pt_PT" });
  });
  it("ships equivalent translation namespaces and list lengths", () => {
    for (const name of Object.keys(pt) as (keyof typeof pt)[]) {
      expect(Object.keys(en[name]).sort()).toEqual(
        Object.keys(pt[name]).sort(),
      );
    }
    for (const messages of [en, pt]) {
      expect(messages.home.serviceSummaries).toHaveLength(services.length);
      expect(messages.home.pestDescriptions).toHaveLength(pests.length);
      expect(messages.home.testimonialNames).toHaveLength(
        messages.home.testimonialQuotes.length,
      );
    }
  });
});

describe("preview input validation", () => {
  it.each(["teste@example.com", " nome+teste@example.org "])(
    "accepts email %s",
    (value) => expect(emailSchema.safeParse(value).success).toBe(true),
  );
  it.each(["", "teste@", "teste<@example.com", "teste example.com"])(
    "rejects email %s",
    (value) => expect(emailSchema.safeParse(value).success).toBe(false),
  );
  it.each(["+351 900 000 000", "(900) 000-000"])("accepts phone %s", (value) =>
    expect(phoneSchema.safeParse(value).success).toBe(true),
  );
  it.each(["", "+351", "3519000000000000", "900000000x", "9+00000000"])(
    "rejects phone %s",
    (value) => expect(phoneSchema.safeParse(value).success).toBe(false),
  );
  it.each(["", "123456789", " 123456789 "])(
    "accepts optional/checksummed NIF %s",
    (value) => expect(nifSchema.safeParse(value).success).toBe(true),
  );
  it.each(["000000000", "111111111", "123456788", "12345678X", "423456780"])(
    "rejects NIF %s",
    (value) => expect(nifSchema.safeParse(value).success).toBe(false),
  );
  it("requires a catalogue service or other and a supported request type", () => {
    const data = {
      name: "Pessoa Fictícia",
      email: "teste@example.com",
      phone: "900000000",
      nif: "",
      message: "",
      service: "other",
      request: "existing",
    };
    expect(contactSchema.safeParse(data).success).toBe(true);
    expect(
      contactSchema.safeParse({
        ...data,
        service: services[0].slug,
        request: "new",
      }).success,
    ).toBe(true);
    expect(
      contactSchema.safeParse({
        ...data,
        service: "unknown",
        request: "unknown",
      }).success,
    ).toBe(false);
  });
  it("validates consent without accepting a malformed email", () => {
    expect(
      newsletterSchema.safeParse({ email: "teste@example.com", consent: true })
        .success,
    ).toBe(true);
    expect(
      newsletterSchema.safeParse({ email: "teste@example.com", consent: false })
        .success,
    ).toBe(false);
    expect(
      newsletterSchema.safeParse({ email: "@", consent: true }).success,
    ).toBe(false);
  });
});
