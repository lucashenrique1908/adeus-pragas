import type { Metadata } from "next";

export function localizedMetadata(
  locale: string,
  path: string,
  title: string,
  description: string,
): Metadata {
  const en = path === "/" ? "/en" : `/en${path}`;
  const canonical = locale === "en" ? en : path;
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: { "pt-PT": path, en, "x-default": path },
    },
    openGraph: {
      title,
      description,
      type: "website",
      url: canonical,
      locale: locale === "en" ? "en_GB" : "pt_PT",
    },
  };
}
