
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, app_role) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;

DROP POLICY IF EXISTS "Anyone can view item images" ON storage.objects;
CREATE POLICY "Anyone can read item images" ON storage.objects
  FOR SELECT TO anon, authenticated
  USING (bucket_id = 'item-images' AND (storage.foldername(name))[1] IS NOT NULL);
