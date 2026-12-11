# Relatório consolidado · Sprints 0 a 2.1

## Resumo executivo

A entrega anterior registava 3 tarefas concluídas, 39 parciais e 3 bloqueadas. A consolidação acrescentou o catálogo de assets, validação local de formulários, navegação acessível, conteúdo de serviço verificável, metadados e testes. Faltam os recursos licenciados, os textos identificados no inventário e a comparação visual com estilos completos do original.

## ADEUS-001 a ADEUS-045

| Tarefa    | Estado    | Indicação complementar                       | Evidência / limite                                                                                                       |
| --------- | --------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| ADEUS-001 | COMPLETED | —                                            | Árvore inicial limpa em develop e versões do ambiente confirmadas.                                                       |
| ADEUS-002 | PARTIAL   | EXTERNAL VALIDATION PENDING                  | HTML público e tentativa Chrome. CSS e comparação pendentes.                                                             |
| ADEUS-003 | PARTIAL   | EXTERNAL VALIDATION PENDING                  | Rotas observadas preservadas e validadas. Sitemap original pendente.                                                     |
| ADEUS-004 | BLOCKED   | ASSET PENDING                                | Slots implementados. Ficheiros e autorização de distribuição pendentes.                                                  |
| ADEUS-005 | COMPLETED | —                                            | App Router, TypeScript strict, Tailwind e lockfile preservados.                                                          |
| ADEUS-006 | COMPLETED | —                                            | Estrutura de assets, metadados, conteúdo e formulários implementada.                                                     |
| ADEUS-007 | PARTIAL   | ASSET PENDING, EXTERNAL VALIDATION PENDING   | Tokens de estilo consolidados. Medições e fonte original pendentes.                                                      |
| ADEUS-008 | COMPLETED | —                                            | Cabeçalho de idioma, fallback, navegação e metadados localizados.                                                        |
| ADEUS-009 | PARTIAL   | EXTERNAL VALIDATION PENDING                  | Branches existentes preservadas. Integração e publicação aguardam revisão.                                               |
| ADEUS-010 | PARTIAL   | EXTERNAL VALIDATION PENDING                  | Workflow preparado para produção local e CI. Runner GitHub pendente.                                                     |
| ADEUS-011 | COMPLETED | —                                            | Documentação e relatórios atualizados.                                                                                   |
| ADEUS-012 | PARTIAL   | EXTERNAL VALIDATION PENDING                  | Verificações locais registadas. Comparação visual pendente.                                                              |
| ADEUS-013 | PARTIAL   | ASSET PENDING, EXTERNAL VALIDATION PENDING   | Header com espaço de marca e indicação de página ativa. Logo pendente.                                                   |
| ADEUS-014 | PARTIAL   | EXTERNAL VALIDATION PENDING                  | Dropdown Serviços com teclado, hover, clique fora e Escape. Comparação pendente.                                         |
| ADEUS-015 | PARTIAL   | EXTERNAL VALIDATION PENDING                  | Dropdown Pragas com o mesmo comportamento. Comparação pendente.                                                          |
| ADEUS-016 | COMPLETED | —                                            | Menu móvel nativo com submenus e retorno de foco por Escape.                                                             |
| ADEUS-017 | PARTIAL   | ASSET PENDING                                | CTA e três áreas de imagem independentes. Composição por validar.                                                        |
| ADEUS-018 | PARTIAL   | ASSET PENDING                                | Três etapas com fotografias reservadas e conectores.                                                                     |
| ADEUS-019 | PARTIAL   | ASSET PENDING                                | Seis cards, fotografias e ícones independentes.                                                                          |
| ADEUS-020 | PARTIAL   | ASSET PENDING                                | Sete serviços na ordem observada na Home. Comportamento visual pendente.                                                 |
| ADEUS-021 | PARTIAL   | ASSET PENDING, CONTENT PENDING               | Quatro testemunhos preservados. Retratos e classificações confirmadas pendentes.                                         |
| ADEUS-022 | PARTIAL   | ASSET PENDING, CONTENT PENDING               | Artigo original ligado à rota futura, com resumo. Imagem pendente.                                                       |
| ADEUS-023 | PARTIAL   | ASSET PENDING                                | Dados centralizados e ícones pendentes.                                                                                  |
| ADEUS-024 | COMPLETED | —                                            | Validação local PT/EN e aviso de demonstração.                                                                           |
| ADEUS-025 | COMPLETED | —                                            | E-mail e consentimento validados localmente.                                                                             |
| ADEUS-026 | PARTIAL   | ASSET PENDING                                | Footer com newsletter, contactos e ligações institucionais. Logo, fundo e destinos sociais oficiais pendentes.           |
| ADEUS-027 | COMPLETED | —                                            | Transições e hover preservados com suporte a preferências de movimento reduzido.                                         |
| ADEUS-028 | COMPLETED | —                                            | Home PT e EN verificada nas nove larguras. Aprovação visual tratada em ADEUS-030.                                        |
| ADEUS-029 | PARTIAL   | CONTENT PENDING                              | Mensagens da Home em PT e EN com chaves testadas. Revisão editorial pendente.                                            |
| ADEUS-030 | BLOCKED   | EXTERNAL VALIDATION PENDING                  | HTTP 429 e CSS incompleto na referência impediram comparação visual equivalente da Home.                                 |
| ADEUS-031 | PARTIAL   | —                                            | Testes da Home, catálogo, navegação e formulários ampliados. Cobertura isolada de componentes ainda parcial.             |
| ADEUS-032 | PARTIAL   | CONTENT PENDING, EXTERNAL VALIDATION PENDING | Sete destinos auditados individualmente. Desratização e Peixinho-Prata apresentaram página de verificação ou HTTP 429.   |
| ADEUS-033 | PARTIAL   | CONTENT PENDING, EXTERNAL VALIDATION PENDING | Modelo comum com listas de métodos e FAQ tipadas por serviço. Variantes estruturais da referência por confirmar.         |
| ADEUS-034 | PARTIAL   | ASSET PENDING, CONTENT PENDING               | Desbaratização com métodos e duas perguntas frequentes. Conteúdo integral e imagens pendentes.                           |
| ADEUS-035 | PARTIAL   | ASSET PENDING, CONTENT PENDING               | Desratização com título e resumo confirmados na Home. Conteúdo integral e imagens pendentes.                             |
| ADEUS-036 | PARTIAL   | ASSET PENDING, CONTENT PENDING               | Percevejos com métodos e duas perguntas frequentes. Conteúdo integral e imagens pendentes.                               |
| ADEUS-037 | PARTIAL   | ASSET PENDING, CONTENT PENDING               | Térmitas com métodos e duas perguntas frequentes. Conteúdo integral e imagens pendentes.                                 |
| ADEUS-038 | PARTIAL   | ASSET PENDING, CONTENT PENDING               | Formigas com métodos e duas perguntas frequentes. Conteúdo integral e imagens pendentes.                                 |
| ADEUS-039 | PARTIAL   | ASSET PENDING, CONTENT PENDING               | Peixinho-Prata com título e resumo confirmados na Home. Conteúdo integral e imagens pendentes.                           |
| ADEUS-040 | PARTIAL   | ASSET PENDING, CONTENT PENDING               | Desinfeção com métodos e duas perguntas frequentes. Conteúdo integral e imagens pendentes.                               |
| ADEUS-041 | COMPLETED | —                                            | Links a serviços, breadcrumbs e CTAs localizados e exercitados em produção.                                              |
| ADEUS-042 | COMPLETED | —                                            | Canonical, hreflang, descrição e Open Graph localizados. Demonstração com noindex e nofollow.                            |
| ADEUS-043 | COMPLETED | —                                            | Sete serviços verificados em PT e EN nas nove larguras. Comparação visual tratada em ADEUS-044.                          |
| ADEUS-044 | BLOCKED   | EXTERNAL VALIDATION PENDING                  | CSS incompleto e HTTP 429 no acesso direto impediram a comparação visual equivalente dos serviços.                       |
| ADEUS-045 | PARTIAL   | —                                            | Testes unitários e de produção ampliados para os serviços. Cobertura dedicada de renderização do servidor por completar. |

## ADEUS-046 a ADEUS-095

| Tarefa    | Estado    | Indicação complementar         | Evidência / limite                                                                                                 |
| --------- | --------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| ADEUS-046 | COMPLETED | —                              | Branch feature/sprint-2-1-consolidation criada de develop.                                                         |
| ADEUS-047 | PARTIAL   | —                              | HTML auditado. HTTP 429 e CSS incompleto em Chrome.                                                                |
| ADEUS-048 | PARTIAL   | —                              | Tokens CSS e Tailwind integrados. Valores de referência pendentes.                                                 |
| ADEUS-049 | COMPLETED | —                              | Pastas reservadas na árvore public.                                                                                |
| ADEUS-050 | COMPLETED | —                              | Catálogo com 56 IDs e estados tipados.                                                                             |
| ADEUS-051 | COMPLETED | —                              | SiteImage resolve a fonte, variantes, geometria e fallback.                                                        |
| ADEUS-052 | COMPLETED | —                              | Placeholders sem pedidos e com rótulos configuráveis em desenvolvimento.                                           |
| ADEUS-053 | COMPLETED | —                              | Guia e CSV com os 56 recursos originais.                                                                           |
| ADEUS-054 | PARTIAL   | —                              | Header responsivo e ativo. Logótipo e referência visual pendentes.                                                 |
| ADEUS-055 | PARTIAL   | —                              | Interações implementadas. Comparação visual pendente.                                                              |
| ADEUS-056 | COMPLETED | —                              | Menu não modal com submenus, Escape e clique fora.                                                                 |
| ADEUS-057 | PARTIAL   | —                              | Newsletter, contactos e links implementados. Perfis sociais e assets pendentes.                                    |
| ADEUS-058 | PARTIAL   | —                              | CTA e composição preparada. Imagens e alinhamento final pendentes.                                                 |
| ADEUS-059 | PARTIAL   | —                              | Três etapas e conectores. Fotografia e decoração pendentes.                                                        |
| ADEUS-060 | PARTIAL   | —                              | Seis cards e espaços próprios. Fotografias e ícones pendentes.                                                     |
| ADEUS-061 | PARTIAL   | —                              | Sete links e ordem confirmada. Imagens e comportamento original por verificar.                                     |
| ADEUS-062 | PARTIAL   | —                              | Citações preservadas. Retratos e classificações pendentes.                                                         |
| ADEUS-063 | PARTIAL   | —                              | Artigo com categoria, data e resumo. Imagem pendente.                                                              |
| ADEUS-064 | PARTIAL   | —                              | Contactos e CTA. Ícones e fundo pendentes.                                                                         |
| ADEUS-065 | COMPLETED | —                              | Validação local Zod com mensagens PT/EN e dados fictícios.                                                         |
| ADEUS-066 | COMPLETED | —                              | Validação local do e-mail e consentimento.                                                                         |
| ADEUS-067 | PARTIAL   | —                              | Estrutura e métodos opcionais. Detalhes e variantes por completar.                                                 |
| ADEUS-068 | PARTIAL   | ASSET PENDING, CONTENT PENDING | Desbaratização com métodos e duas perguntas frequentes. Conteúdo integral e imagens pendentes.                     |
| ADEUS-069 | PARTIAL   | ASSET PENDING, CONTENT PENDING | Desratização com título e resumo confirmados na Home. Conteúdo integral e imagens pendentes.                       |
| ADEUS-070 | PARTIAL   | ASSET PENDING, CONTENT PENDING | Percevejos com métodos e duas perguntas frequentes. Conteúdo integral e imagens pendentes.                         |
| ADEUS-071 | PARTIAL   | ASSET PENDING, CONTENT PENDING | Térmitas com métodos e duas perguntas frequentes. Conteúdo integral e imagens pendentes.                           |
| ADEUS-072 | PARTIAL   | ASSET PENDING, CONTENT PENDING | Formigas com métodos e duas perguntas frequentes. Conteúdo integral e imagens pendentes.                           |
| ADEUS-073 | PARTIAL   | ASSET PENDING, CONTENT PENDING | Peixinho-Prata com título e resumo confirmados na Home. Conteúdo integral e imagens pendentes.                     |
| ADEUS-074 | PARTIAL   | ASSET PENDING, CONTENT PENDING | Desinfeção com métodos e duas perguntas frequentes. Conteúdo integral e imagens pendentes.                         |
| ADEUS-075 | COMPLETED | —                              | Links de serviços e CTA localizados. Caminhos confirmados preservados.                                             |
| ADEUS-076 | COMPLETED | —                              | Peso, preferência e fallback com testes unitários e cenários Playwright.                                           |
| ADEUS-077 | COMPLETED | —                              | npm.cmd documentado e utilizado.                                                                                   |
| ADEUS-078 | COMPLETED | —                              | Favicon neutro local com opção de ativar o original.                                                               |
| ADEUS-079 | COMPLETED | —                              | Atributo recomendado pelo Next.js e movimento reduzido.                                                            |
| ADEUS-080 | COMPLETED | —                              | UTF-8 verificado e leitura PowerShell documentada.                                                                 |
| ADEUS-081 | COMPLETED | —                              | Matriz de produção passou as verificações de consola, page errors e pedidos esperados.                             |
| ADEUS-082 | COMPLETED | —                              | 144 verificações de largura nos dois idiomas. Foram geradas capturas a 375, 768 e 1440 px.                         |
| ADEUS-083 | PARTIAL   | —                              | Foco, ARIA, labels e contraste revistos. Auditoria automatizada abrangente pendente.                               |
| ADEUS-084 | COMPLETED | —                              | Metadados localizados e noindex/nofollow em Home e serviços.                                                       |
| ADEUS-085 | COMPLETED | —                              | Vitest, RTL, cobertura e CI de browser preparados.                                                                 |
| ADEUS-086 | COMPLETED | —                              | Validação, assets, contactos, locale, catálogo e metadados exercitados.                                            |
| ADEUS-087 | PARTIAL   | —                              | RTL nos formulários e imagem. Outros componentes exercitados via Playwright.                                       |
| ADEUS-088 | PARTIAL   | —                              | 26 cenários aprovados em produção local. Interações em hardware touch e validação visual detalhada pendentes.      |
| ADEUS-089 | PARTIAL   | —                              | Cobertura medida abaixo. Ver risco de ficheiros sem execução.                                                      |
| ADEUS-090 | PARTIAL   | —                              | Referência parcial, medições e capturas locais. Comparação definitiva pendente.                                    |
| ADEUS-091 | COMPLETED | —                              | Documentação atualizada e relatórios adicionados.                                                                  |
| ADEUS-092 | PARTIAL   | —                              | Pipeline e evidências preparados. Execução no GitHub pendente.                                                     |
| ADEUS-093 | COMPLETED | —                              | Lint, Prettier, TypeScript, Vitest, cobertura, build, Playwright em produção, audit e git diff --check executados. |
| ADEUS-094 | COMPLETED | —                              | Avaliação individual das 45 tarefas.                                                                               |
| ADEUS-095 | COMPLETED | —                              | Relatório produzido com estados, evidências e limitações.                                                          |

## Verificações

| Verificação                  | Entrega anterior     | Sprint 2.1           |
| ---------------------------- | -------------------- | -------------------- |
| Testes unitários             | 3 aprovados          | 43 aprovados         |
| Testes de componentes        | 0                    | 3 aprovados          |
| Playwright                   | 4 aprovados          | 26 aprovados         |
| Statements                   | 1,8%                 | 42,50%               |
| Branches                     | 0%                   | 34,42%               |
| Funções                      | 0%                   | 41,25%               |
| Linhas                       | cerca de 2%          | 43,69%               |
| ESLint, Prettier, TypeScript | Aprovados            | Aprovados            |
| Build                        | 18 páginas estáticas | 18 páginas estáticas |
| Auditoria npm                | 0 vulnerabilidades   | 0 vulnerabilidades   |

O ambiente local utilizou Node 24.19.0, npm 11.17.0, Git 2.55.0.windows.3, Next.js 16.5.1, React 19.3.0, TypeScript 5.9.3, Tailwind CSS 4.3.5, next-intl 4.17.2, Vitest 5.1.2 e Playwright 1.65.2. O lockfile foi preservado. A execução de esbuild e Chrome exigiu o ambiente fora da sandbox Windows.

A meta de 70% de statements, linhas e funções e 60% de branches ficou por alcançar. O V8 de Vitest não inclui execuções Playwright. Permanecem sem cobertura unitária de linhas o layout e as três páginas do App Router, Home, Header, Footer, `service-details.ts` e os módulos `navigation.ts`, `request.ts` e `routing.ts` do i18n. O risco residual concentra-se nas variantes de renderização do servidor, excertos de conteúdo opcionais e casos de foco/navegação para além dos percursos de browser. Faltam testes diretos dessas ramificações e testes de imagem com um recurso autorizado disponível.

A execução Playwright inicial em desenvolvimento obteve 21 aprovações e quatro falhas ligadas a erro de ligação proxy no arranque, aviso de hidratação ligado ao estilo de caret aplicado pela captura, overflow na Home EN a 320 px e seleção imprecisa de um disclosure no teste. O ensaio seguinte em produção teve 23 aprovações e três falhas ligadas ao canonical raiz comparado como texto, HTTP 500 no prefetch local e overflow a 430 px. As correções comparam URLs normalizados, usam o mesmo hostname local para servidor e browser, normalizam o rewrite de português e limitam as colunas dos cartões. As capturas preservam o caret.

A execução final teve **46 testes Vitest e 26 Playwright aprovados, zero falhas**. O build foi servido localmente com `next start`. A Home e as sete rotas de serviços passaram 144 combinações de página, idioma e largura. As larguras foram 320, 375, 390, 430, 768, 1024, 1280, 1440 e 1920 px, em PT e EN. A matriz verificou scroll horizontal, headings, metadados, placeholders, secções de contacto, consola e pedidos de rede. Foram guardadas 50 capturas da implementação. Os testes interativos cobriram os dois dropdowns, Escape, clique fora, menu móvel, idioma explícito, formulários locais, FAQ e rotas em falta. `git diff --check` e UTF-8 foram validados localmente.

## Assets e conteúdos

O [guia por ID](../references/asset-placement-guide.md) e o [CSV](../references/pending-assets.csv) listam os 56 recursos originais pendentes. Está disponível um favicon de demonstração. Os caminhos e estados estão no catálogo `src/config/assets.ts`. O [inventário de textos](../references/pending-content.md) especifica os conteúdos por página. A [comparação visual](../references/visual-comparison-report.md) identifica os viewports e diferenças estruturais observadas.

## Git e publicação

A entrega está em `feature/sprint-2-1-consolidation`, baseada em `909a3e2` de `develop`. As branches `main`, `develop` e `feature/sprint-3-pests` mantêm as referências anteriores. O repositório local está sem remote e sem deploy. Os commits de implementação e testes são `0a509c3`, `b7d907c` e `9b989f9`.

## Trabalho restante

1. Integrar os originais autorizados e confirmar o catálogo com as imagens e fontes finais.
2. Completar e rever os conteúdos PT/EN em falta.
3. Repetir a comparação visual com CSS completo e referências em desktop, tablet e mobile.
4. Após revisão do proprietário, integrar a branch e configurar o remote e o runner GitHub. Autorizar o primeiro deploy separadamente.
5. Iniciar a Sprint 3 após a revisão e integração.
