# TeamTalk — Especificações do Menu Conta e Sair
**Issue:** #134  
**Responsável UI/UX:** Gil  
**Status:** proposta consolidada para aprovação  
**Branch de trabalho:** `fix/134-menu-conta`

## 1. Objetivo e escopo
Documentar o menu Conta existente na barra superior do TeamTalk, sem criar um componente paralelo nem alterar rotas, permissões ou fluxos de autenticação. A implementação de referência é `DEV/front-end/src/design/componentes/barra-topo.tsx` e seu CSS Module correspondente.

Incluído: gatilho Conta, painel suspenso, identificação da sessão, links existentes, opção Sair, estado condicional Admin, responsividade e estados de interação.  
Fora do escopo: redesign da barra superior, novas opções/rotas, alteração da autenticação, alteração de permissões, mudança de tokens globais ou modificação dos PRs #248 e #249.

## 2. Fonte visual única
A issue #132 consolidou 54 tokens globais. O menu deve consumir esses tokens existentes; não criar variáveis, cores, escalas ou aliases adicionais. A referência de tokens estruturada é `UI-UX/tokens/teamtalk.tokens.json` e sua folha CSS gerada é `UI-UX/tokens/teamtalk.css` na branch da issue #132. A integração definitiva desses arquivos na main continua sujeita ao fluxo do PR #248.

Tokens relevantes:
- Fundo da barra/painel: `--cor-topo`
- Texto no topo: `--cor-topo-texto` e `--cor-topo-texto-suave`
- Destaque: `--cor-primaria`
- Link: `--cor-link`
- Borda: `--cor-topo-borda` e `--borda-fina`
- Tipografia: `--fonte-familia`, `--fonte-sm`, `--peso-forte`
- Espaçamento: `--espaco-1`, `--espaco-2`, `--espaco-3`, `--espaco-4`
- Forma: `--raio-sm`, `--raio-md`
- Acessibilidade: `--toque-minimo`, `--foco-espessura`, `--foco-distancia`, `--cor-foco`
- Movimento: `--duracao-interacao`

Não usar os valores antigos documentados para hover de MenuAcoes como tokens do Menu Conta. Na implementação desta issue, o hover das opções do Menu Conta é apenas textual: fundo transparente e texto `--cor-primaria`.

## 3. Estrutura e conteúdo
O componente é um `details/summary` nativo:
1. Gatilho `Conta`, com seta e contador de solicitações pendentes quando maior que zero.
2. E-mail da sessão, quando disponível.
3. Link Perfil → `/perfil`.
4. Link Contatos → `/conta/contatos`, com contador quando aplicável.
5. Link Configurações → `/configuracoes`.
6. Link Admin → `/dev`, exibido somente quando a condição de conta desenvolvedora é verdadeira.
7. Formulário Sair conectado a `sairAction`; o handler limpa o cache e repassa o endpoint armazenado quando disponível.

A ordem acima reflete a implementação auditada. Não inferir nem acrescentar itens.

## 4. Dimensões e layout
- Barra: primeira linha com altura mínima de 56 px; segunda linha de navegação com altura mínima de 48 px.
- Gatilho Conta: herda o alvo mínimo global de 44 px.
- Painel: largura mínima de 224 px; largura máxima de 288 px, limitada também à largura disponível do viewport.
- Alinhamento: painel ancorado à direita do gatilho Conta.
- Opções e botão Sair: altura mínima de 44 px via `--toque-minimo`.
- Espaçamentos, bordas, raios e tipografia devem usar tokens existentes.
- O painel não pode provocar rolagem horizontal em telas estreitas.

Viewports de referência para documentação: mobile 390 × 844 px e desktop 1440 × 900 px. O menu usa o mesmo componente em ambos; não há uma implementação separada por breakpoint. A aplicação mantém a regra global mobile até 719 px e desktop a partir de 720 px, sem criar breakpoint específico para o menu.

## 5. Tipografia e conteúdo
Usar `--fonte-familia` e `--fonte-sm` para opções e e-mail, com pesos definidos pelos tokens. O e-mail deve truncar visualmente quando exceder a largura do painel, sem quebrar o layout. Os rótulos permanecem em português brasileiro.

## 6. Estados documentados
Fechado, aberto, hover e foco são estados distintos. Ver `ESTADOS_MENU_CONTA.md` para especificação detalhada.

## 7. Critérios de aceite
- O menu continua sendo o componente existente, sem duplicação.
- O painel e os links mantêm a ordem e os destinos implementados.
- Admin só aparece conforme a condição já existente.
- Sair continua ligado a `sairAction`.
- Todos os alvos interativos do painel têm pelo menos 44 px de altura.
- Hover não introduz cor fora dos tokens: apenas texto em `--cor-primaria`.
- Foco visível usa os tokens globais.
- O painel respeita a largura do viewport e não causa overflow horizontal.
- Escape fecha o menu e devolve o foco ao gatilho.
- Clique externo e navegação fecham o menu.
- Nenhuma alteração aos 54 tokens globais.

## 8. Validação ainda necessária
A documentação não equivale a homologação. Permanecem pendentes testes renderizados de contraste, navegação por teclado, leitor de tela, zoom de 200%, Chrome Android e Safari iOS. Não declarar conformidade WCAG AA integral antes dos resultados.
