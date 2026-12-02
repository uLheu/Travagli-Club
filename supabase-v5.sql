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
