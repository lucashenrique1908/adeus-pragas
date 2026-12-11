# Mapeamento de URLs

As URLs abaixo foram confirmadas nos links públicos. Os segmentos e prefixos são preservados. Next.js serve rotas canónicas sem barra final por omissão; pedidos às URLs antigas com barra final recebem redirecionamento automático 308 para o mesmo caminho sem a barra. A barra final não foi configurada porque em desenvolvimento produzia um ciclo de redirecionamentos com a negociação do locale padrão.

| Página                                | URL original confirmada                 | URL local                                                       |
| ------------------------------------- | --------------------------------------- | --------------------------------------------------------------- |
| Início                                | `/`                                     | `/`                                                             |
| Blog                                  | `/blog/`                                | `/blog` (placeholder não implementado)                          |
| Artigo: Como Ratos Transmitem Doenças | `/como-ratos-transmitem-doencas/`       | `/como-ratos-transmitem-doencas` (placeholder não implementado) |
| Contactos                             | `/contact/`                             | `/contact` (placeholder não implementado)                       |
| Quem Somos                            | `/quem-somos/`                          | `/quem-somos` (placeholder não implementado)                    |
| FAQ                                   | `/faq/`                                 | `/faq` (placeholder não implementado)                           |
| Política de Privacidade               | `/politica-de-privacidade/`             | `/politica-de-privacidade` (placeholder não implementado)       |
| Baratas                               | `/portfolios/baratas/`                  | `/portfolios/baratas` (placeholder não implementado)            |
| Formigas                              | `/portfolios/formigas/`                 | `/portfolios/formigas` (placeholder não implementado)           |
| Peixinho-prata                        | `/portfolios/peixinho-prata/`           | `/portfolios/peixinho-prata` (placeholder não implementado)     |
| Percevejos de Cama                    | `/portfolios/persevejos-de-cama/`       | `/portfolios/persevejos-de-cama` (placeholder não implementado) |
| Ratos                                 | `/portfolios/ratos/`                    | `/portfolios/ratos` (placeholder não implementado)              |
| Térmitas                              | `/portfolios/termitas/`                 | `/portfolios/termitas` (placeholder não implementado)           |
| Desbaratização                        | `/service/desbaratizacao/`              | `/service/desbaratizacao`                                       |
| Desratização                          | `/service/desratizacao/`                | `/service/desratizacao`                                         |
| Tratamento de Percevejos              | `/service/tratamento-de-percevejos/`    | `/service/tratamento-de-percevejos`                             |
| Tratamento de Térmitas                | `/service/tratamento-de-termitas/`      | `/service/tratamento-de-termitas`                               |
| Controlo de Formigas                  | `/service/controlo-de-formigas/`        | `/service/controlo-de-formigas`                                 |
| Controlo do peixinho-prata            | `/service/controlo-do-peixinho-prata/`  | `/service/controlo-do-peixinho-prata`                           |
| Desinfeção                            | `/service/desinfecao/`                  | `/service/desinfecao`                                           |
| Livro de Reclamações                  | Link externo para `livroreclamacoes.pt` | Link externo mantido                                            |

Não foi criado mapa de redirecionamentos 301. Os caminhos verificados mantêm os mesmos segmentos; a normalização da barra final é um redirecionamento automático do Next.js.

Na Sprint 2.1, os breadcrumbs de serviços apontam para `/#services` no idioma corrente. A rota de conteúdo futuro passou a exigir um caminho reconhecido completo e devolve 404 para caminhos arbitrários terminados em segmentos conhecidos.
