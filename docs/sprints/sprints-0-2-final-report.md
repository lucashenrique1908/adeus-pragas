# Relatório final — Sprints 0, 1 e 2

## Resumo executivo

Foi criada uma base localizada com Next.js App Router, Home em português/inglês, componentes globais e rotas/modelos para sete serviços. Build, lint, formatação, TypeScript, unit tests, coverage e E2E foram executados. O trabalho continua parcial: faltam assets licenciados, medições/capturas do original e conteúdo integral confirmado para várias páginas. As Sprints 3–9 não foram executadas. Não houve deploy nem publicação GitHub.

## Estado das tarefas

**COMPLETED** = critério executado e verificado; **PARTIAL** = evidência ou implementação incompleta; **BLOCKED** = dependência externa/material ausente; **NOT STARTED** = sem implementação.

| Tarefa    | Estado    | Evidência / limitação                                                                                                                                      |
| --------- | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ADEUS-001 | PARTIAL   | Diretório, ficheiros, branches e Git verificados; Node v24.11.0, npm 11.17.0, Git 2.55.0; `gh` e remote ausentes.                                          |
| ADEUS-002 | PARTIAL   | Home, rotas públicas e algumas páginas auditadas; sem CSS/JS bruto, capturas responsivas nem acesso completo ao site.                                      |
| ADEUS-003 | PARTIAL   | Menu, serviços, pragas, blog/artigo, FAQ, contacto, Quem Somos, privacidade e livro externo mapeados; sitemap e conteúdo integral do blog não auditados.   |
| ADEUS-004 | BLOCKED   | Nenhum asset original local; direitos de redistribuição dos assets públicos não confirmados.                                                               |
| ADEUS-005 | COMPLETED | Next.js App Router, TypeScript strict, Tailwind, alias, scripts e `package-lock.json`; build passou.                                                       |
| ADEUS-006 | PARTIAL   | Estrutura de src, conteúdo, componentes, i18n, estilos e docs criada; integrações/testes não abrangentes.                                                  |
| ADEUS-007 | PARTIAL   | Tokens aproximados; fonte, medidas, cores e breakpoints originais não foram inspecionados.                                                                 |
| ADEUS-008 | PARTIAL   | next-intl pt-PT/en, proxy de negociação e prefixo `/en`; páginas de ambos idiomas passam no E2E, mas deteção por Accept-Language carece de teste dedicado. |
| ADEUS-009 | PARTIAL   | Commits separados de Sprint 0/1/2 integrados localmente em `develop`; `main` e `feature/sprint-3-pests` locais; sem remote, GitHub CLI ou publicação.      |
| ADEUS-010 | PARTIAL   | Workflow GitHub Actions para lint, format, typecheck, unit, coverage, build e E2E criado; ainda não executado num runner GitHub.                           |
| ADEUS-011 | COMPLETED | README, arquitetura, referências, inventário, URL map, roadmap e relatórios criados; limitações registadas.                                                |
| ADEUS-012 | PARTIAL   | Validações locais passaram; auditoria visual/assets e requisitos de responsividade permanecem incompletos.                                                 |
| ADEUS-013 | PARTIAL   | Header/nav e wordmark textual provisório; logótipo oficial e medidas originais ausentes.                                                                   |
| ADEUS-014 | PARTIAL   | Dropdown nativo com foco/teclado; dimensões e comportamento original não comparados.                                                                       |
| ADEUS-015 | PARTIAL   | Dropdown reutilizável e conteúdo mapeado; aparência aproximada.                                                                                            |
| ADEUS-016 | PARTIAL   | Navegação móvel via `details`; sem focus trap/scroll lock específico, e sem teste E2E dedicado.                                                            |
| ADEUS-017 | PARTIAL   | Texto e CTA implementados; fotografia panorâmica, profissional, selo e posicionamento original não reproduzidos.                                           |
| ADEUS-018 | PARTIAL   | Três etapas e textos públicos implementados; imagens/arte original ausentes.                                                                               |
| ADEUS-019 | PARTIAL   | Seis cards e descrições públicas implementados; fotos e ícones originais pendentes.                                                                        |
| ADEUS-020 | PARTIAL   | Sete cards e resumos públicos implementados; imagens e comportamento original não comparados.                                                              |
| ADEUS-021 | PARTIAL   | Testemunhos públicos identificados na Home; sem fotografias/elementos visuais originais e sem submissão futura.                                            |
| ADEUS-022 | PARTIAL   | Pré-visualização do artigo identificado na Home; arquivo do blog não implementado.                                                                         |
| ADEUS-023 | PARTIAL   | Telefone, e-mail, morada e horário confirmados e centralizados em `src/config/company.ts`; apresentação visual ainda não comparada.                        |
| ADEUS-024 | PARTIAL   | Campos visuais desativados, sem envio/armazenamento; validação e estados de formulário não implementados.                                                  |
| ADEUS-025 | PARTIAL   | Bloco visual e aviso de não envio; inscrição e validação local não ativadas.                                                                               |
| ADEUS-026 | PARTIAL   | Footer/contactos/serviços, FAQ, privacidade e livro externo com URL confirmada; redes sociais e estilo integral pendentes.                                 |
| ADEUS-027 | COMPLETED | Transições/hover CSS e suporte `prefers-reduced-motion`.                                                                                                   |
| ADEUS-028 | PARTIAL   | CSS responsivo implementado; não foram verificadas as nove larguras pedidas.                                                                               |
| ADEUS-029 | PARTIAL   | Mensagens da Home em pt-PT/en; revisão editorial completa pendente.                                                                                        |
| ADEUS-030 | BLOCKED   | Sem capturas do original para comparação visual.                                                                                                           |
| ADEUS-031 | PARTIAL   | 3 unit tests e 4 cenários E2E passaram; menus/foco/forms e outros estados não têm cobertura dedicada.                                                      |
| ADEUS-032 | PARTIAL   | URLs e conteúdo de algumas páginas conferidos; outras foram bloqueadas ou exibiram conteúdo de template inconsistente.                                     |
| ADEUS-033 | PARTIAL   | Modelo reutilizável de serviço criado; variações de layout aguardam auditoria individual.                                                                  |
| ADEUS-034 | PARTIAL   | Rota e resumo confirmado; conteúdo integral e assets pendentes.                                                                                            |
| ADEUS-035 | PARTIAL   | Rota/título confirmados; conteúdo integral indisponível.                                                                                                   |
| ADEUS-036 | PARTIAL   | Rota/título e conteúdo parcial consultados; assets e comparação pendentes.                                                                                 |
| ADEUS-037 | PARTIAL   | Rota/título confirmados; conteúdo acessível contém elementos de template inconsistentes e foi omitido.                                                     |
| ADEUS-038 | PARTIAL   | Rota e conteúdo parcial consultados; página integral pendente.                                                                                             |
| ADEUS-039 | PARTIAL   | Rota/título confirmados; conteúdo integral inacessível.                                                                                                    |
| ADEUS-040 | PARTIAL   | Rota e título confirmados; conteúdo integral pendente.                                                                                                     |
| ADEUS-041 | PARTIAL   | Links dos serviços ligados entre si e com Home; rotas das pragas levam a aviso de não implementado.                                                        |
| ADEUS-042 | PARTIAL   | Title/canonical/Open Graph iniciais no modelo; dados SEO originais, descrição e hreflang integral por validar.                                             |
| ADEUS-043 | PARTIAL   | E2E carregou as sete rotas; os nove viewports não foram verificados.                                                                                       |
| ADEUS-044 | BLOCKED   | Sem capturas locais do original para comparação individual.                                                                                                |
| ADEUS-045 | PARTIAL   | 3 unit tests e 4 cenários E2E passaram; metadata, imagens, links e breakpoints carecem de testes dedicados.                                                |

## Tecnologias e arquitetura

Versões após a atualização de segurança: Next.js 16.5.1, React 19.3.0, TypeScript 5.9.2, Tailwind 4.1, next-intl 4.7, Vitest e `@vitest/coverage-v8` 5.1.2. Ambiente: Node v24.11.0, npm 11.17.0, Git 2.55.0. O lockfile foi criado e revisto. `npm install` auditou 498 pacotes e reportou 0 vulnerabilidades.

## Testes e build

- ESLint: passou sem erros ou avisos.
- Prettier `--check`: passou.
- TypeScript `--noEmit`: passou.
- Unit tests: 1 ficheiro, 3 testes aprovados, 0 falhados.
- Coverage V8: 1,8% statements, 0% branches/functions, 2% lines no conjunto de `src`; só o catálogo de rotas é exercitado por unit tests.
- Playwright E2E: 4 testes aprovados, 0 falhados (Home PT, Home EN, headings das sete páginas de serviço e placeholder de praga futura).
- Build de produção: passou; 18/18 páginas estáticas geradas e rotas dinâmicas de placeholders preparadas.

## Git

Commits locais: `b720b53` (`chore(project): initialize Next.js foundation`), `8637ffd` (`feat(home): build localized homepage`) e `eba0e86` (`feat(services): add verified routes and reusable service page`), com merges de Sprint 1 e 2 em `develop`. Branches locais: `feature/sprint-0-foundation`, `feature/sprint-1-home`, `feature/sprint-2-services`, `feature/sprint-3-pests`, `develop` e `main`. Não há remote configurado; `gh` não estava disponível. Não houve PR nem publicação.

## Comparação visual e páginas

As referências textuais observáveis e limitações estão em `docs/references/visual-audit.md`. Não há capturas equivalentes nem medições. A Home e os templates das sete páginas existem como aproximações técnicas, não como reconstrução visual integral. Ativos originais, logótipos, fontes e conteúdo detalhado não confirmados estão em `docs/references/assets-inventory.md`.

## Funcionalidades futuras não implementadas

Páginas de pragas; blog completo, pesquisa, categorias e artigos; páginas institucionais; envio e armazenamento de formulários/newsletter/testemunhos; SaaS; SEO/performance avançados; testes abrangentes; deploy definitivo. As rotas preservadas mostram um estado claramente identificado como não implementado.

## Segurança

`npm install` reportou 0 vulnerabilidades após atualizar Next.js para 16.5.1 e Vitest/coverage para 5.1.2. Nenhuma credencial real foi introduzida. `.env.example` contém valores vazios/placeholder. Inputs estão desativados e informam que não enviam nem guardam dados. Sem analytics, armazenamento pessoal ou integração externa.

## Deploy

Build compatível com deploy Next.js/Vercel, sem URL de demonstração. O metadata global usa `robots: noindex, nofollow`. Não há autenticação/conta de hosting verificada, contrato de plano, custos aprovados ou configuração de domínio. O domínio WordPress permanece inalterado.

## Próximos passos

1. Obter assets originais e confirmação de direitos para inclusão no repositório público; recolher capturas originais e terminar auditoria de páginas bloqueadas.
2. Completar conteúdo real e comparação visual de Home/serviços antes de declarar as Sprints 1/2 concluídas.
3. Obter confirmação de direitos e materiais visuais; configurar remote apenas com autenticação autorizada.
4. Executar o workflow no GitHub depois da configuração de remote.
5. Manter deploy de demonstração não indexado e separado do domínio original; não publicar até existir hosting autorizado.
