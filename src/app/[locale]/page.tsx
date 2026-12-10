export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <main>
      <h1>{locale === "en" ? "Home page in progress" : "Página inicial em preparação"}</h1>
      <p>
        {locale === "en"
          ? "The Home page will be implemented in Sprint 1."
          : "A página inicial será implementada na Sprint 1."}
      </p>
    </main>
  );
}
