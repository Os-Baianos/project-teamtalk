# TeamTalk — Regras e Interações do Menu Conta
**Issue:** #134 · **Status:** proposta consolidada para aprovação

## 1. Gatilho Conta
- Usar o elemento nativo `summary` dentro de `details`.
- Abrir/fechar por ativação nativa de ponteiro ou teclado.
- Seta decorativa marcada como não anunciável.
- Contador de solicitações deve manter nome acessível com o valor completo.

## 2. Navegação e permissões
- Perfil: `/perfil`.
- Contatos: `/conta/contatos`.
- Configurações: `/configuracoes`.
- Admin: `/dev`, renderizado apenas quando `souDevAction()` indicar a condição existente. A autorização real continua no servidor; a presença/ausência do link não substitui proteção de rota/API.
- Não criar novos destinos nem alterar as regras de autorização.

## 3. Sair
- Usar o formulário existente com `action={sairAction}`.
- Preservar a limpeza do cache local e o envio do endpoint quando disponível.
- Não substituir a action por navegação client-side ou por fluxo paralelo.
- A validação funcional de encerramento de sessão deverá ser executada em ambiente de teste antes da homologação.

## 4. Alvos e navegação por teclado
- Links e botão Sair: altura mínima 44 px, via `--toque-minimo`.
- Gatilho Conta: altura mínima 44 px.
- Ordem de foco igual à ordem visual/DOM.
- Escape fecha e devolve foco ao gatilho.
- Clique externo e mudança de rota fecham o menu.
- Não usar tabindex positivo.
- Verificar se foco permanece perceptível em todos os fundos e estados.

## 5. Responsividade
- Viewports de referência: 390 × 844 px e 1440 × 900 px.
- Mesmo componente para mobile e desktop.
- Breakpoint global do produto: mobile até 719 px; desktop a partir de 720 px. Não adicionar breakpoint específico para o menu.
- Painel: mínimo 224 px; máximo 288 px, limitado à largura útil do viewport.
- Garantir ausência de rolagem horizontal e que o painel não seja cortado por ancestrais/viewport.

## 6. Tokens e identidade
Usar somente os 54 tokens globais da issue #132. Não criar token local, alias, cor ad hoc, espaçamento ou raio alternativo. Em particular:
- superfícies e texto do topo: `--cor-topo`, `--cor-topo-texto`, `--cor-topo-texto-suave`;
- destaque e links: `--cor-primaria`, `--cor-link`;
- borda: `--cor-topo-borda`, `--borda-fina`;
- foco e toque: `--cor-foco`, `--foco-espessura`, `--foco-distancia`, `--toque-minimo`;
- tipografia e layout: `--fonte-familia`, `--fonte-sm`, `--peso-forte`, `--espaco-*`, `--raio-*`.

O hover do Menu Conta não usa fundo #232F3E: mantém o fundo transparente e altera somente o texto para `--cor-primaria`. Isso não altera nem amplia o conjunto de tokens globais.

## 7. Acessibilidade e contraste
- Texto normal: alvo de contraste mínimo 4,5:1.
- Indicadores não textuais de foco/controles: alvo mínimo 3:1 contra cores adjacentes.
- Não transmitir informação apenas por cor.
- Respeitar `prefers-reduced-motion`.
- Validar zoom de 200%, reflow, leitor de tela e teclado.
- A cor `--cor-foco` sobre `--cor-topo` não deve ser tratada como texto; sua adequação deve ser verificada como indicador não textual.
- A combinação de texto e fundo deve ser medida no estado renderizado, incluindo hover, foco, texto secundário e contador.

## 8. Critérios de aceite
- Destinos, ordem, permissões e action de saída preservados.
- Todos os alvos do menu com pelo menos 44 px.
- Foco visível e restauração de foco após Escape.
- Sem overflow horizontal nos viewports de referência e em largura estreita.
- Sem movimento quando o usuário solicita redução.
- Nenhum token novo ou alteração aos 54 tokens.
- Evidências de teste documentadas antes da declaração de conformidade.
