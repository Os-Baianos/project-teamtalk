# Validação técnica — issue #132
- 54 tokens CSS/JSON iguais aos do front-end; gerar_css.py --check passou.
- Prancha idêntica à etapa anterior por comparação de bytes.
- CSS compartilhado de componentes copiado exatamente de DEV para UI-UX. Estilo global legado ajustado; links de administração e seletor PDF corrigidos adicionalmente. Chat legado (telas/conversas.css) mantém tema antigo: requer revisão separada, pois não equivale à estrutura atual.
- Chromium, fixture HTML isolada com CSS real, viewports 390×844 e 1280×800: botão OK 68,89×32 px, foco 3 px, fundo #FF9900, texto #0F141A, desativado 0,6; campo 50 px. Alvo de toque de 44 px não atingido pelo botão de exemplo. Não é teste da aplicação React.
- Vitest indisponível offline (ENOTCACHED); suíte não executada. Configuração Playwright legada referencia design-em-react e teste exige 44 px; não ocultar essa divergência. Leitor de tela e aplicação completa não testados.
- Contraste link sobre seleção 4,648:1; laranja sobre branco 2,141:1 e seleção 2,0:1. Teste de token atualizado para par efetivamente usado na navegação; falhas do front-end continuam registradas separadamente.
- Sem certificação WCAG AA. Sem alterações remotas.
