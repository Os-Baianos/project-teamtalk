# Senha com mínimo de 6 caracteres

- Quem: Ace (com Claude)
- A regra de senha voltou a ser a da issue #330: mínimo de 6 caracteres (máximo 72), sem exigir maiúscula, número ou símbolo.
- Mudou a lista de regras do cadastro e de Configurações, os avisos do cadastro e do painel Dev, e as funções do banco que trocam a senha (migration 2026-12-03-senha-minima-6.sql, já aplicada).
- O login não valida tamanho: quem já tem senha de 4 ou 5 caracteres continua entrando.
