# Especificações desktop

TeamTalk \| Layout Desktop \| v1.0 \| Novembro/2026 \| Issue #133

Base: branch main, commit d2af5a3e65e455e5490ca46ff39a9e4c4b9c1a00, conforme mapeamento das etapas 1--3. Validação dimensional isolada em Chromium concluída: 12/12 verificações de largura conformes; validação funcional da aplicação completa pendente. Ver [VALIDACAO_DESKTOP.md](VALIDACAO_DESKTOP.md).

## Layout e responsividade

-   Referências aprovadas: desktop 1440 × 900 px; mobile 390 × 844 px (viewport útil).
-   CSS: `@media (max-width: 719px)`; acima de 719 px aplica-se o layout desktop (720 px em larguras inteiras).
-   Grid desktop: `22rem 1fr`; recolhido: `0 1fr`. Com raiz de 16 px, lista 352 px e chat 1088 px nominais em 1440 px. A lista não é percentual.
-   Mobile: uma coluna; seleção oculta a lista, ausência de seleção oculta o chat. A lista recupera visibilidade no mobile mesmo se recolhida no desktop.
-   Barra superior: duas linhas com mínimos de 56 e 48 px; padding horizontal 20 px ou área segura; símbolo 36 px; marca 20 px/700. Navegação 14 px, mínimo 44 px, ativa azul #44B9FF sem sublinhado laranja (regra final do CSS).
-   Rodapé: altura automática, padding 20 px e área segura inferior; fonte 14 px. Divisórias de 1 px. Rolagem independente na lista e histórico.
-   Transição de colunas: 280 ms, somente com preferência de movimento sem redução.

## Lista de conversas

  ----------------------------------------------------------------------------------------------------------------------------------------------------
  Elemento                            Valor
  ----------------------------------- ----------------------------------------------------------------------------------------------------------------
  Título                              20 px

  Cabeçalho                           padding 12 px vertical, 16 px horizontal

  Recolher/reabrir/voltar             36 × 36 px

  Busca                               mínimo 36 px; raio 999 px; margem lateral 12 px; inferior 8 px; padding horizontal 12 px

  Item                                padding 12/16 px; gap 12 px; altura automática

  Avatar                              44 × 44 px; raio 999 px; fundo #F2F8FD; iniciais #FF9900, peso 700; foto object-fit cover

  Nome                                negrito; truncamento

  Dados                               gap 2 px

  Prévia / horário                    14 / 12 px

  Seleção                             #F2F8FD; indicador interno esquerdo 3 px #FF9900

  Hover                               #F5F5F5; seleção preservada

  Não lidas                           fundo #FF9900; texto #0F141A; 12 px/700; mínimo 1,4rem; linha 1,4rem; padding horizontal 8 px; 99+ acima de 99
  ----------------------------------------------------------------------------------------------------------------------------------------------------

Busca por nome ou @usuário, sem distinção de maiúsculas; remove @ inicial. Não representa busca no conteúdo das mensagens.

## Chat

  ------------------------------------------------------------------------------------------------------------------
  Elemento                            Valor
  ----------------------------------- ------------------------------------------------------------------------------
  Cabeçalho                           padding 8/16 px; gap 12 px; fundo branco; borda inferior 1 px

  Histórico                           #EFEAE2; padding vertical 16 px; horizontal clamp(12px, 6%, 64px); gap 3 px

  Balão desktop                       max-width min(36rem, 78%)

  Balão mobile                        max-width 88%

  Recebido                            #FFFFFF; raio 10/10/10/2 px

  Enviado                             #FFF0D4; raio 10/10/2/10 px

  Balões                              padding 7/10/6 px; texto 16 px; linha 1,4; sombra 0 1px 1px rgb(0 0 0 / 12%)

  Horário                             0,7rem (11,2 px)

  Campo                               mínimo 44 px; máximo 140 px; raio 1,4rem; padding 0,7rem / 16 px

  Enviar                              44 × 44 px; ícone 20 px; fundo primário; texto escuro

  Menu de mensagem                    28 × 28 px; aparece em hover, foco ou expandido

  Painel sem seleção                  fundo #F5F5F5; conteúdo centralizado; gap 12 px
  ------------------------------------------------------------------------------------------------------------------

## Tipografia e cores

Família: Amazon Ember, Helvetica Neue, Roboto, Arial, sans-serif. Escala 12, 14, 16, 20, 28 px (0,75; 0,875; 1; 1,25; 1,75 rem). Pesos 400, 600, 700. Linhas globais 1,5 e 1,2. Conversões nominais com raiz 16 px.

  Token global           Cor
  ---------------------- ---------
  topo                   #161D26
  primária               #FF9900
  primária hover         #EC7211
  link/foco              #006CE0
  fundo                  #F5F5F5
  superfície             #FFFFFF
  texto/sobre primária   #0F141A
  secundária             #545B64
  selecionada            #F2F8FD
  borda                  #D5DBDB
  borda controle         #7D8998
  erro                   #D91515
  texto topo             #F9F9FA
  texto topo suave       #C6C6CD

Propriedades locais (não novos tokens): histórico #EFEAE2; enviado #FFF0D4; navegação ativa #44B9FF; menu #161E2A; borda menu #5F6B7A; hover menu #232F3E. Preservar os 54 tokens da #132; este documento não os redefine.

## Escopo revisado

A entrega representa apenas nenhuma conversa selecionada, conversa aberta e lista vazia. Recolhimento, pesquisa e demais comportamentos existentes são referências de implementação, não estados adicionais de aceite. As Pranchas 1 e 2 aprovadas permanecem inalteradas.

## Pranchas e handoff

-   Desktop1.png: design visual, medidas, componentes, cores e tipografia.
-   Desktop2.png: somente E01–E03 e transição responsiva desktop/mobile.
-   Desktop3.png: regras, especificações, acessibilidade e rastreabilidade.
-   Preservar pranchas históricas. Usar assets oficiais do projeto; dados demonstrativos fictícios. Não apresentar esquemas como capturas reais.
-   Destinos aprovados: `UI-UX/Gil/references/desktop/` (PNG 4x), `UI-UX/Gil/documentation/desktop/vetores/` (SVG) e `UI-UX/Gil/documentation/desktop/` (documentos). Não alterar DEV.

## Fontes

-   `DEV/front-end/src/app/conversas/conversas.module.css`
-   `DEV/front-end/src/app/conversas/tela-conversas.tsx`
-   `DEV/front-end/src/design/componentes/barra-topo.module.css`
-   `DEV/front-end/src/contatos/avatar.module.css`
-   `DEV/front-end/src/design/estilos/tokens.css`
-   [Issue #133](https://github.com/Os-Baianos/project-teamtalk/issues/133)
-   [PR #248](https://github.com/Os-Baianos/project-teamtalk/pull/248)

## Referências finais e aprovações

| Prancha | SVG (px) | PNG 4x (px) | Situação |
|---|---|---|---|
| Desktop1 | 2400 × 2040 | 9600 × 8160 | Aprovada na etapa 4 |
| Desktop2 | 2400 × 1555 | 9600 × 6220 | Aprovada na etapa 5 |
| Desktop3 | 2400 × 1500 | 9600 × 6000 | Aprovada na etapa 6 |

Exportações com Roboto, fallback previsto na família Amazon Ember, Helvetica Neue, Roboto, Arial, sans-serif. As pranchas são referências documentais, não capturas da aplicação. Os seis arquivos gráficos foram preservados integralmente.

## Dependência do Design System

Histórico de 30/11/2026: PR #248 aberto, sem merge e sem revisão registrada na conferência. Atualização de 02/12/2026: O PR #248 foi integrado à main em 02/12/2026. A fonte compartilhada vigente é `UI-UX/tokens/`; os 54 tokens globais foram conferidos entre CSS e JSON, sem divergências. A branch foi sincronizada com a main no commit 25bd941, sem conflitos Git. Conferência visual confirmada pelo responsável UI/UX; revisão definitiva da issue #133, testes funcionais, WCAG AA integral e decisão RNF02 pelo PO permanecem pendentes. Não duplicar tokens nem realizar merge automático.


## Integração em dois commits

O primeiro commit contém os 12 arquivos novos. O PR #248 foi integrado à main em 02/12/2026. A fonte compartilhada vigente é `UI-UX/tokens/`; os 54 tokens globais foram conferidos entre CSS e JSON, sem divergências. A branch foi sincronizada com a main no commit 25bd941, sem conflitos Git. Conferência visual confirmada pelo responsável UI/UX; revisão definitiva da issue #133, testes funcionais, WCAG AA integral e decisão RNF02 pelo PO permanecem pendentes. Não duplicar tokens nem realizar merge automático.
