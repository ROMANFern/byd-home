-- ============================================================
-- BYD Home — Storage bucket for listing images
-- Migration: 20260528000003_storage.sql
-- ============================================================

-- Create the public listing-images bucket (10 MB per file limit)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'listing-images',
  'listing-images',
  true,
  10485760,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
on conflict (id) do nothing;

-- Anyone can read images (served via CDN without auth token)
create policy "listing images are publicly readable"
  on storage.objects for select
  using (bucket_id = 'listing-images');

-- Authenticated users can upload images
create policy "authenticated users can upload listing images"
  on storage.objects for insert
  with check (
    bucket_id = 'listing-images'
    and auth.role() = 'authenticated'
  );

-- Users can delete images they own (Supabase sets owner = auth.uid() on upload)
create policy "users can delete their own listing images"
  on storage.objects for delete
  using (
    bucket_id = 'listing-images'
    and owner = auth.uid()
  );
