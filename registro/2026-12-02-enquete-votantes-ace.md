# Enquete: quem votou, anônima e correção do travamento no celular

- Quem: Ace (com Claude)
- Cada opção mostra as fotos de quem votou (até 3) e o link "Ver votos". Em "Dados da mensagem" aparece a lista de quem votou em cada opção.
- Enquete anônima: caixinha na criação ("Enquete anônima"). Ninguém vê quem votou, nem quem criou; só os totais. O banco devolve o voto sem o usuário (`enquete_votos_ler`) e a tabela de votos deixou de ser lida direto pelo navegador nem entra no tempo real. Quem avisa a tela é a própria enquete (`votos_em`, atualizado a cada voto).
- Travamento relatado pela Mariana no celular: (1) a leitura atrasada dos votos sobrescrevia o voto recém-marcado e agora só vale a leitura mais recente e nunca durante um voto a caminho; (2) os votos saem um de cada vez, na ordem; (3) tocar numa opção não abre mais o menu da mensagem (o toque longo era confundido) e a opção ganhou altura de toque (2,75rem).
- Banco: `DEV/supabase/migracoes/2026-12-02-enquete-votantes.sql` (já aplicada).
