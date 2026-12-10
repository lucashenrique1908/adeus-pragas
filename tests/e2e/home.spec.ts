import { expect, test } from "@playwright/test";

test("Home loads the original headings and seven service links", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Proteja Sua Casa e seu Negócio, dê adeus às Pragas",
  );
  await expect(page.locator(".service-card")).toHaveCount(7);
  await expect(
    page.getByRole("link", { name: /Desbaratização/ }).first(),
  ).toHaveAttribute("href", "/service/desbaratizacao");
});

test("English home is available at its locale-prefixed URL", async ({
  page,
}) => {
  await page.goto("/en/");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Protect your home and business. Say goodbye to pests",
  );
});
