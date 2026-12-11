import { pests, services } from "../content/services";

type Asset = {
  path: string;
  section: string;
  description: string;
  width: number;
  height: number;
  fit: "cover" | "contain";
  position: string;
  priority: boolean;
  type: "image" | "icon" | "font";
  alt: { pt: string; en: string };
} & (
  | { status: "pending"; rights: "pending" }
  | { status: "available" | "verified"; rights: "authorized" }
);

function pending(
  path: string,
  section: string,
  description: string,
  width: number,
  height: number,
  options: Partial<
    Pick<Asset, "fit" | "position" | "priority" | "type" | "alt">
  > = {},
): Asset {
  return {
    path,
    section,
    description,
    width,
    height,
    fit: "cover",
    position: "center",
    priority: false,
    type: "image",
    alt: { pt: "", en: "" },
    status: "pending",
    rights: "pending",
    ...options,
  };
}

export const assets = {
  "GLOBAL-001": pending(
    "/logos/header.webp",
    "Header",
    "Logótipo principal",
    160,
    48,
    { fit: "contain" },
  ),
  "GLOBAL-002": pending(
    "/logos/footer.webp",
    "Footer",
    "Logótipo de rodapé",
    160,
    48,
    { fit: "contain" },
  ),
  "GLOBAL-003": pending(
    "/icons/favicon.ico",
    "Navegador",
    "Favicon original",
    32,
    32,
    { type: "icon", fit: "contain" },
  ),
  "GLOBAL-FONT-001": pending(
    "/fonts/original.woff2",
    "Global",
    "Família tipográfica original",
    0,
    0,
    { type: "font" },
  ),
  "HOME-HERO-001": pending(
    "/images/home/hero/panorama.webp",
    "Home › Hero",
    "Panorama de Lisboa",
    1920,
    720,
    { priority: true },
  ),
  "HOME-HERO-002": pending(
    "/images/home/hero/profissional.webp",
    "Home › Hero",
    "Profissional de controlo de pragas",
    660,
    760,
    {
      fit: "contain",
      position: "bottom",
      alt: {
        pt: "Profissional de controlo de pragas",
        en: "Pest control professional",
      },
    },
  ),
  "HOME-HERO-003": pending(
    "/images/home/hero/selo.webp",
    "Home › Hero",
    "Selo circular",
    180,
    180,
    { fit: "contain" },
  ),
  "HOME-PROCESS-001": pending(
    "/images/home/process/avaliacao.webp",
    "Home › Processo",
    "Avaliação no local",
    224,
    224,
  ),
  "HOME-PROCESS-002": pending(
    "/images/home/process/tratamento.webp",
    "Home › Processo",
    "Tratamento à medida",
    224,
    224,
  ),
  "HOME-PROCESS-003": pending(
    "/images/home/process/acompanhamento.webp",
    "Home › Processo",
    "Acompanhamento e prevenção",
    224,
    224,
  ),
  "HOME-PROCESS-DECOR": pending(
    "/images/home/process/ligacao.webp",
    "Home › Processo",
    "Decoração de ligação entre etapas",
    160,
    48,
    { fit: "contain" },
  ),
  "HOME-BLOG-001": pending(
    "/images/home/blog/ratos.webp",
    "Home › Blog",
    "Imagem do artigo sobre ratos",
    840,
    540,
  ),
  "HOME-CONTACT-001": pending(
    "/images/home/contact/fundo.webp",
    "Home › Contactos",
    "Fundo da secção de contactos",
    1440,
    640,
  ),
  "GLOBAL-FOOTER-BACKGROUND": pending(
    "/images/backgrounds/footer.webp",
    "Footer",
    "Elemento decorativo do rodapé",
    1440,
    500,
  ),
  "GLOBAL-NEWSLETTER-001": pending(
    "/images/backgrounds/newsletter.webp",
    "Footer › Newsletter",
    "Elemento decorativo da newsletter",
    440,
    240,
  ),
  ...Object.fromEntries(
    pests.flatMap((pest) => [
      [
        `HOME-PEST-${pest.slug}-photo`,
        pending(
          `/images/home/pests/${pest.slug}.webp`,
          "Home › Pragas",
          pest.pt,
          480,
          480,
        ),
      ],
      [
        `HOME-PEST-${pest.slug}-icon`,
        pending(
          `/icons/${pest.slug}.webp`,
          "Home › Pragas",
          `Ícone de ${pest.pt}`,
          80,
          80,
          { type: "icon", fit: "contain" },
        ),
      ],
    ]),
  ),
  ...Object.fromEntries(
    services.flatMap((service) => [
      [
        `HOME-SERVICE-${service.slug}`,
        pending(
          `/images/home/services/${service.slug}.webp`,
          "Home › Serviços",
          service.pt,
          640,
          420,
        ),
      ],
      [
        `SERVICE-${service.slug}-banner`,
        pending(
          `/images/services/${service.slug}/banner.webp`,
          service.pt,
          "Banner",
          1440,
          540,
          { priority: true },
        ),
      ],
      [
        `SERVICE-${service.slug}-body`,
        pending(
          `/images/services/${service.slug}/conteudo.webp`,
          service.pt,
          "Fotografia de conteúdo",
          880,
          550,
        ),
      ],
    ]),
  ),
  ...Object.fromEntries(
    ["filipa", "rui", "catarina", "joao"].map((id) => [
      `HOME-TESTIMONIAL-${id}`,
      pending(
        `/images/home/testimonials/${id}.webp`,
        "Home › Testemunhos",
        "Retrato do testemunho",
        120,
        120,
      ),
    ]),
  ),
  ...Object.fromEntries(
    ["telefone", "email", "morada", "horario"].map((id) => [
      `GLOBAL-CONTACT-${id}`,
      pending(
        `/icons/${id}.webp`,
        "Home e serviços › Contactos",
        `Ícone de ${id}`,
        40,
        40,
        { type: "icon", fit: "contain" },
      ),
    ]),
  ),
} satisfies Record<string, Asset>;

export type AssetId =
  | keyof typeof assets
  | `HOME-PEST-${(typeof pests)[number]["slug"]}-${"photo" | "icon"}`
  | `HOME-SERVICE-${(typeof services)[number]["slug"]}`
  | `SERVICE-${(typeof services)[number]["slug"]}-${"banner" | "body"}`
  | `HOME-TESTIMONIAL-${"filipa" | "rui" | "catarina" | "joao"}`
  | `GLOBAL-CONTACT-${"telefone" | "email" | "morada" | "horario"}`;

export function getAsset(id: AssetId): Asset {
  const asset = (assets as Record<AssetId, Asset>)[id];
  return asset;
}

export function assetSource(asset: Asset) {
  return asset.status === "pending" ? undefined : asset.path;
}
