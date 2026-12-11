export function preferredLocale(header: string, saved?: string) {
  if (saved === "en" || saved === "pt-PT") return saved;
  const languages = header
    .split(",")
    .map((entry) => {
      const [tag, ...parameters] = entry.trim().toLowerCase().split(";");
      const quality = parameters.find((parameter) =>
        /^\s*q\s*=/.test(parameter),
      );
      return {
        language: tag.trim().split("-")[0],
        weight: quality ? Number(quality.split("=")[1]) : 1,
      };
    })
    .filter(({ weight }) => weight > 0 && weight <= 1)
    .sort((a, b) => b.weight - a.weight);
  for (const { language } of languages) {
    if (language === "en") return "en";
    if (language === "pt" || language === "*") return "pt-PT";
  }
  return "pt-PT";
}
