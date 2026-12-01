# Diagrama de implantação — TeamTalk

## Objetivo
Representar os nós e ambientes previstos/documentados para acesso móvel. O diagrama diferencia a arquitetura lógica dos serviços cuja publicação ou homologação ainda depende de evidência operacional.

## Diagrama

```mermaid
flowchart TB
  subgraph CLIENT["Dispositivo do usuário"]
    MOBILE["Smartphone<br/>Chrome Android / Safari iOS"]
    BROWSER["Navegador móvel"]
    MOBILE --> BROWSER
  end
  subgraph HOST["Ambiente de hospedagem Next.js"]
    EDGE["HTTPS / entrada web"]
    APP["Aplicação TeamTalk<br/>Next.js + TypeScript"]
    EDGE --> APP
  end
  subgraph SUPA["Projeto Supabase"]
    AUTH["Supabase Auth<br/>identidade e sessão"]
    DB[("PostgreSQL<br/>schema public + RLS")]
    STORAGE[("Storage privado<br/>objetos PDF")]
    AUTH --> DB
  end
  MAIL["Serviço de e-mail corporativo"]
  BROWSER -->|"HTTPS"| EDGE
  APP -->|"SSR / API segura"| AUTH
  APP -->|"consultas autorizadas"| DB
  APP -.->|"upload/download autenticado"| STORAGE
  APP -.->|"credenciais iniciais"| MAIL
```

## Nós e artefatos
| Nó | Artefatos / responsabilidade | Situação documental |
|---|---|---|
| Smartphone | Chrome Android ou Safari iOS; interface responsiva | Público-alvo e navegadores previstos |
| Hospedagem web | Next.js, rotas e camada de controle | Vercel consta no planejamento; implantação efetiva deve ser confirmada |
| Supabase Auth | Identidade e sessão | Integração documentada |
| PostgreSQL | Dados, funções e RLS | Migrations presentes no repositório |
| Storage privado | Arquivos PDF | Contrato técnico; validar configuração e aceite operacional |
| E-mail | Envio de credenciais iniciais | Integração/configuração operacional pendente de evidência |

## Restrições
- Produção deve usar HTTPS; segredos de servidor nunca devem ser enviados ao navegador.
- O acesso funcional é pelo navegador móvel, sem exigir instalação por loja de aplicativos.
- O bloqueio de desktop é uma regra de acesso, não uma fronteira de segurança suficiente.
- A estimativa de aproximadamente 900 pessoas representa dimensão de planejamento, não comprovação de capacidade por teste de carga.
- Linhas tracejadas representam integrações cuja disponibilidade operacional deve ser verificada; não afirmam que o serviço já está implantado.

## Rastreabilidade
[Arquitetura e execução](../05-arquitetura-e-execucao.md), RNF01–RNF08, RNF14 e SEG01–SEG06.
