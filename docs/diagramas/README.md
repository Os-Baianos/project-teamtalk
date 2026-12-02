# Diagramas UML do TeamTalk

Esta pasta contém dez diagramas do TeamTalk. Todos foram revisados para refletir a base integrada do MVP após o PR #110, em 20/11/2026. A documentação diferencia implementação presente no repositório de implantação remota e homologação em campo ainda pendentes.

## Diagramas

### Comportamento
1. [Caso de uso](01-caso-de-uso.md) — fluxos integrados de funcionário e Admin TI: login, Inbox, conversa, texto, PDF, leitura, contas, grupos e auditoria.
2. [Máquina de estados](02-maquina-de-estados.md) — estados de conta, primeiro acesso/sessão, envio e leitura por destinatário.
3. [Temporização](03-temporizacao.md) — sequência de envio, persistência, Realtime e recibo de leitura; inclui fonte PlantUML.
4. [Atividades](04-atividades.md) — fluxo atual de texto/PDF, autorização, persistência, atualização e leitura.

### Estrutura e arquitetura
5. [Classes](05-classes.md) — entidades de dados, grupos, conversas, mensagens, leituras, auditoria e preferências.
6. [Componentes](06-componentes.md) — três pastas reais e serviços integrados do MVP.
7. [Implantação](07-implantacao.md) — topologia lógica Next.js/Supabase e pontos de homologação.
8. [Pacotes](08-pacotes.md) — organização física em `base(tempval)/`, `controle-base-main/` e `design-em-react/`.
9. [Estrutura composta](09-estrutura-composta.md) — partes internas do workspace de Inbox e conversa.
10. [Perfil UML](10-perfil.md) — estereótipos para mobilidade, autorização, RLS, PDF e estado de evidência.

## Como visualizar

- Os arquivos Markdown usam Mermaid e são renderizados diretamente pelo GitHub.
- O diagrama de temporização tem uma versão PlantUML editável em [03-temporizacao.puml](03-temporizacao.puml).
- Cada documento apresenta objetivo, diagrama, explicações, limites e rastreabilidade.

## Convenções de precisão

- **Implementado na base:** código, contratos e testes estão presentes no repositório.
- **Homologação pendente:** requer evidência em serviço remoto, dispositivos físicos ou ambiente publicado.
- **Planejado:** consta de documentação/backlog, mas não deve ser tratado como funcionalidade integrada.
- Os atores são Funcionário e Administrador TI; o provedor de e-mail é sistema externo.
- Mensagens e anexos são limitados a texto e PDF. Fotos como anexo, áudio, chamadas, push e modo offline não fazem parte do MVP.
- A Inbox lista conversas existentes autorizadas; não há diretório público nem criação operacional de conversas na UI integrada.
- Admin TI não possui acesso implícito a conversas privadas; precisa participar.
- A leitura é registrada por destinatário após exibição efetiva com foco por pelo menos 300 ms.
- O bloqueio de desktop é restrição de uso, não mecanismo suficiente de segurança.
- A estimativa de 900 usuários é meta de expansão, não capacidade demonstrada por teste de carga.
- Integração de código não significa implantação em produção nem aceite de QA em campo.

## Fontes de referência

[README técnico](../../README.md) · [Requisitos](../02-requisitos.md) · [Arquitetura e execução](../05-arquitetura-e-execucao.md) · [Modelo de dados](../06-modelo-de-dados.md) · [Integração do MVP](../integracao-mvp.md) · [Contratos de autenticação](../contratos-auth.md) · [Contratos de administração](../contratos-admin.md) · [Contrato PDF](../contratos-pdf.md)
