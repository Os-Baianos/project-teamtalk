# Diagramas UML do TeamTalk

Esta pasta reúne dez diagramas que documentam os atores, comportamentos, estrutura lógica, dados e implantação do Aplicativo Web de Comunicação Interna. O conteúdo foi alinhado aos requisitos, aos contratos técnicos e à arquitetura registrada no repositório.

## Diagramas

### Comportamento
1. [Caso de uso](01-caso-de-uso.md) — atores Funcionário, Administrador da TI e serviço externo de e-mail.
2. [Máquina de estados](02-maquina-de-estados.md) — ciclo de vida da mensagem, confirmação de persistência, visualização e falhas.
3. [Temporização](03-temporizacao.md) — sequência temporal lógica do envio; inclui [fonte PlantUML](03-temporizacao.puml).
4. [Atividades](04-atividades.md) — envio de texto e PDF, validações, autorização e tratamento de erros.

### Estrutura e arquitetura
5. [Classes](05-classes.md) — entidades, atributos e associações conforme o modelo de dados/migrations.
6. [Componentes](06-componentes.md) — separação entre aplicação, controle, apresentação e serviços externos.
7. [Implantação](07-implantacao.md) — smartphone, hospedagem Next.js, Supabase, Storage e e-mail.
8. [Pacotes](08-pacotes.md) — organização lógica e regras de dependência entre camadas.
9. [Estrutura composta](09-estrutura-composta.md) — partes internas do espaço de conversa e seus contratos.
10. [Perfil UML](10-perfil.md) — estereótipos e propriedades de modelagem adotados no TeamTalk.

## Como visualizar
- Os arquivos Markdown usam Mermaid e são renderizados diretamente pelo GitHub.
- O diagrama de temporização também possui imagem SVG e fonte PlantUML editável.
- Cada documento apresenta objetivo, diagrama, explicações, limites e rastreabilidade.

## Critérios de modelagem e limites
- Os atores funcionais são **Funcionário** e **Administrador da TI**; o serviço de e-mail aparece como sistema externo quando participa do envio de credenciais iniciais.
- Mensagens e anexos estão limitados a **texto e PDF**. Fotos, imagens, áudio, chamadas e outros formatos não fazem parte do escopo documentado.
- O estado **Enviada** significa que o servidor confirmou a persistência. Não foi criado um estado de entrega separado sem requisito que o sustente.
- O estado **Visualizada** depende da abertura da conversa pelo destinatário.
- A temporização utiliza marcos lógicos; não representa segundos, duração medida ou SLA.
- O controle de acesso é validado no servidor e reforçado por RLS. Bloqueio de desktop não substitui autenticação, autorização ou privacidade.
- Os diagramas de implantação e componentes distinguem integrações documentadas de serviços cuja configuração ou homologação operacional ainda precisa de evidência. Linhas tracejadas indicam dependências a verificar, não disponibilidade garantida.
- A estimativa de aproximadamente 900 usuários é dimensão de planejamento, não comprovação de capacidade por teste de carga.
- Diagramas estruturais descrevem o modelo documentado e não certificam, isoladamente, que todas as operações estejam concluídas ou liberadas em produção.

## Rastreabilidade principal

| Diagrama | Requisitos e referências |
|---|---|
| Caso de uso | RF03–RF15, RN01–RN10, SEG01–SEG07 |
| Máquina de estados | RF08–RF10, RF14, RNF06, RNF08, SEG03–SEG06 |
| Temporização | RF08–RF10, RNF08, SEG03–SEG04; arquitetura em `DIVISAO_TAREFAS.md` |
| Atividades | RF06, RF08–RF14, RN04–RN08, RNF11–RN12, SEG04–SEG06 |
| Classes | [Modelo de dados](../06-modelo-de-dados.md), RF04–RF15, RN01–RN10 |
| Componentes | [Arquitetura](../05-arquitetura-e-execucao.md), RNF13, SEG04–SEG07 |
| Implantação | [Arquitetura](../05-arquitetura-e-execucao.md), RNF01–RNF08, RNF14, SEG01–SEG06 |
| Pacotes | RNF13, SEG04–SEG07 |
| Estrutura composta | RF08–RF14, RN04–RN08, RNF11–RNF12, SEG04–SEG06 |
| Perfil UML | RNF01, RNF11–RNF14, SEG01–SEG07 |

## Fontes de referência
[Requisitos](../02-requisitos.md) · [Arquitetura e execução](../05-arquitetura-e-execucao.md) · [Modelo de dados](../06-modelo-de-dados.md) · [Contratos de autenticação](../contratos-auth.md) · [Contratos de administração](../contratos-admin.md) · [Contrato PDF](../contratos-pdf.md)
