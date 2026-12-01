# Diagrama de estrutura composta — espaço de conversa TeamTalk

## Objetivo
Detalhar a colaboração interna do componente de conversa, desde a interface móvel até a persistência e a atualização do estado de leitura.

## Diagrama

```mermaid
flowchart LR
  USER["Funcionário"]
  subgraph CHAT["«component» Espaço de conversa"]
    UI["Tela de conversa<br/>compositor e histórico"]
    ACTION["Ações de conversa<br/>enviar / consultar"]
    GUARD["Guardas de sessão<br/>e autorização"]
    MESSAGE["Serviço de mensagens"]
    FILE["Validador e serviço PDF"]
    READ["Serviço de leituras"]
  end
  DB[("PostgreSQL<br/>messages / participants / reads")]
  STORE[("Storage privado<br/>PDF")]
  USER --> UI
  UI -->|"eventos e comandos"| ACTION
  ACTION --> GUARD
  GUARD --> MESSAGE
  GUARD --> FILE
  GUARD --> READ
  MESSAGE -->|"persistir e consultar"| DB
  FILE -->|"metadados e referência"| DB
  FILE -->|"objeto PDF"| STORE
  READ -->|"registrar read_at"| DB
  DB -->|"dados autorizados"| MESSAGE
  MESSAGE -->|"estado da conversa"| UI
```

## Partes e contratos
- **Tela de conversa:** apresenta histórico e compositor; não acessa diretamente banco ou Storage.
- **Ações de conversa:** traduz interações em operações do servidor.
- **Guardas:** validam sessão, papel, participação e autorização antes da operação.
- **Serviço de mensagens:** trabalha com texto e metadados de PDF, respeitando o tipo de mensagem.
- **Validador PDF:** valida conteúdo real, tipo e tamanho; o limite é o definido pelo contrato/configuração vigente.
- **Serviço de leituras:** registra a visualização pelo destinatário, sem conceder acesso a conversas alheias.

## Interfaces e invariantes
- Entrada: comandos de envio, consulta e abertura/visualização da conversa.
- Saída: dados de conversa autorizados, confirmação/falha e estado de leitura.
- Mensagem aceita: texto ou PDF; imagens e áudio são recusados.
- Nenhuma parte visual possui credenciais privilegiadas.
- O diagrama é estrutural/conceitual: as linhas representam contratos lógicos, não garantem que todas as integrações estejam homologadas em produção.

## Rastreabilidade
RF08–RF14, RN04–RN08, RNF11–RNF12 e SEG04–SEG06; [contrato PDF](../contratos-pdf.md) e [modelo de dados](../06-modelo-de-dados.md).
