# TeamTalk — Regras e Interações do Menu Conta

**Issue:** #134  
**Versão documental:** 1.3  
**Data:** 30/11/2026

## 1. Gatilho Conta

- Usar o elemento nativo `summary` dentro de `details`.
- Abrir/fechar por interação nativa de ponteiro ou teclado.
- Seta decorativa não anunciada separadamente.
- Contador deve expor rótulo acessível com o valor completo.
- Alvo mínimo conforme `--toque-minimo` (44 px).

## 2. Navegação e permissões

- Perfil: `/perfil`.
- Contatos: `/conta/contatos`.
- Configurações: `/configuracoes`.
- Admin: `/dev`, exibido somente quando `souDevAction()` retorna verdadeiro.
- A autorização real permanece no servidor.
- Não criar novos destinos nem alterar permissões.

## 3. Contador

O total é `solicitacoes.recebidas.length), carregado por `lerContaContatos()` e atualizado por `useContatosAoVivo`. Quando maior que zero, aparece no gatilho e em Contatos.

## 4. Sair

Preservar o formulário com `action={sairAction}`. O cliente limpa cache e tenta repassar o endpoint armazenado; a action remove a assinatura push quando aplicável, encerra a sessão Supabase e redireciona para `/login`. Testar o fluxo completo em ambiente de teste.

## 5. Alvos, teclado e fechamento

- Gatilho, links e botão Sair com pelo menos 44 px.
- Foco visível com tokens globais.
- Escape fecha o painel e tenta restaurar o foco ao gatilho.
- Clique externo (`mousedown`) e mudança de rota fecham o menu.
- Não usar `tabindex` positivo.

## 6. Responsividade

- Viewports: 390 × 844 px e 1440 × 900 px.
- Mesmo componente em mobile e desktop.
- Breakpoint global: mobile até 719 px; desktop a partir de 720 px.
- Painel: mínimo 14rem; máximo `min(18rem, calc(100vw - 2 * var(--espaco-3)))`.
- Validar ausência de overflow/corte em larguras estreitas.

## 7. Tokens e decisões visuais

A fonte única dos **54 tokens globais** é a branch `docs/132-tokens`, arquivos `UI-UX/tokens/teamtalk.tokens.json` e `UI-UX/tokens/teamtalk.css`. Não criar, remover ou alterar tokens nesta issue.

Decisões aprovadas:
- **Sombra:** manter `0 8px 24px rgb(0 0 0 / 45%)`, preservando a sombra mais intensa atual em vez do valor genérico de `--sombra-painel`.
- **Animações:** manter os parâmetros atuais no CSS (`.15s`, `.18s`, `.2s`, `.25s` e `.4s`), sem substituí-los por `--duracao-interacao`.
- **Estado aberto:** usar `#44b9ff), conforme `componentes_observados.barra_topo.valores.menu_aberto` no JSON da issue #132. Esse valor observado não constitui token global novo.
- Hover das opções permanece com fundo transparente e texto `--cor-primaria`.

## 8. Acessibilidade

- Texto normal: referência mínima de contraste 4,5:1.
- Indicadores não textuais: referência mínima 3:1 quando aplicável.
- Validar foco, teclado, leitor de tela, zoom de 200%, reflow e movimento reduzido.
- Medir cores no estado renderizado, incluindo o novo estado aberto `#44b9ff`.
- Não declarar conformidade WCAG AA sem evidências de homologação.
