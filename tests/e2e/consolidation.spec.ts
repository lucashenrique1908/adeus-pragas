import { expect, test } from "@playwright/test";
import { services } from "../../src/content/services";

const widths = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920];

for (const locale of ["pt-PT", "en"] as const) {
  for (const service of [null, ...services]) {
    const slug = service?.slug ?? "home";
    test(`${locale} ${slug}: viewport matrix, metadata and local assets`, async ({
      page,
    }, info) => {
      test.setTimeout(60_000);
      const issues: string[] = [];
      page.on("pageerror", (error) => issues.push(error.message));
      page.on("console", (message) => {
        if (["error", "warning"].includes(message.type()))
          issues.push(message.text());
      });
      page.on("response", (response) => {
        if (response.status() >= 400)
          issues.push(`${response.status()} ${response.url()}`);
      });
      page.on("requestfailed", (request) => {
        if (request.failure()?.errorText !== "net::ERR_ABORTED")
          issues.push(`${request.failure()?.errorText} ${request.url()}`);
      });
      const base = locale === "en" ? "/en" : "";
      const path = service ? `${base}/service/${service.slug}` : base || "/";
      const response = await page.goto(path, { waitUntil: "load" });
      expect(response?.ok()).toBe(true);
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await expect(page.locator("meta[name=robots]")).toHaveAttribute(
        "content",
        "noindex, nofollow",
      );
      const canonical = await page
        .locator("link[rel=canonical]")
        .getAttribute("href");
      expect(new URL(canonical ?? "about:blank").href).toBe(
        `https://adeuspragas.pt${path}`,
      );
      await expect(page.locator('meta[property="og:description"]')).toHaveCount(
        1,
      );
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
      await expect(page.locator("[data-asset]").first()).toBeVisible();
      for (const width of widths) {
        await page.setViewportSize({ width, height: 900 });
        const overflow = await page.evaluate(() => {
          if (document.documentElement.scrollWidth <= window.innerWidth)
            return [];
          return [...document.querySelectorAll("body *")]
            .filter(
              (el) => el.getBoundingClientRect().right > window.innerWidth + 1,
            )
            .map((el) => el.tagName + "." + el.className)
            .slice(0, 20);
        });
        expect(overflow, path + " at " + width + "px").toEqual([]);
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth),
        ).toBeLessThanOrEqual(width);
        await expect(page.locator("header")).toBeVisible();
        await expect(page.locator("footer")).toBeVisible();
        await expect(page.locator("#contact")).toBeVisible();
        if ([375, 768, 1440].includes(width)) {
          await page.screenshot({
            path: info.outputPath(`${locale}-${slug}-${width}.png`),
            fullPage: true,
            animations: "disabled",
            caret: "initial",
          });
        }
      }
      expect(issues).toEqual([]);
    });
  }
}

for (const [locale, expected] of [
  ["pt-PT", "pt-PT"],
  ["en-US", "en"],
  ["fr-FR", "pt-PT"],
]) {
  test(`detects ${locale} as ${expected}`, async ({ browser, baseURL }) => {
    const page = await browser.newPage({ locale, baseURL });
    try {
      await page.goto("/");
      await expect(page.locator("html")).toHaveAttribute("lang", expected);
      if (expected === "en") await expect(page).toHaveURL(/\/en$/);
      await page.goto("/en");
      await expect(page.locator("html")).toHaveAttribute("lang", "en");
    } finally {
      await page.close();
    }
  });
}

test("desktop disclosures support focus, Escape, hover, outside click and localized navigation", async ({
  page,
}, info) => {
  await page.goto("/en");
  const nav = page.locator(".desktop-nav");
  const services = nav.locator("summary").filter({ hasText: "Services" });
  await services.focus();
  await page.keyboard.press("Enter");
  await expect(nav.getByText("Cockroach control")).toBeVisible();
  await page.screenshot({
    caret: "initial",
    path: info.outputPath("desktop-services.png"),
  });
  await page.keyboard.press("Tab");
  await expect(nav.getByText("Cockroach control")).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(services).toBeFocused();
  await expect(nav.getByText("Cockroach control")).toBeHidden();
  await nav.locator("summary").filter({ hasText: "Pests" }).hover();
  await expect(nav.getByText("Cockroaches")).toBeVisible();
  await page.getByRole("heading", { level: 1 }).click();
  await expect(nav.getByText("Cockroaches")).toBeHidden();
  await services.hover();
  await nav.getByText("Cockroach control").click();
  await expect(page).toHaveURL(/\/en\/service\/desbaratizacao$/);
  await expect(nav.getByText("Cockroach control")).toHaveAttribute(
    "aria-current",
    "page",
  );
});

test("an explicit Portuguese visit preserves Portuguese navigation with an English browser", async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({ locale: "en-US", baseURL });
  try {
    await page.goto("/pt-PT");
    await expect(page.locator("html")).toHaveAttribute("lang", "pt-PT");
    await page.locator(".service-card").first().click();
    await expect(page).toHaveURL(/\/service\/desbaratizacao$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "pt-PT");
    await page.goto("/en");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
  } finally {
    await page.close();
  }
});

test("mobile menu, validation and newsletter operate locally", async ({
  page,
  request,
}, info) => {
  await page.setViewportSize({ width: 375, height: 900 });
  await page.goto("/");
  const menu = page.getByLabel("Abrir menu");
  await menu.focus();
  await page.keyboard.press("Enter");
  const nav = page.locator(".mobile-nav nav");
  await nav.getByText("Serviços", { exact: true }).click();
  await expect(nav.getByText("Desbaratização")).toBeVisible();
  await page.screenshot({
    caret: "initial",
    path: info.outputPath("mobile-services.png"),
  });
  await page.keyboard.press("Escape");
  await expect(nav.getByText("Desbaratização")).toBeHidden();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await expect(nav).toBeHidden();

  const contact = page.locator("#contact");
  await contact.getByRole("button", { name: "Validar localmente" }).click();
  await expect(contact.getByLabel("Nome completo")).toHaveAttribute(
    "aria-invalid",
    "true",
  );
  await expect(contact.getByLabel("Nome completo")).toBeFocused();
  await contact.getByLabel("Nome completo").fill("Pessoa Fictícia");
  await contact.getByLabel("E-mail").fill("teste@example.com");
  await contact.getByLabel("Telemóvel").fill("+351 900 000 000");
  await contact.getByLabel("Tipo de serviço").selectOption("other");
  await contact.getByLabel("Tipo de pedido").selectOption("new");
  await contact.getByRole("button", { name: "Validar localmente" }).click();
  await expect(contact.getByRole("status")).toContainText(
    "Nenhum dado foi enviado",
  );

  const newsletter = page.locator(".newsletter");
  await newsletter.getByRole("button", { name: "Validar localmente" }).click();
  await expect(newsletter.getByRole("alert")).toHaveCount(2);
  await newsletter
    .getByLabel("E-mail", { exact: true })
    .fill("teste@example.com");
  await newsletter.getByRole("checkbox").check();
  await newsletter.getByRole("button", { name: "Validar localmente" }).click();
  await expect(newsletter.getByRole("status")).toContainText(
    "Nenhum dado foi enviado",
  );
  await expect(
    page.getByRole("link", { name: /Livro de Reclamações/ }),
  ).toHaveAttribute("href", "https://www.livroreclamacoes.pt/");
  expect((await request.get("/favicon.ico")).ok()).toBe(true);
  expect((await request.get("/rota-inexistente/blog")).status()).toBe(404);
  expect((await request.get("/service/inexistente")).status()).toBe(404);
});
