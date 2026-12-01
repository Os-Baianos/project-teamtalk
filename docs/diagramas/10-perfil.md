# Diagrama de perfil UML — TeamTalk

## Objetivo
Definir estereótipos e propriedades de modelagem úteis para interpretar os elementos do TeamTalk. O perfil é uma extensão conceitual UML para documentação; não cria tabelas, permissões ou recursos em tempo de execução.

## Perfil

```mermaid
classDiagram
direction TB
class Element~UML~
class Actor {
  <<metaclass>>
}
class Component {
  <<metaclass>>
}
class Node {
  <<metaclass>>
}
class Entity {
  <<metaclass>>
}
class SecureOperation {
  <<stereotype>>
  +requiresAuthenticatedUser: Boolean
  +requiresServerAuthorization: Boolean
}
class MobileClient {
  <<stereotype>>
  +supportedPlatforms: Android | iOS
  +accessMode: Browser
}
class ProtectedData {
  <<stereotype>>
  +accessPolicy: RLS
  +containsPersonalData: Boolean
}
class PdfAttachment {
  <<stereotype>>
  +allowedMime: application/pdf
  +contentValidation: Required
}
class ExternalService {
  <<stereotype>>
  +operationalStatus: Planned | Integrated | ToVerify
}
Actor ..> Element
Component ..> Element
Node ..> Element
Entity ..> Element
SecureOperation ..> Component : extends
MobileClient ..> Node : extends
ProtectedData ..> Entity : extends
PdfAttachment ..> Entity : extends
ExternalService ..> Component : extends
```

## Aplicação dos estereótipos
| Estereótipo | Aplicação no TeamTalk | Restrição |
|---|---|---|
| `«MobileClient»` | Navegador em smartphone Android/iOS | Acesso web móvel; não implica aplicativo de loja |
| `«SecureOperation»` | Login, envio de mensagem, gestão de contas e leitura | Autenticação e autorização verificadas no servidor |
| `«ProtectedData»` | Conversas, mensagens, PDFs e auditoria | RLS e regras de acesso; privacidade por participante |
| `«PdfAttachment»` | Anexo de mensagem | Somente PDF validado; sem imagem ou áudio |
| `«ExternalService»` | Supabase, Storage e e-mail | Registrar se planejado, integrado ou ainda a verificar |

## Nota de conformidade
Este perfil documenta convenções. Valores como `Planned`, `Integrated` e `ToVerify` devem ser atualizados conforme evidências de implantação e homologação. O perfil não substitui os requisitos, contratos, migrations ou políticas RLS.

## Rastreabilidade
RNF01, RNF11–RNF14, SEG01–SEG07 e [arquitetura](../05-arquitetura-e-execucao.md).
