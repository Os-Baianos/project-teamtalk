# Diagrama de caso de uso — TeamTalk

## Objetivo

Atualizado para o MVP integrado na `main` após o PR #110 (20/11/2026). O diagrama cobre os fluxos entregues na aplicação: autenticação e primeiro acesso, Inbox, conversas, mensagens de texto, PDF, leitura, preferências privadas e administração de contas, grupos e auditoria.

## Diagrama

```mermaid
flowchart LR
  F["Funcionário"]
  TI["Administrador TI"]
  EMAIL["Provedor de e-mail"]

  subgraph TT["TeamTalk — aplicação web móvel"]
    AUTH(["Entrar / encerrar sessão"])
    PASS(["Trocar senha no primeiro acesso"])
    INBOX(["Consultar Inbox e conversas autorizadas"])
    PREF(["Alterar visualização, prioridade, situação e favorito"])
    HISTORY(["Consultar histórico paginado"])
    TEXT(["Enviar mensagem de texto"])
    PDF(["Enviar / baixar PDF"])
    READ(["Registrar e consultar leituras"])
    ACC(["Consultar e administrar contas"])
    GROUP(["Gerenciar grupos de liberação"])
    AUDIT(["Consultar auditoria"])
    EMAILFLOW(["Enviar credencial inicial"])
  end

  F --- AUTH
  F --- PASS
  F --- INBOX
  F --- PREF
  F --- HISTORY
  F --- TEXT
  F --- PDF
  F --- READ
  TI --- AUTH
  TI --- ACC
  TI --- GROUP
  TI --- AUDIT
  TI --- EMAILFLOW
  EMAIL --- EMAILFLOW
  AUTH -.-> PASS
  ACC -.-> EMAILFLOW
  INBOX -.-> HISTORY
  HISTORY -.-> TEXT
  HISTORY -.-> PDF
  HISTORY -.-> READ
```

## Atores e casos de uso

| Ator | Casos de uso |
|---|---|
| Funcionário | Entrar, trocar senha inicial, consultar Inbox e conversas autorizadas, pesquisar resumos já carregados, organizar preferências privadas, consultar histórico, enviar texto/PDF e consultar leituras. |
| Administrador TI | Autenticar-se; cadastrar, listar, consultar, bloquear, reativar, desativar e redefinir senha de contas; criar/habilitar/desabilitar grupos, administrar participantes e consultar auditoria. |
| Provedor de e-mail | Serviço externo usado para encaminhar a credencial individual de primeiro acesso após cadastro ou redefinição. |

## Regras refletidas no diagrama

- Não existe cadastro público; a criação de contas é exclusiva da TI.
- O primeiro acesso exige troca de senha e novo login.
- A Inbox lista conversas em que o usuário participa e para as quais está autorizado. Preferências de visualização, prioridade, situação e favorito são privadas por usuário.
- A UI integrada permite consultar conversas existentes, mas não oferece diretório público nem fluxo de criação operacional de conversas.
- Mensagens aceitas são texto ou PDF. O PDF é enviado por endpoint autenticado e baixado por rota autenticada.
- A leitura é registrada por destinatário quando a mensagem recebida fica efetivamente visível, com foco, pelo intervalo definido na implementação.
- A TI não recebe acesso implícito ao conteúdo de conversas: também precisa ser participante.
- A restrição de dispositivo móvel aplica-se inclusive à TI. A identificação do dispositivo não substitui autenticação, RBAC ou RLS.

## Situação e limites

Os fluxos estão integrados na base de código, mas a homologação em aparelhos físicos, serviços remotos e ambiente publicado permanece nos roteiros #85–#88. O diagrama representa capacidades da aplicação integrada, não comprova aceite em produção.

## Rastreabilidade

[README e estado do MVP](../../README.md), [integração do MVP](../integracao-mvp.md), [contratos de autenticação](../contratos-auth.md), [administração](../contratos-admin.md), [grupos e auditoria](../contratos-grupos-auditoria.md), [e-mail inicial](../contratos-email-inicial.md) e [PDF](../contratos-pdf.md).
