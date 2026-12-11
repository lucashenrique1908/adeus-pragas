# Visão geral da arquitetura

- Next.js App Router com rotas sob `src/app/[locale]`.
- Server Components por padrão; conteúdo localizado em JSON e listas tipadas em `src/content`.
- `next-intl` trata os idiomas `pt-PT` e `en`; o prefixo inglês é `/en` e o português mantém o prefixo omitido.
- Estilos específicos da identidade estão centralizados em CSS custom properties e CSS responsivo; Tailwind está disponível no pipeline.
- Não existe backend. Os campos demonstrativos aceitam dados fictícios para validação local.
- Integrações de e-mail, antispam, persistência, SaaS e analytics não estão implementadas.

Atualização da Sprint 2.1: os campos da demonstração foram ativados para correr validação local Zod com dados fictícios. A ação de validação é um botão local, sem formulário HTTP. Imagens disponíveis e pendentes são resolvidas a partir de um catálogo tipado.
