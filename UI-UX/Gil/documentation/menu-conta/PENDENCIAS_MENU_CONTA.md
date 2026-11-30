# TeamTalk — Pendências de Validação do Menu Conta
**Issue:** #134 · **Status:** acompanhamento para homologação

Este documento separa correções de implementação já preparadas das verificações que exigem execução/renderização em navegador ou dispositivo. A conclusão documental não representa certificação de acessibilidade.

## 1. Correções preparadas na branch fix/134-menu-conta
| ID | Item | Situação |
|---|---|---|
| P01 | Alvos de toque das opções e botão Sair com mínimo de 44 px | Código atualizado |
| P02 | Foco visível com tokens globais | Código atualizado |
| P03 | Hover sem fundo legado #232F3E; destaque textual com --cor-primaria | Código atualizado |
| P04 | Limite de largura do painel em viewports estreitos | Código atualizado |
| P05 | Escape fecha e devolve foco ao gatilho | Código atualizado |

## 2. Validações técnicas pendentes
| ID | Verificação | Evidência necessária |
|---|---|---|
| V01 | Contraste de texto e elementos em todos os estados | Medições de cores efetivamente renderizadas para painel, texto, e-mail, contador, hover e foco |
| V02 | Teclado | Roteiro com Tab, Shift+Tab, Enter, Espaço e Escape; registrar ordem e retorno do foco |
| V03 | Leitor de tela | Verificar anúncio do gatilho, estado expandido, contador, links e botão Sair |
| V04 | Zoom de 200% e reflow | Evidência sem perda de conteúdo ou rolagem horizontal indevida |
| V05 | Mobile real | Chrome Android, viewport estreito, toque e safe areas |
| V06 | iOS real | Safari iOS, toque, safe areas e comportamento de foco |
| V07 | Movimento reduzido | Confirmar ausência de animações com prefers-reduced-motion |
| V08 | Fluxo Sair | Confirmar execução da sairAction, limpeza de cache e encerramento de sessão em ambiente de teste |

## 3. Critério para WCAG
Não declarar conformidade integral WCAG AA até concluir as verificações relevantes e registrar evidências. Contraste de texto normal deve atingir 4,5:1; componentes e indicadores não textuais devem atingir 3:1 quando aplicável.

## 4. Dependências e governança
- Os 54 tokens globais pertencem à issue #132. Não alterar ou duplicar tokens nesta issue.
- PR #248 (issue #132) permanece separado e não deve ser modificado por esta entrega.
- PR #249 (issue #133) permanece em rascunho e não deve ser modificado.
- Mudanças em componente compartilhado exigem acordo de Gil e Luana, conforme `UI-UX/Luana/README.md`.
- A implementação desta issue está na branch `fix/134-menu-conta`; não integrar à main sem revisão e aprovação.
