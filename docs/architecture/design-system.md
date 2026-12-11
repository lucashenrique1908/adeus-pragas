# Design system e auditoria visual

O website público apresenta navegação branca, destaque laranja, secções claras e escuras, cartões de serviços, secções de pragas e testemunhos. A Home expõe os títulos e imagens em sequência, mas as ferramentas usadas não disponibilizaram CSS original, dimensões, fontes, breakpoints nem capturas. Os valores CSS deste projeto são aproximações de implementação e não devem ser tratados como medições confirmadas.

As propriedades `--ap-orange`, `--ap-navy`, `--ap-soft`, `--ap-content` e `--ap-header` centralizam as aproximações atuais. A fonte e as fotografias originais aguardam materiais autorizados. Os blocos neutros identificam essa ausência; não são assets do site final.

## Sprint 2.1

Os tokens CSS incluem tipografia de fallback, cor de foco, texto sobre fundo claro, botões, contornos de campos, sombra, gradiente, margem de contentor e camada de navegação. A ponte `@theme inline` expõe a fonte e as cores de marca no Tailwind. A cor laranja existente continua disponível para acentos. Botões com texto branco usam uma versão mais escura para contraste. Os valores do projeto permanecem provisórios até haver medições com os estilos completos da referência.
