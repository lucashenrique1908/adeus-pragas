# Regras permanentes do projeto

- Reproduzir a identidade visual e os conteúdos verificáveis do website Adeus Pragas; não redesenhar.
- Não inventar testemunhos, avaliações, credenciais, garantias, conteúdos reais ou destinos de links.
- Não publicar assets no repositório público sem confirmação de direitos de distribuição.
- Preservar URLs portuguesas existentes sempre que confirmadas; mapear redirecionamentos antes de os implementar.
- Não recolher nem persistir dados pessoais nesta fase. Formulários sem backend têm de indicar claramente que não enviam dados.
- Manter TypeScript strict, acessibilidade por teclado, suporte a movimento reduzido e ausência de segredos no Git.
- Não alterar DNS, WordPress ou serviços externos. Não criar custos nem fazer publicação externa sem autorização.
- Funcionalidades futuras devem permanecer documentadas como não implementadas.

- Centralizar os recursos visuais em `src/config/assets.ts` e registar o ID no guia de colocação. Usar placeholders locais até receber os ficheiros autorizados.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
