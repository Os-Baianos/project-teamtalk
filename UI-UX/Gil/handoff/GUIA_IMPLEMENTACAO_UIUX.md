# TeamTalk — Guia de implementação UI/UX

## Referência atual — issue #132
Consultar [tokens compartilhados](../../tokens/README.md), [JSON](../../tokens/teamtalk.tokens.json), [CSS](../../tokens/teamtalk.css) e [prancha](../../tokens/reference/DesignSystem.png). Usar os nomes `--cor-*`, `--fonte-*` e demais variáveis existentes na aplicação. Não alterar imports em DEV nesta issue.

A família tipográfica declarada é Amazon Ember, Helvetica Neue, Roboto, Arial, sans-serif; respeitar licenças. Usar SVGs autorizados preservando geometria. A diretriz de toque é 44 px, confortável 48 px; o botão compartilhado declara mínimo de 32 px. Verificar contraste, foco, teclado, movimento reduzido e dimensões renderizadas na etapa 6. Não declarar conformidade antecipadamente.

As seis pranchas e documentos DOCX/PDF anteriores são referências históricas. Regras de anexos, edição, retenção, exclusão e permissões não são redefinidas pela issue #132. Consultar Produto e implementação para divergências. O registro histórico permanece no [registro de decisões](REGISTRO_DE_DECISOES.md).

Revisão de ambos os designers obrigatória antes do merge.

## Histórico preservado
[Versão integral anterior, fixada no commit de origem](https://github.com/Os-Baianos/project-teamtalk/blob/d2af5a3e65e455e5490ca46ff39a9e4c4b9c1a00/UI-UX/Gil/handoff/GUIA_IMPLEMENTACAO_UIUX.md). As instruções antigas de integração, tema verde, dimensões e regras funcionais não constituem orientação vigente. O histórico permanece consultável sem reescrever os materiais aprovados.


## Issue #133 — Layout desktop

[Handoff desktop aprovado](../documentation/desktop/README.md). Referência: front-end atual (snapshot d2af5a3); desktop a partir de 720 px, lista 22 rem (352 px com raiz 16 px), chat flexível; mobile até 719 px, uma coluna por vez. E01 nenhuma conversa selecionada, E02 conversa aberta, E03 lista vazia. Três pranchas aprovadas pelo responsável de UI-UX; revisão da Luana pendente. Validação dimensional isolada 12/12 conforme relatório; validação funcional e acessibilidade pendentes. RNF02 depende do PO. Tokens compartilhados da issue #132 dependem do PR #248; não duplicar. Esta seção não redefine regras funcionais históricas.

> Integração antecipada autorizada no [PR #249](https://github.com/Os-Baianos/project-teamtalk/pull/249), em rascunho. A referência compartilhada está proposta no [PR #248](https://github.com/Os-Baianos/project-teamtalk/pull/248), ainda sem merge. Até sua integração, consultar a [branch de tokens](https://github.com/Os-Baianos/project-teamtalk/tree/docs/132-tokens/UI-UX/tokens). Reconciliar com a main após o merge do #248 e obter revisão definitiva antes de retirar o rascunho ou mesclar o #249.
