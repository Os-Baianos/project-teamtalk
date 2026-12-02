# Diagrama de máquina de estados — conta, sessão e leitura de mensagem

## Objetivo

Representar estados que existem no modelo integrado do TeamTalk. O status da conta é persistido em `public.users`; a sessão é avaliada no servidor; a leitura é registrada por destinatário em `message_reads`. Os rótulos de envio exibidos na interface são estados de interação, não uma coluna de estado em `messages`.

## 1. Ciclo de vida da conta

```mermaid
stateDiagram-v2
  [*] --> pending: perfil criado no Auth
  pending --> active: TI autoriza
  pending --> disabled: TI desativa
  active --> blocked: TI bloqueia
  active --> disabled: TI desativa
  blocked --> active: TI reativa
  blocked --> disabled: TI desativa
  disabled --> active: TI reativa, se permitido
  disabled --> [*]
  note right of active
    Funcionário também precisa
    pertencer a grupo habilitado.
  end note
```

Valores efetivos do enum: `pending`, `active`, `blocked` e `disabled`. A autorização do funcionário exige conta ativa e participação em pelo menos um grupo habilitado. Admin TI ativo tem exceção para funções administrativas, mas não para ler conversas sem participação.

## 2. Primeiro acesso e sessão

```mermaid
stateDiagram-v2
  [*] --> Login
  Login --> SessaoValidada: credenciais aceitas
  Login --> Login: credenciais inválidas
  SessaoValidada --> TrocaObrigatoria: must_change_password = true
  TrocaObrigatoria --> TrocaObrigatoria: validação falha
  TrocaObrigatoria --> NovoLogin: senha alterada no Auth / trigger / logout
  SessaoValidada --> AcessoNormal: conta autorizada e senha definitiva
  NovoLogin --> AcessoNormal: novo login + autorização
  AcessoNormal --> SessaoExpirada: prazo absoluto excedido
  AcessoNormal --> AcessoRevogado: conta/grupo/permissão revogada
  SessaoExpirada --> Login
  AcessoRevogado --> Login
```

A validade padrão técnica é 12 horas desde o login por senha; renovação de token não reinicia esse prazo. A autorização é reavaliada no servidor e reforçada por RLS. Dispositivo bloqueado é recusado antes da consulta ao Supabase.

## 3. Ciclo de leitura da mensagem

```mermaid
stateDiagram-v2
  [*] --> Persistida: mensagem text/pdf confirmada pelo servidor
  Persistida --> Disponivel: conversa autorizada recebe atualização
  Disponivel --> NaoLida: ainda sem recibo para destinatário
  NaoLida --> Lida: mensagem exibida com foco por >= 300 ms
  Lida --> Lida: POST repetido / consultas seguintes
  note right of Lida
    message_reads mantém um recibo
    por message_id + user_id.
  end note
```

O estado lido é individual por destinatário. Em conversa com vários destinatários, o estado agregado só fica lido quando todos os destinatários aplicáveis possuem recibo. Receber evento, carregar histórico ou deixar a mensagem fora do viewport não registra leitura.

## 4. Envio e falhas na interface

- A interface apresenta estados de carregamento, envio pendente e falha.
- O estado de sucesso só aparece após confirmação do servidor.
- Em falha, o usuário pode tentar novamente conscientemente.
- Não há estado persistido independente chamado `delivered`/“entregue” no modelo de dados.

## Rastreabilidade

[Modelo de dados](../06-modelo-de-dados.md), [contratos de autenticação](../contratos-auth.md), [integração do MVP](../integracao-mvp.md) e roteiros de [QA #86](../qa/86-auth-sessao-admin.md) e [QA #87](../qa/87-chat-privacidade-leitura.md).
