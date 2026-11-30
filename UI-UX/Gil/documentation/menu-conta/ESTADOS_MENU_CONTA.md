# TeamTalk — Estados do Menu Conta
**Issue:** #134 · **Status:** proposta consolidada para aprovação

## 1. Fechado
- O painel não está visível.
- O gatilho Conta permanece na primeira linha da barra superior, alinhado à direita.
- O contador de solicitações aparece somente quando há pendências.
- O gatilho mantém alvo mínimo de 44 × 44 px.

## 2. Aberto
- O painel aparece abaixo do gatilho e alinhado à sua borda direita.
- A seta do gatilho gira para indicar expansão.
- O painel apresenta, na ordem implementada: e-mail (se disponível), Perfil, Contatos, Configurações, Admin (condicional) e Sair.
- Fundo e texto usam `--cor-topo`, `--cor-topo-texto` e `--cor-topo-texto-suave`; bordas usam `--cor-topo-borda`.
- A largura é de 224 px a 288 px, limitada ao espaço disponível do viewport.

## 3. Hover
- Aplicável somente a dispositivos que reportam capacidade de hover.
- Opção sob o ponteiro: fundo transparente e texto `--cor-primaria`.
- Não usar o fundo legado `#232F3E` no Menu Conta.
- Hover não é substituto do foco de teclado e não deve ser a única indicação de estado.

## 4. Foco de teclado
- Links e botão Sair recebem indicador `:focus-visible`.
- O indicador usa `--foco-espessura`, `--foco-distancia` e `--cor-foco`.
- O gatilho nativo `summary` deve permanecer operável por teclado.
- Ao pressionar Escape, o painel fecha e o foco retorna ao `summary` do menu.
- A sequência de foco segue a ordem do DOM; não usar tabindex positivo.

## 5. Fechamento
- Clique fora do painel: fecha.
- Tecla Escape: fecha e restaura o foco ao gatilho.
- Mudança de rota: fecha.
- Ativar um link: segue o destino existente; o efeito de rota fecha o painel.

## 6. Responsividade
Viewports de referência: 390 × 844 px (mobile) e 1440 × 900 px (desktop). O mesmo componente é usado nos dois contextos. Não há breakpoint próprio do menu. A largura do painel é limitada para evitar overflow horizontal em viewports estreitos. A barra respeita safe areas já implementadas.

## 7. Movimento
A animação do painel e da seta só pode ocorrer quando `prefers-reduced-motion: no-preference`. Com preferência por movimento reduzido, a transição deve ser suprimida.

## 8. Evidências ainda pendentes
A representação nesta especificação descreve o comportamento do código. Capturas em navegadores reais, teste de teclado, leitor de tela, zoom de 200% e verificação de contraste renderizado continuam pendentes.
