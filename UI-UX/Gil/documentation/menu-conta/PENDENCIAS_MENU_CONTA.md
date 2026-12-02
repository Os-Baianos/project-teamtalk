# TeamTalk — Pendências de Validação do Menu Conta

**Issue:** #134  
**Versão documental:** 1.8  
**Data:** 02/12/2026

Este documento distingue decisões aprovadas, implementação identificada e testes ainda necessários. A aprovação visual/documental não equivale à homologação técnica.

## 1. Decisões aprovadas nesta revisão

| ID | Item | Decisão |
|---|---|---|
| D01 | Sombra do painel | Preservar `0 8px 24px rgb(0 0 0 / 45%)`, mais intensa que o token genérico `--sombra-painel` |
| D02 | Animações | Preservar parâmetros atuais do CSS: `.15s`, `.18s`, `.2s`, `.25s` e `.4s` |
| D03 | Cor do estado aberto | Aplicar `#44b9ff`, conforme `componentes_observados.barra_topo.valores.menu_aberto` no JSON da issue #132 |
| D04 | Tokens globais | Manter os 54 tokens da issue #132 sem alterações |

## 2. Observações de implementação

- A sombra intensa permanece como valor literal intencional nesta implementação; não substituir pelo token `--sombra-painel`.
- As durações literais permanecem intencionais conforme a decisão aprovada; não substituir por `--duracao-interacao`.
- A cor `#44b9ff` é um valor documentado em `componentes_observados` no JSON, não um token global.
- O CSS do estado aberto deve refletir essa cor diretamente.
- Nenhuma dessas decisões altera o conjunto de 54 tokens globais.

## 3. Validações técnicas pendentes

| ID | Verificação | Evidência necessária |
|---|---|---|
| V01 | Contraste renderizado | Medições do painel, texto, e-mail, contador, hover, cor aberta e foco |
| V02 | Teclado | Tab, Shift+Tab, Enter, Espaço e Escape; registrar ordem e retorno do foco |
| V03 | Leitor de tela | Anúncio do gatilho, estado expandido, contador, links e botão Sair |
| V04 | Zoom/reflow | Zoom de 200%, sem perda de conteúdo ou rolagem horizontal indevida |
| V05 | Android | Chrome Android, viewport estreito, toque e safe areas |
| V06 | iOS | Safari iOS, toque, safe areas e foco |
| V07 | Movimento reduzido | Confirmar comportamento com `prefers-reduced-motion: reduce` |
| V08 | Fluxo Sair | Limpeza de cache, remoção de assinatura push, encerramento da sessão e redirect `/login` em ambiente de teste |
| V09 | Viewports estreitos | Verificar corte e overflow do painel |

## 4. Dependências e governança

- Fonte dos 54 tokens: diretório canônico `UI-UX/tokens/` na main, arquivos `UI-UX/tokens/teamtalk.tokens.json` e `UI-UX/tokens/teamtalk.css`.
- PR #248 integrado à main em 02/12/2026.
- PR #249 integrado à main em 02/12/2026; dependência de revisão resolvida.
- Implementação auditada na branch `fix/134-menu-conta`.
- Acordo de Gil e Luana para os três ajustes visuais foi confirmado pelo usuário.
- Nenhuma alteração de tokens globais foi realizada.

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
