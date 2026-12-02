# TeamTalk — Issue #133 — Etapa 6

Pacote aprovado para integração. Novembro/2026. Escopo: duas colunas no desktop, breakpoint de 719 px e três estados E01–E03. Mobile com uma coluna por vez. Não altera DEV, tokens ou requisitos do PO.

## Conteúdo e uso

- [Desktop1.png](../../references/desktop/Desktop1.png) / [SVG](vetores/Desktop1.svg): design visual; aprovados.
- [Desktop2.png](../../references/desktop/Desktop2.png) / [SVG](vetores/Desktop2.svg): estados e interações; aprovados.
- [Desktop3.png](../../references/desktop/Desktop3.png) / [SVG](vetores/Desktop3.svg): regras e especificações; aprovados.
- ESPECIFICACOES_DESKTOP.md: medidas e componentes.
- ESTADOS_DESKTOP.md: três estados e transição responsiva.
- PENDENCIAS_DESKTOP.md: PT01–PT10, incluindo PT06 parcialmente validada.
- VALIDACAO_DESKTOP.md: resultados e limites dos testes isolados.
- README.md: índice e conferência de integridade.

PNG para consulta; SVG para edição futura. Não substituir pranchas aprovadas sem autorização. Os 54 tokens da issue #132 são referência compartilhada, não duplicados neste pacote. PNG em `../../references/desktop/`; SVG em `vetores/`.

## Referências finais e aprovações

| Prancha | SVG (px) | PNG 4x (px) | Situação |
|---|---|---|---|
| Desktop1 | 2400 × 2040 | 9600 × 8160 | Aprovada na etapa 4 |
| Desktop2 | 2400 × 1555 | 9600 × 6220 | Aprovada na etapa 5 |
| Desktop3 | 2400 × 1500 | 9600 × 6000 | Aprovada na etapa 6 |

Exportações com Roboto, fallback previsto na família Amazon Ember, Helvetica Neue, Roboto, Arial, sans-serif. As pranchas são referências documentais, não capturas da aplicação. Os seis arquivos gráficos foram preservados integralmente.

## Validação e dependências

Validação dimensional isolada em Chromium concluída: 12/12 verificações de largura conformes; validação funcional da aplicação completa pendente. Ver [VALIDACAO_DESKTOP.md](VALIDACAO_DESKTOP.md).

Histórico de 30/11/2026: PR #248 aberto, sem merge e sem revisão registrada na conferência. Atualização de 02/12/2026: O PR #248 foi integrado à main em 02/12/2026. A fonte compartilhada vigente é `UI-UX/tokens/`; os 54 tokens globais foram conferidos entre CSS e JSON, sem divergências. A branch foi sincronizada com a main no commit 25bd941, sem conflitos Git. Conferência visual confirmada pelo responsável UI/UX; revisão definitiva da issue #133, testes funcionais, WCAG AA integral e decisão RNF02 pelo PO permanecem pendentes. Não duplicar tokens nem realizar merge automático.

RNF02: decisão formal do PO pendente. Acessibilidade integral, testes funcionais e revisão da Luana pendentes. Nenhuma alteração no GitHub.

## Integridade dos originais gráficos (SHA-256)

- `Desktop1.png`: `87722f7a3eb4c38355bcc338b630b854234a82f5299b20228fd16deb33624e6a`
- `Desktop1.svg`: `27ee86ff4854e64b5ca601c6b4774e79bb4e0dd236b4c16143149bb4b25476f2`
- `Desktop2.png`: `3f79828beb9c6ed8b3a46465beaa4de147bc66771343b6008d54476b345ad10d`
- `Desktop2.svg`: `7953d033c8883dff3c25c8d72af611e1e6ebe8131d9e96e4775a0c1ec0c66eab`
- `Desktop3.png`: `c03ebbdc7ae79d48b56fab8a8d2588c958edec06eb9564b78390dc52853e213f`
- `Desktop3.svg`: `27d24384e2405bb04343bbd31bdd23cd98aebb5466d573b2b26f07ca661187a9`


## Integração em dois commits

O primeiro commit contém os 12 arquivos novos. O PR #248 foi integrado à main em 02/12/2026. A fonte compartilhada vigente é `UI-UX/tokens/`; os 54 tokens globais foram conferidos entre CSS e JSON, sem divergências. A branch foi sincronizada com a main no commit 25bd941, sem conflitos Git. Conferência visual confirmada pelo responsável UI/UX; revisão definitiva da issue #133, testes funcionais, WCAG AA integral e decisão RNF02 pelo PO permanecem pendentes. Não duplicar tokens nem realizar merge automático.
