# TeamTalk — Estados do Menu Conta

**Issue:** #134  
**Versão documental:** 1.3  
**Data:** 30/11/2026

## 1. Fechado

- Painel oculto.
- Gatilho Conta na primeira linha, alinhado à direita.
- Contador aparece somente quando existem solicitações recebidas.
- Alvo mínimo conforme `--toque-minimo` (44 px).

## 2. Aberto

- Painel abaixo do gatilho, alinhado à direita.
- Seta gira para indicar expansão.
- Conteúdo na ordem implementada: e-mail (se disponível), Perfil, Contatos, Configurações, Admin condicional e Sair.
- O texto do gatilho muda para **#44b9ff**, conforme a referência observada `componentes_observados.barra_topo.valores.menu_aberto` do JSON da issue #132.
- O valor `#44b9ff` é uma referência de componente observada no JSON; não é um token global adicional.
- Painel mantém a sombra intensa atual: `0 8px 24px rgb(0 0 0 / 45%)).

## 3. Hover

- Opções com hover mantêm fundo transparente e texto `--cor-primaria`.
- Hover não substitui foco de teclado.

## 4. Foco e fechamento

- Links e botão Sair usam `:focus-visible` com tokens globais.
- Gatilho nativo `summary` operável por teclado.
- Escape fecha o painel e tenta restaurar o foco ao gatilho.
- Clique externo (`mousedown`) e mudança de rota fecham o painel.
- Ordem de foco segue a ordem natural do DOM.

## 5. Responsividade

- Viewports: 390 × 844 px (mobile) e 1440 × 900 px (desktop).
- Mesmo componente nos dois contextos.
- Breakpoint global: mobile até 719 px; desktop a partir de 720 px.
- Painel limitado entre 14rem e 18rem, também condicionado ao viewport.
- Testar viewports estreitos, zoom e ausência de overflow/corte.

## 6. Movimento

Preservar os parâmetros e durações atualmente implementados no CSS: `.15s`, `.18s`, `.2s`, `.25s` e `.4s`, conforme cada transição/animação. Não substituir nesta issue pelo token `--duracao-interacao`. As animações permanecem condicionadas a `prefers-reduced-motion: no-preference`.

## 7. Evidências pendentes

Capturas em navegadores reais, teclado, leitor de tela, zoom de 200%, reflow, movimento reduzido e contraste renderizado ainda precisam ser registrados. A prancha e a documentação não equivalem à certificação de acessibilidade.
