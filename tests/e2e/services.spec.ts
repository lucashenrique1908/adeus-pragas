import { expect, test } from "@playwright/test";

test("each confirmed service URL renders its service heading", async ({
  page,
}) => {
  test.setTimeout(90_000);
  const slugs = [
    "desbaratizacao",
    "desratizacao",
    "tratamento-de-percevejos",
    "tratamento-de-termitas",
    "controlo-de-formigas",
    "controlo-do-peixinho-prata",
    "desinfecao",
  ];
  for (const slug of slugs) {
    await page.goto(`/service/${slug}`);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  }
  await page.goto("/service/desbaratizacao");
  const faq = page.getByText("Por onde entram as baratas?", { exact: true });
  await faq.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByText(/Podem entrar por ralos/)).toBeVisible();
});

test("unimplemented pest pages are identified instead of simulated", async ({
  page,
}) => {
  await page.goto("/portfolios/baratas");
  await expect(page.getByText("NÃO IMPLEMENTADA")).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Baratas");
});
