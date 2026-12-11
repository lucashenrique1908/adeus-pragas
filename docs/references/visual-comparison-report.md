# Comparação visual · Sprint 2.1

A referência pública foi consultada por HTML indexado e Chrome. O Chrome tentou a Home nas nove larguras definidas e os serviços a 375, 768 e 1440 px. Os resultados da referência estão em `test-results/reference/measurements.json` e as capturas na mesma pasta local, excluída do Git.

| Referência original                                       | Capturas com HTML da página | Limite                                          |
| --------------------------------------------------------- | --------------------------- | ----------------------------------------------- |
| Home                                                      | 320, 375 px                 | CSS incompleto. Restantes larguras com HTTP 429 |
| Desbaratização, Desratização, Percevejos e Peixinho-Prata | —                           | HTTP 429 nas três larguras                      |
| Térmitas e Desinfeção                                     | 1440 px                     | CSS incompleto; 375 e 768 px com HTTP 429       |
| Formigas                                                  | 375, 1440 px                | CSS incompleto; 768 px com HTTP 429             |

As capturas de páginas com CSS incompleto confirmam ordem de elementos e presença de headings. Fonte, cor, espaçamento, sombra, animação, breakpoints e proporções do original continuam por confirmar. Os resultados com HTTP 429 são respostas de erro da referência.

## Diferenças estruturais identificadas

- A Home local confirma a sequência global e a ordem dos sete cartões de serviços. O arranjo do Hero, os conectores do processo, o comportamento da listagem de serviços e a posição dos ícones precisam de comparação com CSS completo.
- Os serviços locais usam um banner em duas colunas, CTA de contacto e formulário de demonstração. O original consultado apresenta combinações de título, imagem de conteúdo, métodos, FAQ e painel de ajuda. A posição e dimensões dos blocos, as FAQs e a navegação anterior/seguinte precisam de revisão.
- O menu local usa disclosures nativas com teclado, hover e toque. A fidelidade dos estados do menu e dos painéis móveis depende de capturas do original.
- Logo, fundo, fotografias, selo e fontes definitivos estão por fornecer. Os placeholders reservam as áreas de implementação. A cor de botões de demonstração foi escurecida para melhorar o contraste do texto branco.

As capturas da implementação são geradas pelo Playwright em `test-results/local/`. O teste percorre 320, 375, 390, 430, 768, 1024, 1280, 1440 e 1920 px, com capturas integrais a 375, 768 e 1440 px. A execução final passou as 144 combinações em produção local. Guardou 50 capturas entre páginas e estados de navegação. Os resultados efetivos constam do [relatório consolidado](../sprints/sprints-0-2-consolidated-report.md).
