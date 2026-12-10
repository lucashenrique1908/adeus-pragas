# Visão geral da arquitetura

- Next.js App Router com rotas sob `src/app/[locale]`.
- Server Components por padrão; conteúdo localizado em JSON e listas tipadas em `src/content`.
- `next-intl` trata os idiomas `pt-PT` e `en`; o prefixo inglês é `/en` e o português mantém o prefixo omitido.
- Estilos específicos da identidade estão centralizados em CSS custom properties e CSS responsivo; Tailwind está disponível no pipeline.
- Não existe backend. Os campos demonstrativos estão desativados e não guardam informação.
- Integrações de e-mail, antispam, persistência, SaaS e analytics não estão implementadas.
