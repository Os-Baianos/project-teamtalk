# Diagrama de pacotes — organização do código TeamTalk

## Objetivo

Representar a organização física de três workspaces/pastas adotada no MVP integrado e os módulos funcionais existentes. O diagrama evita sugerir uma camada de domínio independente que não corresponde à estrutura real do repositório.

## Diagrama

```mermaid
flowchart TB
  subgraph APP["«package» base(tempval)/"]
    A1["Next.js App Router"]
    A2["Middleware"]
    A3["APIs e Server Actions"]
    A4["Migrations e configuração"]
  end
  subgraph CTRL["«package» controle-base-main/"]
    C1["auth/ e dispositivo/"]
    C2["chat/ e inbox/"]
    C3["anexos/"]
    C4["admin/ e liberacao/"]
    C5["email/"]
    C6["supabase/ e configuracao/"]
  end
  subgraph DESIGN["«package» design-em-react/"]
    D1["telas/"]
    D2["componentes/"]
    D3["icones/"]
    D4["estilos/ e tokens"]
  end
  A1 --> C1
  A1 --> C2
  A1 --> C3
  A1 --> C4
  A2 --> C1
  A3 --> C2
  A3 --> C3
  A3 --> C4
  C1 --> C6
  C2 --> C6
  C3 --> C6
  C4 --> C6
  C5 --> C6
  A1 --> D1
  C2 -->|"dados e callbacks por props"| D1
  C4 -->|"dados e callbacks por props"| D1
  D1 --> D2
  D2 --> D3
  D2 --> D4
```

## Regras de dependência

1. `base(tempval)/` contém o workspace Next.js: páginas/rotas finas, middleware, APIs, Server Actions, configuração e migrations.
2. `controle-base-main/` concentra regras, contratos, validação, integração com Supabase e testes.
3. `design-em-react/` contém UI React pura. Não consulta Supabase, não lê variáveis de ambiente e não recebe segredos.
4. As telas recebem dados e callbacks explícitos por props.
5. Operações protegidas validam sessão/participação ou chamam `exigirAdminTI()` no servidor; RLS reforça o isolamento no banco.
6. O cliente `service_role` só existe no servidor após guard administrativo.

## Observação

O diagrama mostra os limites reais do repositório, não um desenho genérico de camadas. Serviços gerenciados (Auth, PostgreSQL, Realtime, Storage e e-mail) são dependências externas da infraestrutura, não pacotes locais.

## Rastreabilidade

[README técnico](../../README.md), [arquitetura](../05-arquitetura-e-execucao.md), [integração do MVP](../integracao-mvp.md) e contratos por módulo.
