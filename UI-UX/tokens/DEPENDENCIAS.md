# Auditoria local — issue #132
Snapshot d2af5a3, fornecido pelo usuário. Busca em 370 arquivos UTF-8, 62 linhas encontradas em 11 arquivos; quatro documentos PDF/DOCX também pesquisados sem referências literais aos caminhos antigos. Imagens e texto rasterizado não auditados; não são dependências executáveis.

README.md:26: | `design-em-react/` | Tokens, estilos, ícones, componentes e telas React que recebem dados e ações por props. Sem acesso ao Supabase. | `estilos/tokens.css`, `componentes/`, `telas/`, `icones/` |
registro/2026-11-26-issue-117-diego.md:27: - Tokens `--tt-*` e ícones da biblioteca já existente. A integração deve importar `UI-UX/Gil/tokens/teamtalk.css` no layout global.
registro/2026-11-26-simbolo-original-favicon-ace.md:5: - Por quê: o símbolo verde da Luana (#187) usa os tokens de `UI-UX/estilos/tokens.css` (verde), mas o app usa laranja. A troca anterior (#210) foi corrigida.
UI-UX/README.md:7: `estilos/tokens.css` é a fonte dos tokens; `estilos.css` os importa e mantém os estilos das telas existentes. O layout raiz do Next continua importando somente `@design/estilos.css`. Componentes em `componentes/` usam CSS Module para não alterar seletores de login, chat ou anexos. Importe componentes pelo alias `@design/componentes` ou pelo arquivo individual.
UI-UX/estilos.css:1: @import "./estilos/tokens.css";
UI-UX/testes/tokens.test.ts:6: const css = ler("../estilos/tokens.css");
UI-UX/testes/tokens.test.ts:41:     expect(ler("../estilos.css")).toContain('@import "./estilos/tokens.css"');
UI-UX/Gil/README.md:81: - `tokens/teamtalk.tokens.json` — fonte estruturada dos tokens.
UI-UX/Gil/README.md:82: - `tokens/teamtalk.css` — variáveis CSS correspondentes.
UI-UX/Gil/tokens/teamtalk.css:6:   --tt-color-amazon-orange: #FF9900;
UI-UX/Gil/tokens/teamtalk.css:7:   --tt-color-amazon-dark: #131A22;
UI-UX/Gil/tokens/teamtalk.css:8:   --tt-color-text-primary: #111827;
UI-UX/Gil/tokens/teamtalk.css:9:   --tt-color-text-secondary: #687280;
UI-UX/Gil/tokens/teamtalk.css:10:   --tt-color-background: #F8FAFC;
UI-UX/Gil/tokens/teamtalk.css:11:   --tt-color-separator: #E5E7EB;
UI-UX/Gil/tokens/teamtalk.css:12:   --tt-color-verification: #1D9BF0;
UI-UX/Gil/tokens/teamtalk.css:13:   --tt-color-message-sent: #013A5B;
UI-UX/Gil/tokens/teamtalk.css:14:   --tt-color-message-received: #FFFFFF;
UI-UX/Gil/tokens/teamtalk.css:15:   --tt-color-error: #D13212;
UI-UX/Gil/tokens/teamtalk.css:16:   --tt-color-success: #38B000;
UI-UX/Gil/tokens/teamtalk.css:17:   --tt-color-warning: #FFB000;
UI-UX/Gil/tokens/teamtalk.css:20:   --tt-dept-ti: #FF9900;
UI-UX/Gil/tokens/teamtalk.css:21:   --tt-dept-ti-text: #232F3E;
UI-UX/Gil/tokens/teamtalk.css:22:   --tt-dept-operations: #345B83;
UI-UX/Gil/tokens/teamtalk.css:23:   --tt-dept-hr: #7B5266;
UI-UX/Gil/tokens/teamtalk.css:24:   --tt-dept-marketing: #B34E32;
UI-UX/Gil/tokens/teamtalk.css:25:   --tt-dept-projects: #24776D;
UI-UX/Gil/tokens/teamtalk.css:26:   --tt-avatar-text-light: #FFFFFF;
UI-UX/Gil/tokens/teamtalk.css:29:   --tt-font-family: "Amazon Ember", Inter, Arial, sans-serif;
UI-UX/Gil/tokens/teamtalk.css:32:   --tt-viewport-reference-width: 390px;
UI-UX/Gil/tokens/teamtalk.css:33:   --tt-viewport-reference-height: 844px;
UI-UX/Gil/tokens/teamtalk.css:34:   --tt-header-height: 64px;
UI-UX/Gil/tokens/teamtalk.css:35:   --tt-tabs-height: 48px;
UI-UX/Gil/tokens/teamtalk.css:36:   --tt-list-item-height: 72px;
UI-UX/Gil/tokens/teamtalk.css:37:   --tt-bottom-nav-height: 64px;
UI-UX/Gil/tokens/teamtalk.css:38:   --tt-avatar-size: 48px;
UI-UX/Gil/tokens/teamtalk.css:39:   --tt-icon-size: 24px;
UI-UX/Gil/tokens/teamtalk.css:40:   --tt-touch-target-min: 44px;
UI-UX/Gil/tokens/teamtalk.css:41:   --tt-date-separator-height: 32px;
UI-UX/Gil/tokens/teamtalk.css:44:   --tt-message-bubble-radius: 16px;
UI-UX/Gil/tokens/teamtalk.css:45:   --tt-message-bubble-padding: 12px;
UI-UX/Gil/tokens/teamtalk.css:46:   --tt-date-separator-radius: 16px;
UI-UX/Gil/tokens/teamtalk.css:47:   --tt-message-edit-window: 15min;
UI-UX/Gil/tokens/teamtalk.css:48:   --tt-pdf-max-size: 10MB;
UI-UX/Gil/tokens/teamtalk.css:51:   --tt-space-1: 4px;
UI-UX/Gil/tokens/teamtalk.css:52:   --tt-space-2: 8px;
UI-UX/Gil/tokens/teamtalk.css:53:   --tt-space-3: 12px;
UI-UX/Gil/tokens/teamtalk.css:54:   --tt-space-4: 16px;
UI-UX/Gil/tokens/teamtalk.css:55:   --tt-space-6: 24px;
UI-UX/Gil/tokens/teamtalk.css:56:   --tt-space-8: 32px;
UI-UX/Gil/handoff/GUIA_IMPLEMENTACAO_UIUX.md:13: - `tokens/teamtalk.tokens.json`: tokens em formato JSON.
UI-UX/Gil/handoff/GUIA_IMPLEMENTACAO_UIUX.md:14: - `tokens/teamtalk.css`: variáveis CSS para consumo no front-end.
UI-UX/Gil/handoff/GUIA_IMPLEMENTACAO_UIUX.md:21: Importe `tokens/teamtalk.css` no ponto global de estilos do aplicativo. Prefira utilizar as custom properties `--tt-*` em vez de repetir valores HEX ou dimensões em componentes.
UI-UX/Gil/handoff/GUIA_IMPLEMENTACAO_UIUX.md:27:   min-height: var(--tt-header-height);
UI-UX/Gil/handoff/GUIA_IMPLEMENTACAO_UIUX.md:28:   background: var(--tt-color-amazon-dark);
UI-UX/Gil/handoff/GUIA_IMPLEMENTACAO_UIUX.md:30:   font-family: var(--tt-font-family);
UI-UX/Gil/handoff/GUIA_IMPLEMENTACAO_UIUX.md:34:   background: var(--tt-color-message-sent);
UI-UX/Gil/handoff/GUIA_IMPLEMENTACAO_UIUX.md:36:   border-radius: var(--tt-message-bubble-radius);
UI-UX/Gil/handoff/GUIA_IMPLEMENTACAO_UIUX.md:37:   padding: var(--tt-message-bubble-padding);
UI-UX/Gil/handoff/ASSET_MANIFEST.json:145:     "tokens/teamtalk.tokens.json",
UI-UX/Gil/handoff/ASSET_MANIFEST.json:146:     "tokens/teamtalk.css"
DEV/front-end/src/design/estilos.css:1: @import "./estilos/tokens.css";

Após overlay, referências ativas migradas; manter UI-UX/estilos/tokens.css como import intermediário. Remover somente UI-UX/Gil/tokens/teamtalk.css e teamtalk.tokens.json no futuro PR; remoção simulada na cópia local. Registros históricos e DEV preservados.
