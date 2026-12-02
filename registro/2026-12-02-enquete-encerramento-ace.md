# Enquete: tela de Encerramento

- Quem: Ace (com Claude)
- Saiu a pergunta repetida embaixo do balão da enquete e o link "Encerrar enquete".
- No menu da setinha (só para quem criou, enquanto a enquete está aberta) entrou "Encerramento". Abre uma janela onde dá para: definir o prazo para a enquete fechar sozinha, tirar o prazo, encerrar agora ou só fechar a janela.
- Com prazo, o balão mostra "Encerra em dd/mm/aaaa hh:mm" e, na hora, a enquete passa a "encerrada" sem recarregar. O banco também recusa voto depois do prazo.
- Banco (`DEV/supabase/migracoes/2026-12-02-enquete-encerramento.sql`, já aplicada): `enquetes.encerra_em`, `enquete_agendar` (só quem criou, só horário futuro) e `enquete_votar` conferindo o prazo.
