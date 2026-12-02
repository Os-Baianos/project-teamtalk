# Pré-visualização de PDF, TXT e CSV

- Quem: Ace (com Claude)
- Tocar no cartão de um PDF, TXT ou CSV abre uma janela de pré-visualização dentro do app, sem baixar. O menu da mensagem ganhou "Visualizar" e dentro da janela há o botão "Baixar".
- PDF: as páginas são desenhadas com pdf.js (versão `legacy`, funciona em celulares mais antigos) uma embaixo da outra, porque o navegador do celular não mostra PDF embutido. No celular a janela ocupa a tela toda.
- TXT: mostra o texto. CSV: mostra como tabela (primeiras 500 linhas). Acima de 2 MB só dá para baixar.
- Word, Excel, PowerPoint e ZIP continuam só com "Baixar": mostrar esses arquivos exigiria mandá-los para um serviço externo.
- O endereço usado na prévia é temporário (5 minutos) e vale as mesmas regras de acesso e de expiração (7 dias) dos anexos.
- Funciona nas conversas e nas comunidades. Dependência nova: `pdfjs-dist` 4.10.38.
- O PR #246 (PDF seguro) foi fechado para não conflitar com isto.
