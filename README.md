# Adeus Pragas

Projeto Next.js App Router com TypeScript strict, Tailwind CSS e next-intl. A demonstração inclui a Home e sete serviços em português e inglês. Os formulários validam dados fictícios apenas no browser. As páginas de sprints futuras apresentam um aviso.

## Executar no PowerShell

```powershell
npm.cmd ci
npm.cmd run dev
```

Abrir `http://localhost:3000`. Usar `npm.cmd` no PowerShell quando a política do Windows impedir a execução de `npm.ps1`. Noutros shells, usar `npm`.

## Validação

```powershell
npm.cmd run lint
npm.cmd run format:check
npm.cmd run typecheck
npm.cmd run test
npm.cmd run test:coverage
npm.cmd run test:e2e -- --workers=1
npm.cmd run build
npm.cmd run start
```

O Playwright utiliza Chrome. Instalar o browser de teste, se necessário, com `npx.cmd playwright install chrome`. Para testar o build, executar `npm.cmd run build` e definir `$env:PLAYWRIGHT_PRODUCTION = '1'` antes de correr o Playwright. As capturas locais ficam em `test-results/local/`.

## Assets, conteúdos e traduções

- Adicionar os ficheiros autorizados ao diretório indicado no [guia de colocação](docs/references/asset-placement-guide.md) e atualizar caminho, estado e direitos no catálogo. O guia inclui os passos para substituir o favicon e adicionar fontes.
- Atualizar o catálogo de serviços em `src/content/services.ts`, o conteúdo específico em `src/content/service-details.ts` e os dados de contacto em `src/config/company.ts`.
- Adicionar ou rever textos nas mesmas chaves de `src/messages/pt.json` e `src/messages/en.json`. Consultar o [comportamento dos idiomas](docs/architecture/i18n.md).

## Relatórios e publicação

- [Sprint 2.1](docs/sprints/sprint-2-1.md)
- [Relatório consolidado](docs/sprints/sprints-0-2-consolidated-report.md)
- [Comparação visual](docs/references/visual-comparison-report.md)
- [Conteúdo pendente](docs/references/pending-content.md)

A demonstração usa `noindex, nofollow`. Após autorização para o deploy definitivo e confirmação das URLs canónicas, rever `robots` e `metadataBase` no layout de idioma. Os relatórios Markdown podem ser lidos no Windows com `Get-Content "docs/sprints/sprints-0-2-final-report.md" -Raw -Encoding UTF8`.
