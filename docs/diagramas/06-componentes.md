# Diagrama de componentes — arquitetura integrada TeamTalk

## Objetivo

Mostrar a arquitetura real do MVP integrado e as fronteiras entre workspace Next.js, regras de servidor e apresentação React. As integrações de chat, Realtime, PDF, administração e e-mail fazem parte do código integrado; implantação e homologação em serviços remotos são verificações separadas.

## Diagrama

```mermaid
flowchart TB
  subgraph WEB["base(tempval)/ — workspace Next.js"]
    ROUTES["App Router: páginas e rotas finas"]
    MW["Middleware: filtro de dispositivo e entrada"]
    API["APIs / Server Actions"]
  end
  subgraph CTRL["controle-base-main/ — controle e domínio"]
    AUTH["auth/: sessão, primeiro acesso e autorização"]
    CHAT["chat/: Inbox, conversas, texto, Realtime e leituras"]
    INBOX["inbox/: preferências privadas"]
    PDF["anexos/: validação, upload e download"]
    ADMIN["admin/: contas, grupos e auditoria"]
    EMAIL["email/: credencial inicial"]
    SB["clientes Supabase SSR / servidor"]
  end
  subgraph UI["design-em-react/ — apresentação"]
    SCREENS["Telas React por props"]
    COMPONENTS["Componentes, tokens e estilos"]
  end
  subgraph CLOUD["Serviços"]
    SA["Supabase Auth"]
    PG[("PostgreSQL + RLS + RPC + migrations")]
    RT["Supabase Realtime"]
    ST[("Storage privado: chat-pdfs")]
    MAIL["Provedor de e-mail (Resend quando configurado)"]
  end
  ROUTES --> API
  MW --> AUTH
  API --> AUTH
  API --> CHAT
  API --> INBOX
  API --> PDF
  API --> ADMIN
  ROUTES --> SCREENS
  CHAT --> SCREENS
  ADMIN --> SCREENS
  SCREENS --> COMPONENTS
  AUTH --> SB
  CHAT --> SB
  INBOX --> SB
  PDF --> SB
  ADMIN --> SB
  EMAIL --> MAIL
  SB --> SA
  SB --> PG
  CHAT <--> RT
  PDF --> ST
```

## Responsabilidades e fronteiras

- `base(tempval)/`: workspace npm, Next.js App Router, rotas finas, middleware, configuração e migrations.
- `controle-base-main/`: regras e contratos no servidor; valida sessão/participação e integra Auth, PostgreSQL, Realtime e Storage.
- `design-em-react/`: telas e componentes sem acesso direto ao Supabase, rede ou segredos; recebe dados e ações por props.
- Supabase Auth valida identidade e sessão; PostgreSQL/RLS restringe dados; Realtime propaga mudanças autorizadas.
- Storage usa bucket privado `chat-pdfs`; upload e download são mediados por rotas autenticadas.
- Administração usa guard `exigirAdminTI()`; cliente privilegiado é server-only e criado somente após autorização.
- E-mail inicial usa integração de provedor configurável; o envio funcional depende de credenciais e domínio/remetente configurados.

## Status

Os fluxos acima estão integrados no código e cobertos por testes automatizados. Isso não comprova deployment remoto, configuração operacional do provedor de e-mail, teste físico de Storage ou aceite de campo; ver issues #85–#88.

## Rastreabilidade

[README técnico](../../README.md), [integração do MVP](../integracao-mvp.md), [contratos de autenticação](../contratos-auth.md), [administração](../contratos-admin.md), [PDF](../contratos-pdf.md) e [e-mail](../contratos-email-inicial.md).
