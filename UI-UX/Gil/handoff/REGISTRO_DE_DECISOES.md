# TeamTalk — Registro de Decisões

## Registro histórico preservado
| ID | Tema | Decisão / valor | Status histórico |
|---|---|---|---|
| D-01 | Viewport de referência | 390 × 844 CSS px | Aprovado |
| D-02 | Área mínima de toque | 44 × 44 CSS px | Aprovado |
| D-03 | PDF | Somente PDF; máximo de 10 MB por arquivo | Aprovado |
| D-04 | Edição de mensagem | Até 15 minutos após envio; exibir “Editada” | Aprovado |
| D-05 | Retenção do histórico | Prazo indeterminado, sem expiração automática definida | Aprovado |
| D-06 | Anexar PDF | Botão “+” | Aprovado |
| D-07 | Chamadas | Áudio e vídeo indisponíveis | Aprovado |
| D-08 | Ações de mensagem | Copiar, responder, encaminhar, editar e excluir | Aprovado como conjunto de ações |
| D-09 | Escopo da exclusão | Somente para quem exclui, para todos ou ambas | Pendente de Produto |
| D-10 | Histórico de versões editadas | Armazenamento de versões anteriores | Não definido |
| D-11 | Fonte | Amazon Ember; fallback Inter/Arial/sans-serif | Condicionado à licença dos arquivos |
| D-12 | Avatares | Cor por departamento conforme tokens | Aprovado |

## Issue #132 — Novembro/2026
D-13: front-end atual é referência visual; tokens em `UI-UX/tokens/`. D-14: JSON e CSS sincronizados, propriedades de componentes documentais. D-15: fonte alternativa Helvetica Neue, Roboto, Arial, sans-serif; avatares conforme implementação atual. D-16: 390 × 844 é referência de prancha, não restrição; layout responsivo. D-17: preservar histórico e separar regras funcionais. D-18: mínimo CSS de botão 32 px versus diretriz de toque 44 px; validação pendente.

Etapas 1–4 aprovadas pelo Gil; revisão da Luana e validação técnica pendentes. Consultar [registro compartilhado](../../tokens/REGISTRO_DE_DECISOES.md).


## Issue #133 — Layout desktop

[Handoff desktop aprovado](../documentation/desktop/README.md). Referência: front-end atual (snapshot d2af5a3); desktop a partir de 720 px, lista 22 rem (352 px com raiz 16 px), chat flexível; mobile até 719 px, uma coluna por vez. E01 nenhuma conversa selecionada, E02 conversa aberta, E03 lista vazia. Três pranchas aprovadas pelo responsável de UI-UX; revisão da Luana pendente. Validação dimensional isolada 12/12 conforme relatório; validação funcional e acessibilidade pendentes. RNF02 depende do PO. Tokens compartilhados da issue #132 dependem do PR #248; não duplicar. Esta seção não redefine regras funcionais históricas.

> Integração antecipada autorizada no [PR #249](https://github.com/Os-Baianos/project-teamtalk/pull/249), em rascunho. A referência compartilhada está proposta no [PR #248](https://github.com/Os-Baianos/project-teamtalk/pull/248), ainda sem merge. Até sua integração, consultar a [branch de tokens](https://github.com/Os-Baianos/project-teamtalk/tree/docs/132-tokens/UI-UX/tokens). Reconciliar com a main após o merge do #248 e obter revisão definitiva antes de retirar o rascunho ou mesclar o #249.
