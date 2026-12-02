# Diagrama de estrutura composta — workspace de conversa TeamTalk

## Objetivo

Detalhar as partes que colaboram no workspace integrado: Inbox, preferências privadas, histórico, envio de texto/PDF, atualização Realtime e recibos de leitura.

## Diagrama

```mermaid
flowchart LR
  USER["Funcionário autenticado"]
  subgraph WORKSPACE["«component» Workspace / conversa"]
    INBOX["Inbox: lista/quadro e filtros"]
    PREF["Preferências privadas: favorito, prioridade e situação"]
    HISTORY["Histórico paginado"]
    COMPOSER["Compositor de texto / seletor PDF"]
    STATE["Estados: carregando, pendente, falha e confirmado"]
    READ["Observador de visibilidade/foco (>=300 ms)"]
  end
  subgraph SERVER["Controle server-side"]
    AUTH["Sessão + autorização + participação"]
    MSGAPI["API de conversas e mensagens"]
    PDFAPI["API PDF: validar/upload/download"]
    READAPI["API de recibos de leitura"]
    PREFAPI["API de preferências Inbox"]
  end
  subgraph DATA["Supabase"]
    DB[("PostgreSQL / RLS")]
    RT["Realtime"]
    STORE[("Storage privado chat-pdfs")]
  end
  USER --> INBOX
  INBOX <--> PREF
  INBOX --> HISTORY
  HISTORY --> COMPOSER
  COMPOSER --> STATE
  STATE --> AUTH
  AUTH --> MSGAPI
  AUTH --> PDFAPI
  AUTH --> READAPI
  PREF --> PREFAPI
  MSGAPI --> DB
  PDFAPI --> DB
  PDFAPI --> STORE
  READ --> READAPI
  READAPI --> DB
  DB --> RT
  RT --> HISTORY
  MSGAPI --> STATE
```

## Partes e contratos

- **Inbox:** lista conversas autorizadas, com paginação e opções Lista/Quadro.
- **Preferências:** favoritos, prioridade e situação são persistidos por usuário; não alteram a visão de outros participantes.
- **Histórico:** consulta mensagens por conversa, com paginação; troca rápida de conversa descarta respostas atrasadas.
- **Compositor:** envia texto pela API de mensagens ou PDF pela rota específica.
- **Estado de envio:** feedback pendente/falha; sucesso somente após confirmação do servidor.
- **Autorização:** valida sessão e participação em cada operação; TI não recebe acesso implícito.
- **PDF:** conteúdo real, MIME e tamanho são validados; objeto fica em bucket privado e o download é autenticado.
- **Leitura:** somente a mensagem recebida visível, com foco por pelo menos 300 ms, gera recibo individual.
- **Realtime:** evento provoca atualização/revalidação de dados; a consulta autorizada continua sendo a fonte do histórico.

## Limites conhecidos

A UI integrada não oferece criação operacional de conversas nem diretório público de funcionários. A homologação de aparelhos físicos, Storage remoto, Realtime em ambiente de destino e capacidade de 900 usuários continua pendente nos roteiros #85–#88.

## Rastreabilidade

[Integração do MVP](../integracao-mvp.md), [contrato PDF](../contratos-pdf.md), [modelo de dados](../06-modelo-de-dados.md), QA #87 e #88.
