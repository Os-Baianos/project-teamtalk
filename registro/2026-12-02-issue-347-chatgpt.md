# Issue #347: atualização documental do limite de PDFs para 50 MB

Quem: ChatGPT (OpenAI)
Data: 2026-12-02
PR: pendente de criação

## O que foi feito
- Revisada a Issue #347 e seu comentário que registra a decisão da equipe de manter o limite máximo de 50 MB por arquivo, substituindo os 10 MB originais.
- Atualizada a especificação de requisitos para registrar 50 MB (50.000.000 bytes) como decisão da equipe.
- Atualizados o contrato de anexos PDF, o roteiro de QA, o guia de integração, o guia de homologação Vercel/Supabase e o README para refletir o limite acordado.
- Documentada a restrição atual da rota por Vercel Function (teto aproximado de 4,5 MB) como bloqueio técnico: o limite de 50 MB depende de adaptar e homologar o ingresso do upload, sem dispensar validação real no servidor nem tornar o bucket público.
- Nenhum código de aplicação, configuração de infraestrutura ou migration foi alterado.

## Arquivos criados ou alterados
- `README.md`
- `docs/Documento-de-Requisitos.md`
- `docs/contratos-pdf.md`
- `docs/qa/88-pdf-rastreabilidade.md`
- `docs/integracao-mvp.md`
- `docs/homologacao-vercel-supabase.md`
- `registro/2026-12-02-issue-347-chatgpt.md`

## Novidades para quem vai usar
Não houve alterações em UI-UX. A documentação passa a registrar o limite funcional de 50 MB (50.000.000 bytes) e explicita a dependência técnica para suportá-lo na Vercel.

## Pendências e dúvidas
- Adaptar o caminho de upload para aceitar arquivos de 50 MB sem depender do corpo de uma Vercel Function limitado a aproximadamente 4,5 MB.
- Preservar validação do conteúdo real no servidor, autorização por conversa e bucket privado na arquitetura final.
- Homologar PDFs com 50.000.000 bytes e rejeitar 50.000.001 bytes no ambiente implantado.
- Confirmar se a equipe adota 50.000.000 bytes como definição exata de 50 MB.
