# TeamTalk — Estados do Menu Conta

**Issue:** #134  
**Versão documental:** 1.6  
**Data:** 02/12/2026

## 1. Fechado

- Painel oculto.
- Gatilho Conta na primeira linha, alinhado à direita.
- Contador aparece somente quando existem solicitações recebidas.
- Alvo mínimo conforme `--toque-minimo` (44 px).

## 2. Aberto

- Painel abaixo do gatilho, alinhado à direita.
- Seta gira para indicar expansão.
- Conteúdo na ordem implementada: e-mail (se disponível), Perfil, Contatos, Configurações, Admin condicional e Sair.
- O texto do gatilho muda para **#44b9ff**, conforme a referência observada `componentes_observados.barra_topo.valores.menu_aberto` do JSON da issue #132.
- O valor `#44b9ff` é uma referência de componente observada no JSON; não é um token global adicional.
- Painel mantém a sombra intensa atual: `0 8px 24px rgb(0 0 0 / 45%)`.

## 3. Hover

- Opções com hover mantêm fundo transparente e texto `--cor-primaria`.
- Hover não substitui foco de teclado.

## 4. Foco e fechamento

- Links e botão Sair usam `:focus-visible` com tokens globais.
- Gatilho nativo `summary` operável por teclado.
- Escape fecha somente o painel aberto e restaura o foco ao gatilho.
- Clique externo (`mousedown`) e mudança de rota fecham o painel.
- Ordem de foco segue a ordem natural do DOM.

## 5. Responsividade

- Viewports: 390 × 844 px (mobile) e 1440 × 900 px (desktop).
- Mesmo componente nos dois contextos.
- Breakpoint global: mobile até 719 px; desktop a partir de 720 px.
- Painel com mínimo preferencial de 14rem e máximo de 18rem, ambos limitados ao espaço disponível.
- Testar viewports estreitos, zoom e ausência de overflow/corte.

## 6. Movimento

Preservar os parâmetros e durações atualmente implementados no CSS: `.15s`, `.18s`, `.2s`, `.25s` e `.4s`, conforme cada transição/animação. Não substituir nesta issue pelo token `--duracao-interacao`. As animações permanecem condicionadas a `prefers-reduced-motion: no-preference`.

## 7. Evidências pendentes

Capturas em navegadores reais, teclado, leitor de tela, zoom de 200%, reflow, movimento reduzido e contraste renderizado ainda precisam ser registrados. A prancha e a documentação não equivalem à certificação de acessibilidade.

## Atualização de 02/12/2026

Branch sincronizada com a main (356c423); 54 tokens conferidos sem divergências. Escape não deve deslocar foco quando o menu está fechado; limites de largura adaptados ao viewport. Validação visual e de interações na aplicação real confirmada pelo responsável UI/UX em 02/12/2026; evidências técnicas detalhadas pendentes. DEV deve avaliar tratamento de erros de remoção push e signOut; lógica de autenticação preservada. PR #250 permanece em rascunho até resolução ou aceite formal das validações necessárias.

## Consolidação da validação — 02/12/2026

O responsável UI/UX confirmou em conversa que conferiu a aplicação real e aprovou a validação visual e de interações. Mantêm-se as decisões de cor #44B9FF, sombra e animações, os 54 tokens globais e as correções de foco e largura do commit 97ed5f0. Não foram fornecidas capturas, matriz de resultados por navegador ou evidências independentes ao assistente. A aprovação não certifica WCAG AA, nem comprova individualmente leitor de tela, zoom/reflow, movimento reduzido, contraste renderizado, compatibilidade Android/iOS ou encerramento real da sessão. Essas verificações específicas e o tratamento de erros de logout pela equipe DEV permanecem pendentes de evidência. PR #249 integrado à main em 02/12/2026. PR #250 deve permanecer em rascunho até resolução ou aceite formal das pendências aplicáveis; sem merge automático.


## Reconciliação documental — v1.6 (02/12/2026)

PRs #248 e #249 integrados à main. Auditoria confirmou identidade dos três arquivos de tokens entre main e fix/134-menu-conta (54 tokens globais). A sincronização com as alterações posteriores da main deve ser confirmada separadamente. Mantêm-se a aprovação visual anterior e as pendências técnicas V01–V09, sem declarar novos testes executados. Preservar alterações recentes da equipe DEV na barra superior durante a integração.
