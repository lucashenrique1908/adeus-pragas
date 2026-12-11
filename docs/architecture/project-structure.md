# Estrutura

- `src/app/[locale]`: páginas e metadados localizados.
- `src/components`: header, footer e composição da Home.
- `src/content`: catálogo tipado de serviços e pragas.
- `src/i18n`: routing, navegação e carregamento de mensagens.
- `src/messages`: traduções pt-PT e en.
- `src/styles`: tokens e apresentação responsiva.
- `docs/references`: auditoria, assets e URLs.
- `docs/sprints`: estado e evidências por sprint.

Os componentes reutilizáveis mais específicos das páginas de serviço devem crescer a partir das diferenças confirmadas nas páginas originais, sem presumir conteúdo uniforme.

- `src/config/assets.ts` e `src/components/site-image.tsx`: integração dos assets e placeholders.
- `src/content/form-validation.ts` e `src/components/preview-forms.tsx`: validação local e mensagens de interface.
- `src/config/metadata.ts`: geração de metadados localizados.
