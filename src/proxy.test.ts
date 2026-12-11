import { NextRequest } from "next/server";
import { expect, it } from "vitest";
import proxy from "./proxy";

it("rewrites the Portuguese Home without adding a trailing slash", () => {
  const response = proxy(new NextRequest("http://localhost:3000/?source=home"));
  expect(response.headers.get("x-middleware-rewrite")).toBe(
    "http://localhost:3000/pt-PT?source=home",
  );
  expect(response.headers.get("vary")).toContain("Accept-Language");
});

it("negotiates an English request while keeping its path and query", () => {
  const response = proxy(
    new NextRequest("http://localhost:3000/service/desinfecao?source=home", {
      headers: { "accept-language": "en-GB" },
    }),
  );
  expect(response.status).toBe(307);
  expect(response.headers.get("location")).toBe(
    "http://localhost:3000/en/service/desinfecao?source=home",
  );
});

it("honors explicit paths and remembers a direct Portuguese visit", () => {
  const response = proxy(
    new NextRequest("http://localhost:3000/pt-PT", {
      headers: { "accept-language": "en-GB", "sec-fetch-mode": "navigate" },
    }),
  );
  expect(response.headers.get("x-middleware-next")).toBe("1");
  expect(response.cookies.get("NEXT_LOCALE")?.value).toBe("pt-PT");
  const english = proxy(
    new NextRequest("http://localhost:3000/en", {
      headers: { cookie: "NEXT_LOCALE=pt-PT" },
    }),
  );
  expect(english.headers.get("x-middleware-next")).toBe("1");
});
