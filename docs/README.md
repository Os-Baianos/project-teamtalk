# Documentação de software · TeamTalk

Esta pasta reúne a especificação do TeamTalk, aplicativo web de comunicação interna corporativa. O catálogo segue a divisão do modelo acadêmico indicado, com conteúdo próprio do projeto.

**MVP integrado (20/11/2026):** [fluxos reais, PRs preservados, migrations e validação](integracao-mvp.md).

Estado de referência pós-PR #110: [README técnico e execução](../README.md), [matriz de 46 requisitos](08-testes-e-rastreabilidade.md) e [backlog pós-MVP da #96](backlog-melhorias-futuras.md).

## Homologação em campo

- [#85 — Mobile e bloqueio desktop](qa/85-mobile-bloqueio-desktop.md)
- [#86 — Autenticação, sessão e administração](qa/86-auth-sessao-admin.md)
- [#87 — Chat, privacidade e leitura](qa/87-chat-privacidade-leitura.md)
- [#88 — PDF e rastreabilidade](qa/88-pdf-rastreabilidade.md)

As quatro issues continuam abertas. Os roteiros distinguem CI (936 testes + 12 mobile), smoke HTTP local da integração (49 checks) e evidências físicas ainda pendentes.

## Comece por aqui

| Ordem | Arquivo | Para que serve |
|---|---|---|
| 1 | [01 — Visão, objetivos e escopo](01-visao-objetivos-escopo.md) | Problema, público, MVP, exclusões, prazo e equipe. |
| 2 | [02 — Requisitos](02-requisitos.md) | RF01–RF15, RNF01–RNF14 e SEG01–SEG07, com critérios verificáveis. |
| 3 | [03 — Regras de negócio](03-regras-de-negocio.md) | RN01–RN10 e camadas de garantia. |
| 4 | [04 — Casos de uso](04-casos-de-uso.md) | Atores, cenários, alternativas e diagrama Mermaid. |
| 5 | [05 — Arquitetura e execução](05-arquitetura-e-execucao.md) | Stack, componentes, fronteiras de responsabilidade e execução local. |
| 6 | [06 — Modelo de dados](06-modelo-de-dados.md) | Esquema PostgreSQL, relações, RLS e diagrama ER. |
| 7 | [07 — Fluxos e estados](07-fluxos-e-estados.md) | Fluxos de acesso, primeiro uso, sessão, mensagens e sequências. |
| 8 | [08 — Testes e rastreabilidade](08-testes-e-rastreabilidade.md) | Requisitos, Issues reais, testes existentes e lacunas. |

- [Contrato de anexos PDF](contratos-pdf.md): upload e download autenticados.

## Diagramas UML

A pasta [diagramas](diagramas/README.md) reúne dez diagramas revisados para a versão integrada do MVP: caso de uso, estados, temporização, atividades, classes, componentes, implantação, pacotes, estrutura composta e perfil UML. A revisão atualiza os arquivos existentes para refletir Inbox, preferências privadas, mensagens, Realtime, leituras por destinatário, PDF privado, administração, grupos e auditoria.

Os diagramas distinguem código integrado de configuração remota e aceite em campo. A topologia de implantação é lógica/de referência; não comprova que serviços externos estejam homologados em produção.

## Como interpretar esta documentação

- **Implementado na base:** comportamento sustentado por código, migrations, contratos e testes presentes.
- **Homologação pendente:** exige evidência em serviço remoto, aparelhos físicos ou ambiente publicado.
- **Planejado:** consta do backlog, sem implementação comprovada.
- **A definir com o cliente:** decisão que não consta nas fontes, nunca uma meta presumida.
- Identificadores RF, RNF, RN e SEG conservam a numeração original.
- Diagramas Mermaid representam o modelo documentado; não certificam por si só implantação ou aceite.

### Convenções

- **Funcionário** equivale ao papel de banco `employee`.
- **Admin TI** equivale ao papel de banco `it_admin`.
- **Fase 1** é a liberação para a Diretoria / nível estratégico. A expansão até cerca de 900 pessoas é gradual e depende de ensaios de capacidade.
- O documento 08 vincula as Issues #70–#88 e entregas complementares #92, #96 e #98 aos PRs e casos de QA reais.

## Uso responsável

Os documentos `00-visao-geral-e-escopo.md` a `07-fora-do-escopo.md` continuam na pasta como extrações anteriores dos requisitos. A sequência 01 a 08 é o guia integrado de especificação e execução; ela não elimina as extrações antigas.

Fontes primárias preservadas: [Documento de Requisitos](Documento-de-Requisitos.md), [contratos](README.md#contratos-de-implementação), [divisão de tarefas](../DIVISAO_TAREFAS.md), [README da raiz](../README.md), migrations e pastas `controle-base-main/`, `base(tempval)/` e `design-em-react/`. Em caso de divergência de regra de negócio, validar com o cliente antes de alterar a implementação.

## Versão e fontes

- Projeto: TeamTalk / Aplicativo Web de Comunicação Interna.
- Estado de referência: `main` pós-PR #110, merge `9bcf20571a2b29605caab2b6e92f3f4d69f82990`, em **20/11/2026**.
- CI registrado: 936 testes em 47 arquivos e 12 testes mobile; smoke HTTP local: 49 verificações.
- Os roteiros de QA #85–#88 permanecem abertos para evidências de campo.

## Contratos de implementação

- [Autenticação](contratos-auth.md)
- [Contas TI](contratos-admin.md)
- [Grupos e auditoria](contratos-grupos-auditoria.md)
- [E-mail inicial](contratos-email-inicial.md)
- [Anexos PDF](contratos-pdf.md)
- [Homologação Vercel + Supabase](homologacao-vercel-supabase.md)
