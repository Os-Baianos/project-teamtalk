# TeamTalk — Tokens compartilhados (proposta)

Issue #132 — etapa 3. Destino previsto: `UI-UX/tokens/`.

- `teamtalk.tokens.json`: fonte estruturada do handoff; 54 variáveis globais e inventário separado de componentes observados.
- `teamtalk.css`: gerado apenas dos tokens globais, sem introduzir variáveis inexistentes na aplicação.
- `gerar_css.py`: execute `python gerar_css.py` para regenerar; `python gerar_css.py --check` para verificar sincronização. Requer Python 3, sem dependências externas.

A referência é o front-end no commit d2af5a3e65e455e5490ca46ff39a9e4c4b9c1a00. O inventário de componentes é documental, não uma nova API CSS. Valores em rem são preservados. Nenhum arquivo de fonte proprietário é incluído.

Alterações futuras exigem alinhamento entre os dois designers e conferência com a implementação. A migração de referências, a prancha e os testes de acessibilidade serão tratados nas próximas etapas. Nenhuma mudança no repositório foi feita nesta etapa.

## Etapa 5
Prancha aprovada pelo Gil: [DesignSystem.png](reference/DesignSystem.png), 7680 × 5120 px, ampliada. Etapas 1–4 aprovadas; revisão da Luana e validação técnica pendentes. O CSS/JSON prevalece sobre exemplos ilustrativos.
