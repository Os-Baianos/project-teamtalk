# Estados e interações desktop

TeamTalk \| Layout Desktop \| v1.0 \| Novembro/2026 \| Issue #133

Base: branch main, commit d2af5a3e65e455e5490ca46ff39a9e4c4b9c1a00, conforme mapeamento das etapas 1--3. Validação dimensional isolada em Chromium concluída: 12/12 verificações de largura conformes; validação funcional da aplicação completa pendente. Ver [VALIDACAO_DESKTOP.md](VALIDACAO_DESKTOP.md).

## Matriz de estados — escopo revisado

| ID | Estado | Condição e comportamento |
|---|---|---|
| E01 | Nenhuma conversa selecionada | Lista preenchida; painel direito com símbolo e “Escolha uma conversa para começar”. |
| E02 | Conversa aberta | Seleção ativa; lista à esquerda e histórico/compositor à direita. |
| E03 | Lista vazia | Sem conversas e sem novos contatos; “Nenhuma conversa ainda.”; painel direito sem seleção. |

## Transição responsiva

- Desktop acima de 719 px: duas colunas, 22rem e 1fr; referência 1440 × 900 px, 352 e 1088 px nominais.
- Mobile até 719 px: uma coluna por vez; referência 390 × 844 px. Sem seleção, lista; com seleção, conversa. Voltar retorna à lista.
- Mobile é representação responsiva dos mesmos estados, não estados adicionais.
- Carregamento, erro, pesquisa, recolhimento e histórico vazio permanecem na aplicação, fora da matriz de aceite desta entrega.

## Validação dimensional e verificações futuras

E01–E03 foram simulados em HTML isolado nas quatro larguras, com 12/12 verificações dimensionais conformes. Seleção, retorno, rolagem e teclado na aplicação real permanecem pendentes.

Fonte: `DEV/front-end/src/app/conversas/tela-conversas.tsx` e `conversas.module.css`; [issue #133](https://github.com/Os-Baianos/project-teamtalk/issues/133).

## Referências finais e aprovações

| Prancha | SVG (px) | PNG 4x (px) | Situação |
|---|---|---|---|
| Desktop1 | 2400 × 2040 | 9600 × 8160 | Aprovada na etapa 4 |
| Desktop2 | 2400 × 1555 | 9600 × 6220 | Aprovada na etapa 5 |
| Desktop3 | 2400 × 1500 | 9600 × 6000 | Aprovada na etapa 6 |

Exportações com Roboto, fallback previsto na família Amazon Ember, Helvetica Neue, Roboto, Arial, sans-serif. As pranchas são referências documentais, não capturas da aplicação. Os seis arquivos gráficos foram preservados integralmente.

## Dependência do Design System

PR #248 aberto e sem merge na consulta da conferência final de 30/11/2026; revisão da Luana pendente. Revalidado na etapa 7: aberto, sem merge e sem revisões; revalidar antes do merge; não duplicar tokens nem realizar merge próprio.


## Integração em dois commits

O primeiro commit contém os 12 arquivos novos. Os quatro arquivos compartilhados serão reconciliados com a main após o merge do [PR #248](https://github.com/Os-Baianos/project-teamtalk/pull/248). Até lá, a referência dos tokens compartilhados está na [branch docs/132-tokens](https://github.com/Os-Baianos/project-teamtalk/tree/docs/132-tokens/UI-UX/tokens); o destino definitivo é `UI-UX/tokens/`. Não duplicar tokens. Não realizar merge da issue #133 antes de resolver a dependência.
