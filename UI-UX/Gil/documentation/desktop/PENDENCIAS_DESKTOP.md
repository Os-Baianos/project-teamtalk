# Pendências técnicas desktop

TeamTalk \| Layout Desktop \| v1.0 \| Novembro/2026 \| Issue #133

Base: branch main, commit d2af5a3e65e455e5490ca46ff39a9e4c4b9c1a00, conforme mapeamento das etapas 1--3. Validação dimensional isolada em Chromium concluída: 12/12 verificações de largura conformes; validação funcional da aplicação completa pendente. Ver [VALIDACAO_DESKTOP.md](VALIDACAO_DESKTOP.md).

  -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  ID                      Constatação                                                                Tratamento
  ----------------------- -------------------------------------------------------------------------- ----------------------------------------------------------------------------------
  PT01                    Menu de mensagem 28 px, abaixo da diretriz de 44 px                        Documentar e verificar área interativa real

  PT02                    Navegação 36 px, abaixo de 44 px                                           Documentar e verificar área interativa real

  PT03                    Pesquisa mínimo 36 px; CSS local remove outline e sombra do input          Validar altura e foco efetivo, inclusive indicador no contêiner

  PT04                    Iniciais #FF9900 sobre #F2F8FD: aproximadamente 2,00:1                     Registrar contraste; não alterar aplicação

  PT05                    Laranja sobre branco: aproximadamente 2,14:1                               Verificar textos locais, incluindo digitando, citações, autor e links de contato

  PT06                    Em 720 px, chat nominal 368 px com lista aberta                            Parcialmente validada: largura confirmada; testar overflow, conteúdo longo e compositor na aplicação real

  PT07                    Cobertura de foco e navegação por teclado não validada                     Testar Tab, Shift+Tab, ativação, menus e retorno de foco

  PT08                    Zoom e leitores de tela não validados                                      Testar zoom 200%, leitura, rótulos e movimento reduzido

  PT09                    RNF02 exige acesso exclusivamente mobile, em conflito com layout desktop   Registrar para decisão formal do PO; não alterar requisitos

  PT10                    PR #248 da issue #132 integrado em 02/12/2026   Dependência de tokens resolvida; atualização da branch e revisão da issue #133 pendentes
  -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

## Escopo revisado

As pendências de acessibilidade e RNF02 continuam pertinentes aos componentes comuns. Não constituem estados adicionais da Prancha 2. A validação prioriza E01–E03 e a transição desktop/mobile; demais verificações são complementares, sem ampliar o aceite da issue.

## Critérios e limites

-   Diretriz de toque do projeto: 44 px, confortável 48 px. Dimensões CSS menores não demonstram isoladamente falha WCAG AA.
-   Contraste de texto normal: 4,5:1; texto grande: 3:1; controles aplicáveis: 3:1. Avaliação de pares de cores não equivale à certificação WCAG.
-   Foco global: token de 3 px com distância 3 px; há regras locais de 2 px e pesquisa sem outline próprio. Conferir comportamento efetivo.
-   Não criar tokens adicionais nem modificar DEV, requisitos do PO ou pranchas históricas.
-   Validação dimensional isolada em Chromium concluída: 12/12 verificações de largura conformes; validação funcional da aplicação completa pendente. Ver [VALIDACAO_DESKTOP.md](VALIDACAO_DESKTOP.md).
-   A revisão da Luana e a integração no GitHub pertencem às etapas 7--8. Não realizar merge próprio.

## Fontes

`docs/02-requisitos-nao-funcionais.md` (RNF02), `AGENTS.md`, CSS e JSX de conversas, CSS de avatar e tokens globais. [Issue #133](https://github.com/Os-Baianos/project-teamtalk/issues/133), [PR #248](https://github.com/Os-Baianos/project-teamtalk/pull/248).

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

Atualização de 02/12/2026: dependência #248 resolvida e branch sincronizada (25bd941). Conferência visual confirmada pelo responsável UI/UX. Permanecem as pendências funcionais, WCAG AA integral, RNF02 e revisão definitiva.
