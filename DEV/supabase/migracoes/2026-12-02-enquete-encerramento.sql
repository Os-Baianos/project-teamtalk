-- Encerramento da enquete: na hora ou com prazo (fecha sozinha).

alter table public.enquetes add column if not exists encerra_em timestamptz;

create or replace function public.enquete_votar(msg uuid, opcao uuid, marcar boolean) returns boolean
language plpgsql security definer set search_path = public as $$
declare q record;
begin
  select e.multipla, e.encerrada_em, e.encerra_em, m.apagada_em into q
  from public.enquetes e join public.mensagens m on m.id = e.mensagem_id where e.mensagem_id = msg;
  if not found or q.encerrada_em is not null or q.apagada_em is not null
     or (q.encerra_em is not null and q.encerra_em <= now()) then return false; end if;
  if not public.pode_ver_mensagem(msg) then return false; end if;
  if not exists (select 1 from public.enquete_opcoes where id = opcao and mensagem_id = msg) then return false; end if;
  if marcar then
    if not q.multipla then delete from public.enquete_votos where mensagem_id = msg and usuario_id = auth.uid() and opcao_id <> opcao; end if;
    insert into public.enquete_votos (opcao_id, mensagem_id, usuario_id) values (opcao, msg, auth.uid()) on conflict do nothing;
  else
    delete from public.enquete_votos where opcao_id = opcao and usuario_id = auth.uid();
  end if;
  update public.enquetes set votos_em = now() where mensagem_id = msg;
  return true;
end $$;

-- Só quem criou define ou tira o prazo (null tira). O prazo precisa estar no futuro.
create or replace function public.enquete_agendar(msg uuid, quando timestamptz) returns boolean
language plpgsql security definer set search_path = public as $$
begin
  if quando is not null and quando <= now() then return false; end if;
  update public.enquetes e set encerra_em = quando, votos_em = now()
  where e.mensagem_id = msg and e.encerrada_em is null and (e.encerra_em is null or e.encerra_em > now())
    and exists (select 1 from public.mensagens m where m.id = msg and m.remetente_id = auth.uid());
  return found;
end $$;

revoke all on function public.enquete_agendar(uuid, timestamptz) from public, anon;
grant execute on function public.enquete_agendar(uuid, timestamptz) to authenticated;
