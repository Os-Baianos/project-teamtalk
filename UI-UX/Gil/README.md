# TeamTalk — Pacote de UI Assets e Handoff

Pacote histórico v2.6: seis pranchas aprovadas e 27 ícones SVG. A issue #132 não modifica esses assets.

## Referência visual ativa
- [Tokens compartilhados](../tokens/README.md): CSS, JSON, script e prancha.
- [Registro de decisões](handoff/REGISTRO_DE_DECISOES.md).
- [Guia de implementação](handoff/GUIA_IMPLEMENTACAO_UIUX.md).
- [Manifesto](handoff/ASSET_MANIFEST.json).

`icons/`, `fonts/`, `references/` e `documentation/` permanecem preservados. Os DOCX/PDF da Lista de Conversas e Tela Conversa registram o escopo anterior; não prevalecem sobre a implementação atual. Não distribuir fontes ou marcas proprietárias sem autorização. Preservar viewBox, proporções e nomes dos SVGs. Mudanças comuns exigem concordância de Gil e Luana. Não manter cópias ativas dos tokens nesta pasta.

## Histórico preservado
[Versão integral anterior, fixada no commit de origem](https://github.com/Os-Baianos/project-teamtalk/blob/d2af5a3e65e455e5490ca46ff39a9e4c4b9c1a00/UI-UX/Gil/README.md). As instruções antigas de integração, tema verde, dimensões e regras funcionais não constituem orientação vigente. O histórico permanece consultável sem reescrever os materiais aprovados.


## Issue #133 — Layout desktop

[Handoff desktop aprovado](documentation/desktop/README.md). Referência: front-end atual (snapshot d2af5a3); desktop a partir de 720 px, lista 22 rem (352 px com raiz 16 px), chat flexível; mobile até 719 px, uma coluna por vez. E01 nenhuma conversa selecionada, E02 conversa aberta, E03 lista vazia. Três pranchas aprovadas pelo responsável de UI-UX; revisão da Luana pendente. Validação dimensional isolada 12/12 conforme relatório; validação funcional e acessibilidade pendentes. RNF02 depende do PO. Tokens compartilhados da issue #132 dependem do PR #248; não duplicar. Esta seção não redefine regras funcionais históricas.

> Integração antecipada autorizada no [PR #249](https://github.com/Os-Baianos/project-teamtalk/pull/249), em rascunho. A referência compartilhada está proposta no [PR #248](https://github.com/Os-Baianos/project-teamtalk/pull/248), ainda sem merge. Até sua integração, consultar a [branch de tokens](https://github.com/Os-Baianos/project-teamtalk/tree/docs/132-tokens/UI-UX/tokens). Reconciliar com a main após o merge do #248 e obter revisão definitiva antes de retirar o rascunho ou mesclar o #249.
