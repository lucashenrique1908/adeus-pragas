# Adeus Pragas

Reconstrução independente do website Adeus Pragas com Next.js App Router, React, TypeScript strict, Tailwind CSS e next-intl.

## Estado

As rotas da página inicial em português e inglês e os sete modelos de serviço foram preparados. O conteúdo detalhado de páginas cujo original não foi possível auditar, fotografias, logótipo oficial e tipografia original estão pendentes de validação/licença. As páginas de blog, contacto, pragas e institucionais permanecem identificadas como não implementadas. Formulários estão desativados e não enviam nem guardam dados.

## Executar

Requer Node.js compatível com Next.js 16 e npm. Depois de as dependências estarem disponíveis:

```sh
npm ci
npm run dev
```

## Validação

```sh
npm run lint
npm run format:check
npm run typecheck
npm test
npm run build
```

Os resultados e limitações da validação desta entrega estão em `docs/sprints/sprints-0-2-final-report.md`. O repositório não tem remote configurado; nenhuma publicação externa foi feita.
