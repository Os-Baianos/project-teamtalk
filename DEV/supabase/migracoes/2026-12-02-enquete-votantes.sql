-- Enquete anônima, quem votou em quê e atualização ao vivo sem expor os votos.

alter table public.enquetes
  add column if not exists anonima boolean not null default false,
  add column if not exists votos_em timestamptz not null default now();

drop function if exists public.enquete_definir(uuid, text[], boolean);
create or replace function public.enquete_definir(msg uuid, opcoes text[], multipla boolean, anonima boolean default false) returns boolean
language plpgsql security definer set search_path = public as $$
declare limpas text[]; i int;
begin
  if not exists (select 1 from public.mensagens where id = msg and remetente_id = auth.uid() and enquete) then return false; end if;
  if exists (select 1 from public.enquetes where mensagem_id = msg) then return false; end if;
  select array_agg(btrim(o)) into limpas from unnest(opcoes) o where btrim(o) <> '';
  if limpas is null or cardinality(limpas) < 2 or cardinality(limpas) > 6
     or (select count(distinct lower(x)) from unnest(limpas) x) <> cardinality(limpas)
     or exists (select 1 from unnest(limpas) x where char_length(x) > 100) then return false; end if;
  for i in 1..cardinality(limpas) loop
    insert into public.enquete_opcoes (mensagem_id, texto, pos) values (msg, limpas[i], i);
  end loop;
  insert into public.enquetes (mensagem_id, multipla, anonima) values (msg, multipla, anonima);
  return true;
end $$;

-- Cada voto "toca" a enquete: é isso que avisa os outros em tempo real (sem mostrar quem votou).
create or replace function public.enquete_votar(msg uuid, opcao uuid, marcar boolean) returns boolean
language plpgsql security definer set search_path = public as $$
declare q record;
begin
  select e.multipla, e.encerrada_em, m.apagada_em into q
  from public.enquetes e join public.mensagens m on m.id = e.mensagem_id where e.mensagem_id = msg;
  if not found or q.encerrada_em is not null or q.apagada_em is not null then return false; end if;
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

-- Votos de várias enquetes. Em enquete anônima o nome de quem votou só aparece para a própria pessoa.
create or replace function public.enquete_votos_ler(msgs uuid[]) returns table (mensagem_id uuid, opcao_id uuid, usuario_id uuid)
language sql stable security definer set search_path = public as $$
  select v.mensagem_id, v.opcao_id,
         case when e.anonima and v.usuario_id <> auth.uid() then null else v.usuario_id end
  from public.enquete_votos v
  join public.enquetes e on e.mensagem_id = v.mensagem_id
  where v.mensagem_id = any (msgs) and public.pode_ver_mensagem(v.mensagem_id);
$$;

revoke all on function public.enquete_definir(uuid, text[], boolean, boolean), public.enquete_votos_ler(uuid[]) from public, anon;
grant execute on function public.enquete_definir(uuid, text[], boolean, boolean), public.enquete_votos_ler(uuid[]) to authenticated;

-- O navegador não lê mais a tabela de votos direto (só pela função acima) e ela sai do tempo real.
drop policy if exists enquete_votos_ver on public.enquete_votos;
revoke select on public.enquete_votos from authenticated;
alter publication supabase_realtime drop table public.enquete_votos;
