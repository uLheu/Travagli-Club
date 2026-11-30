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
