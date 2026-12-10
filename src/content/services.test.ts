import { describe, expect, it } from "vitest";
import { pests, services } from "./services";

describe("confirmed route catalogs", () => {
  it("contains the seven service URLs in the agreed order", () => {
    expect(services.map(({ slug }) => slug)).toEqual([
      "desbaratizacao",
      "desratizacao",
      "tratamento-de-percevejos",
      "tratamento-de-termitas",
      "controlo-de-formigas",
      "controlo-do-peixinho-prata",
      "desinfecao",
    ]);
  });

  it("keeps service slugs unique and usable as paths", () => {
    const slugs = services.map(({ slug }) => slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(slugs.every((slug) => /^[a-z0-9-]+$/.test(slug))).toBe(true);
  });

  it("uses the publicly observed pest portfolio slugs", () => {
    expect(pests.map(({ slug }) => slug)).toEqual([
      "baratas",
      "ratos",
      "termitas",
      "persevejos-de-cama",
      "formigas",
      "peixinho-prata",
    ]);
  });
});
