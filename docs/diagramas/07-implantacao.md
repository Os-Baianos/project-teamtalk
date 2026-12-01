# Diagrama de implantação — ambientes TeamTalk

## Objetivo

Atualizar a topologia para a arquitetura integrada do MVP sem confundir integração de código com implantação já homologada. O acesso de usuário é por navegador móvel; Next.js e Supabase são os serviços de aplicação e dados.

## Diagrama lógico de implantação

```mermaid
flowchart TB
  subgraph CLIENT["Dispositivo do usuário"]
    PHONE["Smartphone Android / iPhone"]
    BROWSER["Chrome Android / Safari iOS"]
    PHONE --> BROWSER
  end
  subgraph HOST["Nó de aplicação — Next.js"]
    ENTRY["HTTPS / App Router / Middleware"]
    SERVER["Rotas API e Server Actions"]
    CONTROL["controle-base-main: regras server-side"]
    UI["design-em-react: interface mobile"]
    ENTRY --> SERVER
    SERVER --> CONTROL
    ENTRY --> UI
  end
  subgraph SUPA["Projeto Supabase"]
    AUTH["Supabase Auth / sessão"]
    DB[("PostgreSQL: public + RLS + RPC")]
    RT["Realtime: messages / message_reads"]
    STORAGE[("Storage privado: chat-pdfs")]
    AUTH --> DB
  end
  EMAIL["Provedor de e-mail configurado"]
  BROWSER -->|"HTTPS"| ENTRY
  CONTROL --> AUTH
  CONTROL --> DB
  DB --> RT
  CONTROL -->|"upload/download autenticado"| STORAGE
  CONTROL -.->|"envio de credencial inicial"| EMAIL
```

## Nós, artefatos e evidências

| Nó | Artefatos / responsabilidade | Situação |
|---|---|---|
| Smartphone | Chrome Android / Safari iOS; UI responsiva; bloqueio de desktop e iPad | Regra e testes automatizados integrados; homologação física pendente (#85) |
| Aplicação Next.js | Rotas, middleware, APIs e Server Actions | Código integrado; hospedagem de produção precisa ser confirmada (#92/#85) |
| Controle | Auth, chat, Inbox, PDF, administração, grupos, auditoria e e-mail | Código integrado e coberto por CI |
| Supabase Auth | Login, sessão, usuários e troca de senha | Integração implementada; validar projeto remoto e fluxo GoTrue real (#86) |
| PostgreSQL | Migrations, tabelas, RPC, RLS e preferências | Migrations versionadas; homologar no projeto de destino |
| Realtime | Publicação de mensagens e recibos de leitura | Integração de código presente; validar conexões e autorização remotas (#87) |
| Storage | Bucket privado `chat-pdfs`, upload e download autenticados | Rotas e contrato implementados; validar bucket/policies reais (#88) |
| E-mail | Credenciais iniciais individuais | Integração com provedor configurável; requer segredo, remetente/domínio e envio real (#86) |

## Requisitos operacionais

- Produção deve usar HTTPS; segredos privilegiados permanecem no servidor.
- Acesso via navegador móvel, sem instalação por loja de aplicativos.
- O filtro de dispositivo é uma restrição de uso, não substitui autenticação, RBAC ou RLS.
- Cerca de 900 usuários é projeção de expansão, não capacidade validada por teste de carga.
- O diagrama é uma topologia lógica/de referência. Não afirma que Vercel, Supabase remoto, Storage ou e-mail já estejam homologados em produção.

## Rastreabilidade

[README](../../README.md), [homologação Vercel/Supabase](../homologacao-vercel-supabase.md), [integração](../integracao-mvp.md) e QA #85–#88.
