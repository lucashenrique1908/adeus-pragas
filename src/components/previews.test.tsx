// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, expect, it } from "vitest";
import { ContactForm, NewsletterForm } from "./preview-forms";
import { SiteImage } from "./site-image";
import messages from "../messages/en.json";

afterEach(cleanup);

function preview(children: React.ReactNode) {
  return render(
    <NextIntlClientProvider locale="en" messages={messages} timeZone="UTC">
      {children}
    </NextIntlClientProvider>,
  );
}

it("reserves placeholder geometry without requesting an image", () => {
  const { container } = render(<SiteImage id="HOME-HERO-003" locale="en" />);
  expect(container.querySelector("[data-asset]")).toHaveStyle({
    aspectRatio: "180 / 180",
  });
  expect(container.querySelector("img")).toBeNull();
});

it("focuses the first invalid contact control and takes a service default", async () => {
  const user = userEvent.setup();
  preview(<ContactForm initialService="desinfecao" />);
  expect(screen.getByLabelText("Service type")).toHaveValue("desinfecao");
  await user.click(screen.getByRole("button", { name: "Validate locally" }));
  expect(screen.getByLabelText(/Full name/)).toHaveFocus();
  expect(screen.getByLabelText(/Full name/)).toHaveAccessibleDescription(
    "Required field",
  );
  expect(screen.queryByRole("form")).toBeNull();
});

it("requires newsletter consent even when email is valid", async () => {
  const user = userEvent.setup();
  const { container } = preview(<NewsletterForm />);
  const region = within(container);
  await user.click(region.getByLabelText("Email"));
  await user.paste("test@example.com");
  await user.click(region.getByRole("button", { name: "Validate locally" }));
  expect(region.getByRole("checkbox")).toHaveFocus();
  expect(region.getByRole("alert")).toHaveTextContent("Tick the consent");
  await user.click(region.getByRole("checkbox"));
  await user.click(region.getByRole("button", { name: "Validate locally" }));
  expect(region.getByRole("status")).toHaveTextContent(
    "Nothing was sent or saved",
  );
});
