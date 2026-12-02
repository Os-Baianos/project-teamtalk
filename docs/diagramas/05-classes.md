# Diagrama de classes — modelo integrado TeamTalk

## Objetivo

Representar as entidades persistidas pelo modelo PostgreSQL integrado, com identidade no Supabase Auth, perfis e grupos de liberação, conversas, mensagens, leituras e auditoria. Preferências da Inbox são privadas por usuário e persistidas pela entrega #98.

## Diagrama

```mermaid
classDiagram
direction LR
class AuthUser {
  +UUID id
}
class User {
  +UUID id
  +String email
  +String displayName
  +UserRole role
  +UserStatus status
  +Boolean mustChangePassword
}
class ReleaseGroup {
  +UUID id
  +String name
  +String description
  +Boolean isEnabled
}
class ReleaseGroupMember {
  +UUID releaseGroupId
  +UUID userId
  +DateTime addedAt
  +UUID addedBy
}
class Conversation {
  +UUID id
  +ConversationType type
  +String title
  +UUID createdBy
  +DateTime createdAt
  +DateTime updatedAt
}
class ConversationParticipant {
  +UUID conversationId
  +UUID userId
  +DateTime joinedAt
  +UUID addedBy
}
class Message {
  +UUID id
  +UUID conversationId
  +UUID senderId
  +MessageType messageType
  +String body
  +String attachmentPath
  +String attachmentName
  +DateTime createdAt
  +DateTime editedAt
}
class MessageRead {
  +UUID messageId
  +UUID userId
  +DateTime readAt
}
class AuditLog {
  +Long id
  +UUID actorId
  +String action
  +UUID targetUserId
  +JSON details
  +DateTime createdAt
}
class InboxPreference {
  +UUID userId
  +JSON preferences
  +DateTime updatedAt
}
AuthUser "1" --> "1" User : identidade
User "1" --> "0..*" ReleaseGroupMember : membro
ReleaseGroup "1" --> "0..*" ReleaseGroupMember : possui
User "1" --> "0..*" ConversationParticipant : participa
Conversation "1" --> "1..*" ConversationParticipant : participantes
User "1" --> "0..*" Message : envia
Conversation "1" --> "0..*" Message : contém
Message "1" --> "0..*" MessageRead : recibos
User "1" --> "0..*" MessageRead : registra
User "0..1" --> "0..*" AuditLog : ator
User "0..1" --> "0..*" AuditLog : alvo
User "1" --> "0..*" InboxPreference : preferências
```

## Regras do modelo

- Papéis: `employee` e `it_admin`; estados de conta: `pending`, `active`, `blocked` e `disabled`.
- Conversas: `direct` ou `group`. A participação é explícita; ser Admin TI não concede acesso implícito ao conteúdo.
- Mensagens: `text` ou `pdf`. Texto exige corpo; PDF exige caminho e nome do anexo.
- `ReleaseGroupMember`, `ConversationParticipant` e `MessageRead` usam chaves compostas.
- Preferências da Inbox pertencem ao usuário e não alteram a visualização dos demais. Os campos internos devem seguir a migration/contrato da entrega #98.
- RLS protege leitura; gravações privilegiadas passam por serviços/rotas protegidos. O diagrama não concede permissões.

## Nota de precisão

A tabela `InboxPreference` representa a persistência da entrega #98 em nível conceitual; para os nomes e restrições físicos, prevalecem a migration correspondente e o contrato de integração. O esquema central e as oito tabelas originais estão descritos em [modelo de dados](../06-modelo-de-dados.md).

## Rastreabilidade

[Modelo de dados](../06-modelo-de-dados.md), [integração do MVP](../integracao-mvp.md), entregas #78–#80 e #98.
