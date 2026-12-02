# TeamTalk — Estados do Menu Conta

**Issue:** #134  
**Versão documental:** 1.8  
**Data:** 02/12/2026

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
- Painel mantém a sombra intensa atual: `0 8px 24px rgb(0 0 0 / 45%)`.

## 3. Hover

- Opções com hover mantêm fundo transparente e texto `--cor-primaria`.
- Hover não substitui foco de teclado.

## 4. Foco e fechamento

- Links e botão Sair usam `:focus-visible` com tokens globais.
- Gatilho nativo `summary` operável por teclado.
- Escape fecha somente o painel aberto e restaura o foco ao gatilho.
- Clique externo (`mousedown`) e mudança de rota fecham o painel.
- Ordem de foco segue a ordem natural do DOM.

## 5. Responsividade

- Viewports: 390 × 844 px (mobile) e 1440 × 900 px (desktop).
- Mesmo componente nos dois contextos.
- Breakpoint global: mobile até 719 px; desktop a partir de 720 px.
- Painel com mínimo preferencial de 14rem e máximo de 18rem, ambos limitados ao espaço disponível.
- Testar viewports estreitos, zoom e ausência de overflow/corte.

## 6. Movimento

Preservar os parâmetros e durações atualmente implementados no CSS: `.15s`, `.18s`, `.2s`, `.25s` e `.4s`, conforme cada transição/animação. Não substituir nesta issue pelo token `--duracao-interacao`. As animações permanecem condicionadas a `prefers-reduced-motion: no-preference`.

## 7. Evidências pendentes

Capturas em navegadores reais, teclado, leitor de tela, zoom de 200%, reflow, movimento reduzido e contraste renderizado ainda precisam ser registrados. A prancha e a documentação não equivalem à certificação de acessibilidade.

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
