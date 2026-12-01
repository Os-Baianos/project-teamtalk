# Diagrama de classes — TeamTalk

## Objetivo
Representar o modelo de domínio documentado nas migrations e no dicionário de dados. A identidade fica no Supabase Auth; os perfis, grupos, conversas, mensagens, leituras e auditoria ficam no schema `public`.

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
AuthUser "1" --> "1" User : identidade
User "1" --> "0..*" ReleaseGroupMember : participa
ReleaseGroup "1" --> "0..*" ReleaseGroupMember : contém
User "1" --> "0..*" ConversationParticipant : participa
Conversation "1" --> "1..*" ConversationParticipant : participantes
User "1" --> "0..*" Message : envia
Conversation "1" --> "0..*" Message : contém
Message "1" --> "0..*" MessageRead : leituras
User "1" --> "0..*" MessageRead : registra
User "0..1" --> "0..*" AuditLog : ator
User "0..1" --> "0..*" AuditLog : usuário alvo
```

## Restrições do domínio
- `User.role`: `employee` ou `it_admin`; `User.status`: `pending`, `active`, `blocked` ou `disabled`.
- Conversas podem ser diretas ou em grupo. A participação é representada por `ConversationParticipant`.
- Mensagens têm tipo `text` ou `pdf`. Texto exige corpo; PDF exige caminho e nome do anexo. Não modelar foto, áudio ou outros formatos.
- `ReleaseGroupMember`, `ConversationParticipant` e `MessageRead` possuem chaves compostas conforme o modelo físico.
- As associações indicam o modelo de dados, não concedem permissões. A leitura é limitada por RLS e participação autorizada.
- O diagrama não implica que todas as operações de gravação estejam liberadas para clientes; consultar migrations e contratos de implementação.

## Fonte e rastreabilidade
Baseado em [modelo e dicionário de dados](../06-modelo-de-dados.md), migrations do Supabase e requisitos RF04–RF15, RN01–RN10 e SEG04–SEG07.
