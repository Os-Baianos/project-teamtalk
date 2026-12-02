# TeamTalk — Especificações do Menu Conta e Sair

**Issue:** #134  
**Responsável UI/UX:** Gil  
**Versão documental:** 1.8  
**Data:** 02/12/2026  
**Branch de implementação:** `fix/134-menu-conta`

## 1. Objetivo e escopo

Documentar o Menu Conta existente na barra superior, sem criar componente paralelo nem alterar rotas, permissões ou autenticação.

Arquivos de implementação auditados:
- `DEV/front-end/src/design/componentes/barra-topo.tsx`
- `DEV/front-end/src/design/componentes/barra-topo.module.css`
- `DEV/front-end/src/sessao/acoes.ts`

Incluído: gatilho Conta, painel suspenso, e-mail da sessão, links existentes, contador de solicitações, Admin condicional, ação Sair, responsividade e estados de interação.

Fora do escopo: redesign da barra superior, novas opções/rotas, alteração de autenticação/permissões, criação/alteração de tokens globais e mudanças nos PRs #248 e #249.

## 2. Fonte de verdade dos tokens

A issue #132 consolidou **54 tokens globais**. A fonte unificada é o diretório canônico `UI-UX/tokens/` na main, nos arquivos:
- `UI-UX/tokens/teamtalk.tokens.json`
- `UI-UX/tokens/teamtalk.css`

A auditoria confirmou 54 declarações no CSS global e 20 referências de tokens no CSS Module do Menu Conta, todas existentes. Nenhum token global foi criado, removido ou alterado nesta issue.

O PR #248 foi integrado à main em 02/12/2026. Não utilizar cópias legadas em `UI-UX/Gil/tokens/` como fonte dos tokens unificados.

## 3. Decisões visuais aprovadas para a issue #134

1. **Sombra do painel:** preservar a sombra mais intensa já implementada no CSS: `0 8px 24px rgb(0 0 0 / 45%)`. Embora o token global `--sombra-painel` exista, a decisão aprovada para este componente é manter a sombra atual.
2. **Animações:** preservar os parâmetros e durações literais atuais do CSS, sem substituí-los por `--duracao-interacao`. Os tempos observados incluem `.15s`, `.18s`, `.2s`, `.25s` e `.4s`, associados às respectivas transições/animações.
3. **Cor do gatilho no estado aberto:** utilizar `#44b9ff`, conforme o registro `componentes_observados.barra_topo.valores.menu_aberto` em `teamtalk.tokens.json` da issue #132. Esse valor é uma referência observada no JSON, não um token global novo.
4. Não alterar os 54 tokens globais.

## 4. Estrutura e conteúdo

O componente usa `details/summary`:
1. Gatilho Conta, seta e contador quando há solicitações recebidas.
2. E-mail da sessão, quando disponível.
3. Perfil → `/perfil`.
4. Contatos → `/conta/contatos`, com contador quando aplicável.
5. Configurações → `/configuracoes`.
6. Admin → `/dev`, somente quando `souDevAction()` retorna verdadeiro.
7. Formulário Sair ligado a `sairAction`.

Não acrescentar opções ou destinos.

## 5. Contador

O total corresponde a `solicitacoes.recebidas.length`, carregado por `lerContaContatos()` e atualizado pelo hook `useContatosAoVivo`. Quando maior que zero, aparece no gatilho e na opção Contatos.

## 6. Dimensões e responsividade

- Primeira linha da barra: `min-height: 3.5rem` (56 px com raiz de 16 px).
- Segunda linha: `min-height: 3rem` (48 px com raiz de 16 px).
- Gatilho, opções e Sair: `min-height: var(--toque-minimo)` (44 px).
- Painel: mínimo preferencial 14rem (224 px), máximo 18rem, ambos limitados ao espaço disponível (`100vw - 2 * var(--espaco-5) - var(--espaco-3)`).
- Painel ancorado à direita do gatilho.
- Viewports de referência: mobile 390 × 844 px e desktop 1440 × 900 px.
- Breakpoint global: mobile até 719 px; desktop a partir de 720 px. Não há breakpoint próprio do menu.

Validar overflow e corte em viewports estreitos e zoom de 200%.

## 7. Interação e saída

O painel fecha por clique externo (`mousedown`), Escape e mudança de rota. Escape remove o atributo `open` somente quando o painel está aberto e devolve o foco ao `summary`.

O formulário Sair usa `sairAction`. No cliente, chama `limparCache()` e tenta obter `CHAVE_ENDPOINT` do `localStorage`; no servidor, remove a assinatura push correspondente quando há endpoint, encerra a sessão Supabase e redireciona para `/login`. A execução completa precisa ser testada em ambiente de teste.

## 8. Critérios de aceite

- Componente, ordem dos links, destinos, permissões e ação de saída preservados.
- Alvos interativos com pelo menos 44 px.
- Hover das opções com fundo transparente e texto `--cor-primaria`.
- Gatilho aberto com cor `#44b9ff`.
- Sombra intensa e animações atuais preservadas.
- Foco visível e fechamento por Escape/clique externo/rota.
- Sem overflow nos viewports homologados.
- Nenhuma alteração aos 54 tokens globais.

## 9. Homologação pendente

Permanecem pendentes evidências de contraste renderizado, teclado, leitor de tela, zoom/reflow, Chrome Android, Safari iOS, movimento reduzido e fluxo completo de Sair. A documentação não certifica conformidade WCAG AA.

## Atualização de 02/12/2026

Branch sincronizada com a main (356c423); 54 tokens conferidos sem divergências. Escape não deve deslocar foco quando o menu está fechado; limites de largura adaptados ao viewport. Validação visual e de interações na aplicação real confirmada pelo responsável UI/UX em 02/12/2026; evidências técnicas detalhadas pendentes. DEV deve avaliar tratamento de erros de remoção push e signOut; lógica de autenticação preservada. À época, PR #250 permanecia em rascunho; situação atual registrada abaixo.

## Consolidação da validação — 02/12/2026

O responsável UI/UX confirmou em conversa que conferiu a aplicação real e aprovou a validação visual e de interações. Mantêm-se as decisões de cor #44B9FF, sombra e animações, os 54 tokens globais e as correções de foco e largura do commit 97ed5f0. Não foram fornecidas capturas, matriz de resultados por navegador ou evidências independentes ao assistente. A aprovação não certifica WCAG AA, nem comprova individualmente leitor de tela, zoom/reflow, movimento reduzido, contraste renderizado, compatibilidade Android/iOS ou encerramento real da sessão. Essas verificações específicas e o tratamento de erros de logout pela equipe DEV permanecem pendentes de evidência. PR #249 integrado à main em 02/12/2026. À época, recomendava-se manter o rascunho; situação atual registrada abaixo.


## Reconciliação documental — v1.6 (02/12/2026)

PRs #248 e #249 integrados à main. Auditoria confirmou identidade dos três arquivos de tokens entre main e fix/134-menu-conta (54 tokens globais). A sincronização posterior foi confirmada no registro v1.7 abaixo. Mantêm-se a aprovação visual anterior e as pendências técnicas V01–V09, sem declarar novos testes executados. Preservar alterações recentes da equipe DEV na barra superior durante a integração.

## Registro de integração — v1.7 (02/12/2026)

Merge local da main na branch publicado no commit `de7b4fe97b6c99e4e82a54be788f2a25d8763daf`. Comparação confirmou zero commits atrás da main e identidade dos três arquivos de tokens (54 globais). CSS preservou decisões aprovadas e incorporou centralização das abas até 640 px. PR #250 aberto, Ready for review por autorização do responsável, sem merge na main. Validações V01–V09 permanecem pendentes de evidência específica. Inspeção estática: avaliar com DEV erros de logout; validar seta em movimento reduzido, precedência display:block nos links e anúncio do contador Contatos. Não são mudanças de implementação aprovadas.

## Consolidação de acessibilidade — v1.8 (02/12/2026)

Aceite visual e funcional da versão pós-integração confirmado pelo responsável UI/UX em conversa, sem evidência independente de execução pelo assistente. T02: seta muda de orientação sem transição em movimento reduzido (6f65afe). T04: rótulo do contador Contatos acrescentado (e65035c); anúncio real pendente. T03: aceite visual geral, sem alteração de alinhamento CSS. T01: encaminhado à DEV no comentário 7351744863 do PR #250; V08 pendente. Contrastes calculados sobre #161D26: texto #F9F9FA 16,12:1; e-mail #C6C6CD 9,99:1; hover/contador #FF9900 7,92:1; aberto #44B9FF 7,78:1; foco #006CE0 3,41:1. Medições estáticas, não renderizadas. Três arquivos de tokens idênticos à main; 54 globais preservados. V01–V09 mantêm necessidade de evidências específicas; não declarar homologação WCAG AA. PR pronto para revisão, sem autorização de merge automático.
