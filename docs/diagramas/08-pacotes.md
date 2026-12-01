# Diagrama de pacotes — TeamTalk

## Objetivo
Organizar os módulos lógicos do sistema e explicitar o sentido permitido das dependências entre apresentação, aplicação, domínio e infraestrutura.

## Diagrama

```mermaid
flowchart TB
  subgraph PRESENT["«package» Apresentação"]
    P1["Telas React"]
    P2["Componentes e estilos"]
  end
  subgraph APP["«package» Aplicação / rotas"]
    A1["Next.js App Router"]
    A2["Middleware adaptador"]
  end
  subgraph DOMAIN["«package» Controle e domínio"]
    D1["Autenticação e autorização"]
    D2["Administração TI"]
    D3["Conversas e mensagens"]
    D4["Anexos PDF"]
    D5["Grupos e auditoria"]
  end
  subgraph INFRA["«package» Infraestrutura"]
    I1["Cliente Supabase SSR"]
    I2["Supabase Auth"]
    I3["PostgreSQL / RLS / RPC"]
    I4["Storage privado"]
    I5["E-mail corporativo"]
  end
  A1 --> DOMAIN
  A2 --> D1
  A1 --> PRESENT
  DOMAIN --> INFRA
  PRESENT -.->|"sem acesso direto"| INFRA
```

## Regras de dependência
1. A apresentação depende da aplicação por propriedades e callbacks; não importa clientes de banco.
2. As rotas delegam decisões e operações à camada de controle.
3. O domínio utiliza adaptadores de infraestrutura para autenticação, dados e arquivos.
4. A autorização deve ocorrer no servidor e ser reforçada por RLS.
5. Os pacotes de PDF e e-mail representam integrações específicas; não ampliar os tipos de arquivo ou canais sem alteração formal de requisitos.

## Mapeamento físico
- Apresentação: `design-em-react/`
- Aplicação: `base(tempval)/`
- Controle/domínio: `controle-base-main/`
- Infraestrutura: clientes Supabase e serviços externos descritos em [05 — Arquitetura](../05-arquitetura-e-execucao.md).

## Rastreabilidade
RNF13, SEG04–SEG07 e [contratos de implementação](../README.md#contratos-de-implementação).
