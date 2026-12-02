# Validação desktop — issue #133

Teste isolado em Chromium, com CSS original do snapshot d2af5a3 e 54 tokens do pacote #132. HTML mínimo simula classes React; não executa React, autenticação, Supabase, eventos ou aplicação completa. Movimento reduzido ativo.

| Viewport | Estado simulado | Lista (px) | Chat (px) | Grid |
|---|---|---:|---:|---|
| 390 × 844 | E01 | 390 | 0 | Conforme |
| 390 × 844 | E02 | 0 | 390 | Conforme |
| 390 × 844 | E03 | 390 | 0 | Conforme |
| 719 × 900 | E01 | 719 | 0 | Conforme |
| 719 × 900 | E02 | 0 | 719 | Conforme |
| 719 × 900 | E03 | 719 | 0 | Conforme |
| 720 × 900 | E01 | 352 | 368 | Conforme |
| 720 × 900 | E02 | 352 | 368 | Conforme |
| 720 × 900 | E03 | 352 | 368 | Conforme |
| 1440 × 900 | E01 | 352 | 1088 | Conforme |
| 1440 × 900 | E02 | 352 | 1088 | Conforme |
| 1440 × 900 | E03 | 352 | 1088 | Conforme |

12 verificações de largura aprovadas. Seleção, retorno, rolagem real, teclado, zoom, leitores de tela e WCAG integral permanecem pendentes na aplicação. RNF02: decisão do PO.

## Consolidação da etapa 6

Validação dimensional isolada em Chromium concluída: 12/12 verificações de largura conformes; validação funcional da aplicação completa pendente. Ver [VALIDACAO_DESKTOP.md](VALIDACAO_DESKTOP.md).

PT06 parcialmente validada: grid confirmado, usabilidade e overflow reais pendentes. Não houve nova execução de testes nesta consolidação.

## Referências finais e aprovações

| Prancha | SVG (px) | PNG 4x (px) | Situação |
|---|---|---|---|
| Desktop1 | 2400 × 2040 | 9600 × 8160 | Aprovada na etapa 4 |
| Desktop2 | 2400 × 1555 | 9600 × 6220 | Aprovada na etapa 5 |
| Desktop3 | 2400 × 1500 | 9600 × 6000 | Aprovada na etapa 6 |

Exportações com Roboto, fallback previsto na família Amazon Ember, Helvetica Neue, Roboto, Arial, sans-serif. As pranchas são referências documentais, não capturas da aplicação. Os seis arquivos gráficos foram preservados integralmente.

Histórico de 30/11/2026: PR #248 aberto, sem merge e sem revisão registrada na conferência. Atualização de 02/12/2026: O PR #248 foi integrado à main em 02/12/2026. A fonte compartilhada vigente é `UI-UX/tokens/`; os 54 tokens globais foram conferidos entre CSS e JSON, sem divergências. A branch foi sincronizada com a main no commit 25bd941, sem conflitos Git. Conferência visual confirmada pelo responsável UI/UX; revisão definitiva da issue #133, testes funcionais, WCAG AA integral e decisão RNF02 pelo PO permanecem pendentes. Não duplicar tokens nem realizar merge automático.


## Integração em dois commits

O primeiro commit contém os 12 arquivos novos. O PR #248 foi integrado à main em 02/12/2026. A fonte compartilhada vigente é `UI-UX/tokens/`; os 54 tokens globais foram conferidos entre CSS e JSON, sem divergências. A branch foi sincronizada com a main no commit 25bd941, sem conflitos Git. Conferência visual confirmada pelo responsável UI/UX; revisão definitiva da issue #133, testes funcionais, WCAG AA integral e decisão RNF02 pelo PO permanecem pendentes. Não duplicar tokens nem realizar merge automático.

## Consolidação — 02/12/2026

- Branch sincronizada com a main (25bd941); GitHub confirmou ausência de conflitos.
- 54/54 tokens CSS/JSON sem divergências; CSS atual conferido estaticamente.
- Seis assets gráficos com identificadores Git inalterados; caminhos do manifesto existentes.
- Conferência visual confirmada pelo responsável UI/UX em conversa; sem novas capturas ou execução independente pelo assistente.
- Testes funcionais, acessibilidade integral WCAG AA, decisão RNF02 pelo PO e revisão definitiva de Luana permanecem pendentes. Não autoriza piloto desktop.
