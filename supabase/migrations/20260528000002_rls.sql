-- ============================================================
-- BYD Home — Row Level Security Policies
-- Migration: 20260528000002_rls.sql
--
-- Principle: deny by default, grant the minimum necessary.
-- Every table has RLS enabled. Policies are additive (OR logic).
-- ============================================================

-- ============================================================
-- HELPER: is the current user the seller for a listing?
-- ============================================================
create or replace function public.is_listing_seller(p_listing_id uuid)
returns boolean language sql security definer stable as $$
  select exists (
    select 1 from public.listings
    where id = p_listing_id
      and seller_id = auth.uid()
  );
$$;

-- ============================================================
-- HELPER: has the current user paid to contact for a listing?
-- ============================================================
create or replace function public.has_paid_contact(p_listing_id uuid)
returns boolean language sql security definer stable as $$
  select exists (
    select 1 from public.contact_requests
    where listing_id = p_listing_id
      and buyer_id   = auth.uid()
      and status     = 'paid'
  );
$$;


-- ============================================================
-- PROFILES
-- ============================================================
alter table public.profiles enable row level security;

-- Anyone (including anon) can read public profile info
create policy "profiles: public read"
  on public.profiles for select
  using (true);

-- Only the owner can update their own profile
create policy "profiles: owner update"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Insert is handled by the trigger — no direct client inserts
-- (no insert policy needed)


-- ============================================================
-- LISTINGS
-- ============================================================
alter table public.listings enable row level security;

-- Anyone can read active listings
create policy "listings: public read active"
  on public.listings for select
  using (status = 'active');

-- Sellers can read their own listings at any status (e.g. drafts)
create policy "listings: seller read own"
  on public.listings for select
  using (seller_id = auth.uid());

-- Authenticated users can create a listing
create policy "listings: authenticated insert"
  on public.listings for insert
  with check (
    auth.role() = 'authenticated'
    and seller_id = auth.uid()
  );

-- Only the seller can update or delete their own listing
create policy "listings: seller update"
  on public.listings for update
  using (seller_id = auth.uid())
  with check (seller_id = auth.uid());

create policy "listings: seller delete"
  on public.listings for delete
  using (seller_id = auth.uid());


-- ============================================================
-- LISTING IMAGES
-- ============================================================
alter table public.listing_images enable row level security;

-- Anyone can read images for active listings;
-- sellers can read images for their own listings
create policy "listing_images: public read"
  on public.listing_images for select
  using (
    exists (
      select 1 from public.listings l
      where l.id = listing_id
        and (l.status = 'active' or l.seller_id = auth.uid())
    )
  );

-- Only the listing's seller can add/remove images
create policy "listing_images: seller insert"
  on public.listing_images for insert
  with check (public.is_listing_seller(listing_id));

create policy "listing_images: seller delete"
  on public.listing_images for delete
  using (public.is_listing_seller(listing_id));


-- ============================================================
-- LISTING FEATURES
-- ============================================================
alter table public.listing_features enable row level security;

create policy "listing_features: public read"
  on public.listing_features for select
  using (
    exists (
      select 1 from public.listings l
      where l.id = listing_id
        and (l.status = 'active' or l.seller_id = auth.uid())
    )
  );

create policy "listing_features: seller insert"
  on public.listing_features for insert
  with check (public.is_listing_seller(listing_id));

create policy "listing_features: seller delete"
  on public.listing_features for delete
  using (public.is_listing_seller(listing_id));


-- ============================================================
-- INSPECTION TIMES
-- ============================================================
alter table public.inspection_times enable row level security;

create policy "inspection_times: public read"
  on public.inspection_times for select
  using (
    exists (
      select 1 from public.listings l
      where l.id = listing_id
        and (l.status = 'active' or l.seller_id = auth.uid())
    )
  );

create policy "inspection_times: seller insert"
  on public.inspection_times for insert
  with check (public.is_listing_seller(listing_id));

create policy "inspection_times: seller update"
  on public.inspection_times for update
  using (public.is_listing_seller(listing_id))
  with check (public.is_listing_seller(listing_id));

create policy "inspection_times: seller delete"
  on public.inspection_times for delete
  using (public.is_listing_seller(listing_id));


-- ============================================================
-- SAVED LISTINGS
-- ============================================================
alter table public.saved_listings enable row level security;

-- Users can only see their own saves
create policy "saved_listings: owner read"
  on public.saved_listings for select
  using (user_id = auth.uid());

create policy "saved_listings: owner insert"
  on public.saved_listings for insert
  with check (user_id = auth.uid());

create policy "saved_listings: owner delete"
  on public.saved_listings for delete
  using (user_id = auth.uid());


-- ============================================================
-- CONTACT REQUESTS
-- ============================================================
alter table public.contact_requests enable row level security;

-- Buyer can read their own contact requests
create policy "contact_requests: buyer read"
  on public.contact_requests for select
  using (buyer_id = auth.uid());

-- Seller can read contact requests for their own listings
create policy "contact_requests: seller read"
  on public.contact_requests for select
  using (public.is_listing_seller(listing_id));

-- Authenticated buyers can create a contact request
create policy "contact_requests: buyer insert"
  on public.contact_requests for insert
  with check (
    auth.role() = 'authenticated'
    and buyer_id = auth.uid()
  );

-- Status updates are done server-side (Stripe webhook / Edge Function)
-- via service_role key — no client update policy intentionally.


-- ============================================================
-- MESSAGES
-- ============================================================
alter table public.messages enable row level security;

-- Only participants in the contact request can read messages
create policy "messages: participant read"
  on public.messages for select
  using (
    exists (
      select 1 from public.contact_requests cr
      join public.listings l on l.id = cr.listing_id
      where cr.id = contact_request_id
        and cr.status = 'paid'
        and (cr.buyer_id = auth.uid() or l.seller_id = auth.uid())
    )
  );

-- Only participants can send messages, and only on paid requests
create policy "messages: participant insert"
  on public.messages for insert
  with check (
    sender_id = auth.uid()
    and exists (
      select 1 from public.contact_requests cr
      join public.listings l on l.id = cr.listing_id
      where cr.id = contact_request_id
        and cr.status = 'paid'
        and (cr.buyer_id = auth.uid() or l.seller_id = auth.uid())
    )
  );

-- Messages are immutable — no update or delete policies


-- ============================================================
-- STORAGE BUCKETS
-- Run in the Supabase dashboard or via CLI:
--   supabase storage create-bucket listing-images --public
-- Then apply these storage policies:
-- ============================================================

-- NOTE: Storage RLS is configured separately in Supabase dashboard
-- or via the storage schema. The bucket should be:
--   bucket: listing-images
--   public: true   (images served via CDN without auth token)
--
-- Upload policy: only authenticated users can upload
--   (storage.foldername(name))[1] must match their user ID
--   to prevent one user writing into another's folder.
--
-- Path convention: listings/{listing_id}/{filename}.webp
-- Enforce via Edge Function upload handler, not storage policy,
-- since storage policies can't easily cross-reference listing ownership.
