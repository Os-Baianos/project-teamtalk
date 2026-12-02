# Janelas de enquete, contato e grupo no padrão do projeto

- Quem: Ace (com Claude)
- As três janelas (Criar enquete, Enviar contato, Informações do grupo) passam a usar a janela das conversas (`.fundoDialogo` / `.dialogo`) e o botão de fechar em ícone, em vez do painel que eu tinha criado.
- Causa dos botões laranja chapados: o reset de botões da tela de conversas (`.raiz button`) também pegava o `Botao` do projeto. Agora ele deixa passar o que tem `data-variante`, então `Botao` funciona normal dentro das conversas.
- Lista de contatos da janela "Enviar contato" com a mesma linha (foto, nome, @, espaçamento) das listas de conversas.
- Informações do grupo é desenhada dentro da tela de conversas (prop `janela`).
