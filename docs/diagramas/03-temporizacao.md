# Diagrama de temporização — mensagem, Realtime e leitura

## Objetivo

Atualizado para o fluxo integrado de mensagens do MVP: consulta/envio pela API, persistência, atualização Realtime, exibição no destinatário e registro individual de leitura.

## Sequência temporal lógica

```mermaid
sequenceDiagram
  autonumber
  actor R as Remetente
  participant UI as Workspace mobile
  participant API as Next.js / API
  participant DB as PostgreSQL + RLS
  participant RT as Supabase Realtime
  actor D as Destinatário

  R->>UI: compõe texto ou seleciona PDF
  UI->>API: POST mensagem / upload PDF
  API->>API: valida sessão, participação e payload
  API->>DB: persiste mensagem e metadados
  DB-->>API: confirmação
  API-->>UI: resposta de sucesso
  DB-->>RT: mudança publicada
  RT-->>UI: evento da conversa assinada
  UI->>API: revalida snapshot/histórico
  API->>DB: consulta mensagens autorizadas
  DB-->>API: histórico autorizado
  API-->>UI: atualiza conversa
  D->>UI: mensagem recebida fica visível e com foco
  UI->>API: POST recibo de leitura
  API->>DB: registra message_id + user_id + read_at
  DB-->>API: recibo confirmado
  API-->>UI: leitura atualizada
  RT-->>UI: evento de leitura
  UI-->>R: atualiza estado por destinatário
```

## Interpretação

- O envio de texto usa `POST /api/conversas/[conversaId]/mensagens`; PDF usa `POST /api/conversas/[conversaId]/anexos/pdf`.
- A confirmação da API é o marco de sucesso do remetente. O evento Realtime atualiza a interface; a consulta autorizada mantém o histórico como fonte de dados.
- O cliente só registra leitura quando a mensagem recebida está visível, a página tem foco e o limiar de 300 ms é cumprido.
- Leituras são por destinatário. O estado agregado depende dos recibos de todos os destinatários.
- O download de PDF é uma requisição autenticada independente; receber a mensagem não equivale a abrir o arquivo.

## Tempo e limites

A sequência descreve ordem e dependências, não valores de latência. Não há SLA numérico aprovado nem evidência de carga para aproximadamente 900 usuários. Tempos de envio, atualização e leitura devem ser medidos nos ensaios de campo da Issue #87.

## Fonte editável

O arquivo [03-temporizacao.puml](03-temporizacao.puml) mantém uma representação PlantUML editável. A visualização principal desta página é Mermaid e acompanha o fluxo atual.

## Rastreabilidade

[Integração do MVP](../integracao-mvp.md), [contrato PDF](../contratos-pdf.md), [modelo de dados](../06-modelo-de-dados.md) e [QA #87](../qa/87-chat-privacidade-leitura.md).
