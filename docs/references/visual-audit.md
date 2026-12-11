# Auditoria visual do site original

Auditoria pública em 2026-12-10, sem autenticação. O HTML legível pela ferramenta de pesquisa expõe o menu (Início, Serviços, Pragas, Blog, Quem Somos, Contactos), sequência e textos principais da Home, telefone/e-mail/morada e serviços do rodapé. As URLs confirmadas estão em `url-mapping.md`.

Limitações: não houve acesso ao CSS/JavaScript bruto, DevTools ou captura em viewport. Não foram capturadas referências em 320–1920 px. `wp-sitemap.xml` e `robots.txt` não estavam acessíveis através da ferramenta de pesquisa. Algumas páginas foram bloqueadas com verificação (“Please wait while your request is being verified”); por isso o conteúdo de serviço não pôde ser integralmente auditado. A página de desbaratização e outras páginas acessíveis mostram um template com breadcrumb, título, conteúdo, imagem, métodos, FAQ e contactos, mas não é seguro assumir texto ou imagens para as páginas inacessíveis. Capturas locais não foram criadas.

O site público atual contém alguns elementos mistos/inconsistentes (por exemplo, o serviço de Térmitas expôs texto de template norte-americano). Esses conteúdos não foram copiados como factos da empresa.

## Segunda auditoria · 2026-12-11

A [Home](https://adeuspragas.pt/) permitiu confirmar a sequência dos cartões, os testemunhos publicados, o artigo, o CTA e os destinos de navegação. O Chrome obteve HTML da Home a 320/375 px, de Formigas a 375/1440 px e de Térmitas e Desinfeção a 1440 px. As restantes tentativas de navegação devolveram HTTP 429. Os estilos medidos refletiram renderização parcial (fonte de browser e CSS externo incompleto). Consultar o [relatório de comparação](visual-comparison-report.md).
