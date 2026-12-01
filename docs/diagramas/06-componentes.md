# Diagrama de componentes — TeamTalk

## Objetivo
Mostrar a divisão técnica por camadas e os serviços externos documentados. As setas representam dependências; a camada visual não acessa diretamente o banco.

## Diagrama

```mermaid
flowchart TB
  subgraph WEB["Aplicação web — base(tempval)/"]
    ROUTES["Next.js App Router<br/>rotas finas"]
    MW["Middleware<br/>adaptador de entrada"]
  end
  subgraph CTRL["Camada de controle — controle-base-main/"]
    AUTHZ["Auth e autorização<br/>sessão, dispositivo, RBAC"]
    ADMIN["Administração TI<br/>contas, grupos e auditoria"]
    CHAT["Chat<br/>conversas, mensagens e leituras"]
    PDF["Anexos<br/>validação e operações PDF"]
    SSR["Clientes Supabase SSR"]
  end
  subgraph UI["Apresentação — design-em-react/"]
    SCREENS["Telas e componentes React"]
    STYLE["Tokens e estilos"]
  end
  subgraph CLOUD["Serviços gerenciados"]
    SA["Supabase Auth"]
    PG[("Supabase PostgreSQL<br/>RLS e RPC")]
    ST[("Supabase Storage privado<br/>PDF — integração/aceite conforme contrato")]
    MAIL["Serviço de e-mail<br/>credenciais iniciais"]
  end
  ROUTES --> CTRL
  MW --> AUTHZ
  ROUTES --> SCREENS
  CTRL -->|"dados e ações via props"| SCREENS
  AUTHZ --> SSR
  ADMIN --> SSR
  CHAT --> SSR
  PDF --> SSR
  SSR --> SA
  SSR --> PG
  PDF -.-> ST
  ADMIN -.-> MAIL
  SCREENS --> STYLE
```

## Responsabilidades e limites
- **Next.js:** recebe requisições e mantém rotas finas.
- **Controle:** concentra regras de negócio, validação, autenticação e autorização no servidor.
- **Apresentação:** renderiza telas por propriedades; não consulta Supabase nem recebe segredos.
- **Supabase Auth/PostgreSQL:** identidade, sessão, persistência, funções e políticas RLS.
- **Storage PDF e e-mail:** integrações representadas conforme os contratos; linhas tracejadas indicam dependências cuja configuração/aceite operacional deve ser conferida antes de tratá-las como produção.

## Regras de segurança
Toda operação protegida deve validar identidade e autorização no servidor. O bloqueio de dispositivos desktop não substitui autenticação, RBAC ou RLS. O acesso a conversas deve respeitar participação e privacidade; Admin TI não recebe acesso implícito ao conteúdo privado.

## Rastreabilidade
Arquitetura [05](../05-arquitetura-e-execucao.md), contratos de [autenticação](../contratos-auth.md), [administração](../contratos-admin.md), [grupos e auditoria](../contratos-grupos-auditoria.md) e [PDF](../contratos-pdf.md).
