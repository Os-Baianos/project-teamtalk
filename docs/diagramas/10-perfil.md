# Diagrama de perfil UML — convenções do TeamTalk integrado

## Objetivo

Definir estereótipos usados para documentar características recorrentes do MVP. O perfil é uma convenção de modelagem: não cria tabelas, endpoints, permissões nem recursos em tempo de execução.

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
class MobileClient {
  <<stereotype>>
  +platforms: Android | iOS
  +access: Browser
  +storeInstallRequired: false
}
class ServerAuthorized {
  <<stereotype>>
  +sessionValidated: true
  +authorizationOnServer: true
}
class RlsProtected {
  <<stereotype>>
  +databasePolicy: RLS
  +participantScoped: true
}
class PrivatePdf {
  <<stereotype>>
  +bucket: chat-pdfs
  +download: AuthenticatedRoute
  +contentValidation: Required
}
class ExternalIntegration {
  <<stereotype>>
  +status: CodeIntegrated | ConfigurationRequired | FieldValidationPending
}
Actor ..> Element
Component ..> Element
Node ..> Element
Entity ..> Element
MobileClient ..> Node : extends
ServerAuthorized ..> Component : extends
RlsProtected ..> Entity : extends
PrivatePdf ..> Component : extends
ExternalIntegration ..> Component : extends
```

## Aplicação no MVP

| Estereótipo | Aplicação | Regra documentada |
|---|---|---|
| `«MobileClient»` | Chrome Android / Safari iOS | Acesso pelo navegador móvel; não exige instalação por loja. Desktop/iPad são bloqueados pela regra de dispositivo. |
| `«ServerAuthorized»` | Mensagens, leituras, PDF e administração | Validar sessão e permissão no servidor; ações TI chamam `exigirAdminTI()`. |
| `«RlsProtected»` | Conversas, mensagens, leituras, grupos e auditoria | RLS e participação limitam dados; Admin TI não lê conversas sem participar. |
| `«PrivatePdf»` | Anexos de mensagem | Bucket privado `chat-pdfs`, validação do conteúdo e download autenticado. |
| `«ExternalIntegration»` | Auth, PostgreSQL, Realtime, Storage, e-mail e hospedagem | Distinguir código integrado de configuração remota e aceite em campo. |

## Estados de evidência

- **CodeIntegrated:** implementação presente e coberta por testes automatizados.
- **ConfigurationRequired:** exige chaves, projeto remoto, bucket, domínio/remetente ou configuração externa.
- **FieldValidationPending:** depende de teste em aparelhos físicos, serviço remoto ou evidência de homologação.
- **NotPartOfMVP:** recurso explicitamente fora do escopo atual (por exemplo, áudio, fotos como anexos, push e modo offline).

## Nota de conformidade

Não classificar toda integração como “produção” apenas porque o código existe. Consultar [README](../../README.md), [homologação Vercel/Supabase](../homologacao-vercel-supabase.md) e issues #85–#88 antes de atualizar o estado de evidência.

## Rastreabilidade

RNF01, RNF11–RNF14, SEG01–SEG07, [arquitetura](../05-arquitetura-e-execucao.md) e [integração do MVP](../integracao-mvp.md).
