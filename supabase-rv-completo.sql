-- ============================================================
-- RV Club — banco completo (rode TUDO de uma vez no SQL Editor do projeto da Roberta)
-- Junta: supabase.sql + v2 + v3 + v4 + v5
-- ============================================================

-- ---------- supabase.sql ----------
-- ============================================================
-- Travagli Club — banco no Supabase (rode tudo no SQL Editor)
-- ============================================================

-- 1) Tabela única: cada "documento" é uma linha, identificada pelo caminho
--    (ex.: 'checkins/abc', 'fichas/uid/avs/src1')
create table if not exists public.docs (
  path text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);
create index if not exists docs_path_idx on public.docs (path text_pattern_ops);
alter table public.docs enable row level security;
alter table public.docs replica identity full;

-- 2) Tempo real (atualiza o feed ao vivo)
do $$ begin
  alter publication supabase_realtime add table public.docs;
exception when duplicate_object then null;
end $$;

-- 3) Dono = linha 'config/owner' com o seu uid (ver passo 5 do LEIA-ME)
create or replace function public.is_owner() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.docs where path = 'config/owner' and data->>'uid' = auth.uid()::text);
$$;

-- 4) Quem pode escrever em cada caminho
create or replace function public.can_write(p text, d jsonb) returns boolean
language plpgsql stable security definer set search_path = public as $$
begin
  if auth.uid() is null then return false; end if;
  -- primeiro dono: só enquanto não existir config/owner, e o uid tem que ser o seu
  if p = 'config/owner' and not exists (select 1 from public.docs where path = 'config/owner') then
    return d->>'uid' = auth.uid()::text;
  end if;
  if public.is_owner() then return true; end if;
  return case split_part(p, '/', 1)
    when 'members'  then split_part(p, '/', 2) = auth.uid()::text   -- cada aluno edita o próprio perfil
    when 'checkins' then d->>'u' = auth.uid()::text
    when 'photos'   then d->>'u' = auth.uid()::text
    when 'likes'    then d->>'u' = auth.uid()::text
    when 'comments' then d->>'u' = auth.uid()::text
    when 'groups'   then true                                         -- convites/aceites (ver delete abaixo)
    else false                                                        -- challenges, fichas, config: só o dono
  end;
end $$;

-- 5) Políticas
drop policy if exists docs_select on public.docs;
drop policy if exists docs_insert on public.docs;
drop policy if exists docs_update on public.docs;
drop policy if exists docs_delete on public.docs;

-- Leitura: tudo para logados, exceto fichas (cada aluno só vê a própria; o dono vê todas)
create policy docs_select on public.docs for select to authenticated using (
  split_part(path, '/', 1) <> 'fichas' or public.is_owner() or split_part(path, '/', 2) = auth.uid()::text
);

create policy docs_insert on public.docs for insert to authenticated with check (public.can_write(path, data));
create policy docs_update on public.docs for update to authenticated
  using (public.can_write(path, data)) with check (public.can_write(path, data));

-- Apagar grupo: só quem criou (ou o dono). Os demais casos seguem can_write.
create policy docs_delete on public.docs for delete to authenticated using (
  case when split_part(path, '/', 1) = 'groups'
       then (public.is_owner() or data->>'by' = auth.uid()::text)
       else public.can_write(path, data) end
);

-- ============================================================
-- Depois de criar o seu usuário em Authentication → Users,
-- rode (troque SEU-UID pelo id que aparece na lista de usuários):
--
-- insert into public.docs (path, data) values ('config/owner', jsonb_build_object('uid', 'SEU-UID'));
-- ============================================================

-- ---------- supabase-v2.sql ----------
-- ============================================================
-- Travagli Club — versão 2: logbook (séries e cargas) e exercícios
-- Rode este arquivo inteiro no SQL Editor. Pode rodar mais de uma vez.
-- ============================================================

-- Regras de escrita
create or replace function public.can_write(p text, d jsonb) returns boolean
language plpgsql stable security definer set search_path = public as $$
begin
  if auth.uid() is null then return false; end if;
  if p = 'config/owner' and not exists (select 1 from public.docs where path = 'config/owner') then
    return d->>'uid' = auth.uid()::text;
  end if;
  if public.is_owner() then return true; end if;
  return case split_part(p, '/', 1)
    when 'members'    then split_part(p, '/', 2) = auth.uid()::text   -- cada um edita o próprio perfil
    when 'checkins'   then d->>'u' = auth.uid()::text
    when 'photos'     then d->>'u' = auth.uid()::text
    when 'likes'      then d->>'u' = auth.uid()::text
    when 'comments'   then d->>'u' = auth.uid()::text
    when 'groups'     then true
    when 'sessoes'    then split_part(p, '/', 2) = auth.uid()::text  -- só o próprio logbook
    when 'exercicios' then false                                     -- só o dono cadastra (aluno não)
    else false                                                       -- challenges, fichas, config: só o dono
  end;
end $$;

-- Leitura: sessões do logbook só aparecem para o próprio aluno e para o dono
drop policy if exists docs_select on public.docs;
create policy docs_select on public.docs for select to authenticated using (
  split_part(path, '/', 1) not in ('fichas', 'sessoes')
  or public.is_owner()
  or split_part(path, '/', 2) = auth.uid()::text
);

-- Apagar: grupos (criador ou dono), exercícios (só o dono), resto segue can_write
drop policy if exists docs_delete on public.docs;
create policy docs_delete on public.docs for delete to authenticated using (
  case split_part(path, '/', 1)
    when 'groups'     then (public.is_owner() or data->>'by' = auth.uid()::text)
    when 'exercicios' then public.is_owner()
    else public.can_write(path, data)
  end
);

-- ---------- supabase-v3.sql ----------
-- ============================================================
-- Travagli Club — versão 3: treinos montados pelo Léo e biblioteca
-- Rode este arquivo inteiro no SQL Editor (depois do supabase-v2.sql).
-- Pode rodar mais de uma vez.
-- ============================================================

-- Leitura: treinos só aparecem para o próprio aluno e para o dono.
-- Biblioteca só para o dono. Escrita: só o dono (can_write já nega o resto).
drop policy if exists docs_select on public.docs;
create policy docs_select on public.docs for select to authenticated using (
  split_part(path, '/', 1) not in ('fichas', 'sessoes', 'treinos', 'biblioteca')
  or public.is_owner()
  or split_part(path, '/', 2) = auth.uid()::text
);

-- ---------- supabase-v4.sql ----------
-- ============================================================
-- Travagli Club — versão 4: planilhas do montador da Roberta (montador.html)
-- Rode este arquivo inteiro no SQL Editor (depois do supabase-v3.sql).
-- Pode rodar mais de uma vez.
-- Cada usuário lê e grava só as próprias planilhas: rvplanilhas/<uid>/<id>
-- ============================================================

create or replace function public.can_write(p text, d jsonb) returns boolean
language plpgsql stable security definer set search_path = public as $$
begin
  if auth.uid() is null then return false; end if;
  if p = 'config/owner' and not exists (select 1 from public.docs where path = 'config/owner') then
    return d->>'uid' = auth.uid()::text;
  end if;
  if public.is_owner() then return true; end if;
  return case split_part(p, '/', 1)
    when 'members'     then split_part(p, '/', 2) = auth.uid()::text
    when 'checkins'    then d->>'u' = auth.uid()::text
    when 'photos'      then d->>'u' = auth.uid()::text
    when 'likes'       then d->>'u' = auth.uid()::text
    when 'comments'    then d->>'u' = auth.uid()::text
    when 'groups'      then true
    when 'sessoes'     then split_part(p, '/', 2) = auth.uid()::text
    when 'rvplanilhas' then split_part(p, '/', 2) = auth.uid()::text   -- montador: só as próprias planilhas
    when 'exercicios'  then false
    else false
  end;
end $$;

drop policy if exists docs_select on public.docs;
create policy docs_select on public.docs for select to authenticated using (
  split_part(path, '/', 1) not in ('fichas', 'sessoes', 'treinos', 'biblioteca', 'rvplanilhas')
  or public.is_owner()
  or split_part(path, '/', 2) = auth.uid()::text
);

-- ---------- supabase-v5.sql ----------
-- ============================================================
-- Travagli Club — versão 5: pasta de fotos (Storage)
-- Rode este arquivo inteiro no SQL Editor (depois do supabase-v4.sql).
-- Pode rodar mais de uma vez.
--
-- Bucket privado "fotos":
--   checkins/<uid>/<id>.jpg      fotos do mural: todo aluno logado vê; cada um grava e apaga só as suas
--   avs/<uid>/<avaliação>/<pose>.jpg   fotos de pose: só o próprio aluno e o Léo veem; só o Léo grava
-- ============================================================

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('fotos', 'fotos', false, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update set public = false;

drop policy if exists fotos_select on storage.objects;
create policy fotos_select on storage.objects for select to authenticated using (
  bucket_id = 'fotos' and (
    public.is_owner()
    or (storage.foldername(name))[1] = 'checkins'
    or ((storage.foldername(name))[1] = 'avs' and (storage.foldername(name))[2] = auth.uid()::text)
  )
);

drop policy if exists fotos_insert on storage.objects;
create policy fotos_insert on storage.objects for insert to authenticated with check (
  bucket_id = 'fotos' and (
    public.is_owner()
    or ((storage.foldername(name))[1] = 'checkins' and (storage.foldername(name))[2] = auth.uid()::text)
  )
);

drop policy if exists fotos_update on storage.objects;
create policy fotos_update on storage.objects for update to authenticated using (
  bucket_id = 'fotos' and (
    public.is_owner()
    or ((storage.foldername(name))[1] = 'checkins' and (storage.foldername(name))[2] = auth.uid()::text)
  )
);

drop policy if exists fotos_delete on storage.objects;
create policy fotos_delete on storage.objects for delete to authenticated using (
  bucket_id = 'fotos' and (
    public.is_owner()
    or ((storage.foldername(name))[1] = 'checkins' and (storage.foldername(name))[2] = auth.uid()::text)
  )
);

-- ---------- permissões da tabela (projetos novos do Supabase não dão sozinhos) ----------
grant usage on schema public to anon, authenticated, service_role;
grant select, insert, update, delete on table public.docs to authenticated;
grant select on table public.docs to anon;
grant all on table public.docs to service_role;

-- ---------- por último: a Roberta como dona ----------
-- 1) Em Authentication > Users, convide o e-mail da Roberta (Invite user) e copie o "User UID" dela.
-- 2) Troque COLE-AQUI-O-UID-DA-ROBERTA abaixo pelo UID e rode só esta linha:
-- insert into public.docs (path, data) values ('config/owner', '{"uid":"COLE-AQUI-O-UID-DA-ROBERTA"}') on conflict (path) do update set data = excluded.data;
