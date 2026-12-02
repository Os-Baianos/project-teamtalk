# Diagrama de atividades — envio, recebimento e leitura

## Objetivo

Representar o fluxo integrado de uma mensagem no MVP, incluindo texto/PDF, autorização no servidor, persistência, atualização da conversa e recibo de leitura por destinatário.

## Diagrama

```mermaid
flowchart TD
  A((Início)) --> B["Funcionário autenticado abre Inbox"]
  B --> C["Seleciona conversa autorizada"]
  C --> D["Consulta histórico paginado"]
  D --> E["Compõe texto ou seleciona PDF"]
  E --> F{"Tipo da mensagem?"}
  F -->|Texto| G["POST de mensagem de texto"]
  F -->|PDF| H["POST multipart do PDF"]
  H --> I["Validar quantidade, bytes, MIME, estrutura e limite"]
  I --> J{"PDF válido?"}
  J -->|Não| K["Retornar erro seguro; não persistir"]
  K --> E
  J -->|Sim| L["Validar sessão e participação no servidor"]
  G --> L
  L --> M{"Sessão, autorização e payload válidos?"}
  M -->|Não| N["401/403/erro de validação"]
  N --> Z((Fim))
  M -->|Sim| O["Persistir mensagem e metadados"]
  O --> P{"Servidor confirmou?"}
  P -->|Não| Q["Exibir falha e permitir nova tentativa"]
  Q --> E
  P -->|Sim| R["Atualizar UI com resposta confirmada"]
  R --> S["Publicar/receber evento Realtime autorizado"]
  S --> T["Destinatário abre a conversa"]
  T --> U{"Mensagem visível, página em foco e >=300 ms?"}
  U -->|Não| T
  U -->|Sim| V["POST de recibo de leitura"]
  V --> W["Persistir message_id, user_id e read_at"]
  W --> X["Atualizar estado por destinatário e remetente"]
  X --> Z
```

## Etapas reais do fluxo

1. O funcionário entra e abre a Inbox, que lista somente conversas autorizadas e permite paginação.
2. A conversa carrega o histórico paginado; o workspace trata respostas atrasadas e troca de conta para não reaproveitar dados de outro contexto.
3. O envio de texto usa a API de mensagens; PDF usa endpoint próprio e valida o conteúdo real no servidor.
4. As operações verificam sessão, autorização e participação. A TI não recebe acesso automático a conversas privadas.
5. A mensagem é persistida; a interface só confirma o envio após a resposta do servidor.
6. Supabase Realtime invalida/atualiza snapshots, e a UI reconsulta dados autorizados. Ao recuperar foco ou conexão, a aplicação revalida os dados.
7. A leitura é registrada somente após exibição efetiva com foco pelo intervalo mínimo; cada destinatário possui seu recibo.

## Regras adicionais do MVP

- PDF fica em bucket privado `chat-pdfs`; download ocorre pela rota autenticada. O Storage direto não deve ser tratado como link público.
- Preferências de Inbox (Lista/Quadro, prioridade, situação e favorito) são individuais e persistidas com RLS; não alteram a conversa dos colegas.
- Em respostas 401/403, o workspace limpa conteúdo carregado e encaminha ao login/estado de acesso correspondente.
- A criação operacional de conversas e um diretório público de funcionários não fazem parte da UI integrada atual.

## Homologação

O fluxo está integrado na base de código, com CI e testes automatizados. A execução em celulares físicos, configuração remota do Supabase/Storage/e-mail e aceite de campo permanecem nos roteiros #85–#88.

## Rastreabilidade

[Integração do MVP](../integracao-mvp.md), [contratos de autenticação](../contratos-auth.md), [PDF](../contratos-pdf.md), [QA #87](../qa/87-chat-privacidade-leitura.md) e [QA #88](../qa/88-pdf-rastreabilidade.md).
