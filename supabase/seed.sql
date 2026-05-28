-- ============================================================
-- BYD Home — Seed Data (local dev only)
-- Run automatically by `supabase db reset`
-- ============================================================

-- Create two test users via auth.users directly (local dev only)
-- In production, users sign up through the Auth API.

insert into auth.users (
  id, email, encrypted_password, email_confirmed_at,
  raw_user_meta_data, created_at, updated_at,
  aud, role
) values
(
  'a0000000-0000-0000-0000-000000000001',
  'seller@example.com',
  -- password: testpassword123
  crypt('testpassword123', gen_salt('bf')),
  now(),
  '{"full_name": "Sarah Mitchell"}'::jsonb,
  now(), now(),
  'authenticated', 'authenticated'
),
(
  'a0000000-0000-0000-0000-000000000002',
  'buyer@example.com',
  crypt('testpassword123', gen_salt('bf')),
  now(),
  '{"full_name": "James Chen"}'::jsonb,
  now(), now(),
  'authenticated', 'authenticated'
)
on conflict (id) do nothing;

-- Update seller profile (trigger creates the row, we just update it)
update public.profiles set
  phone = '0412 345 678',
  is_verified = true,
  response_rate = 95,
  avg_response_time = 'Within 2 hours'
where id = 'a0000000-0000-0000-0000-000000000001';

-- ── Listing 1: Active House ──────────────────────────────────
insert into public.listings (
  id, seller_id,
  title, description, property_type, status,
  price_cents,
  bedrooms, bathrooms, parking, land_size_m2, building_size_m2, year_built,
  street, suburb, state, postcode, lat, lng,
  package, listed_at, expires_at
) values (
  'b0000000-0000-0000-0000-000000000001',
  'a0000000-0000-0000-0000-000000000001',
  'Federation Charmer with Modern Renovations',
  'A beautifully restored federation home blending period character with contemporary living. The wide hallway, decorative ceilings and original fireplaces have been preserved, while the kitchen, bathrooms and outdoor area have been fully modernised.

The open-plan kitchen and dining flows to a north-facing deck and landscaped garden — perfect for entertaining year-round. The master suite features a walk-in robe and ensuite. Three further bedrooms are serviced by a stylish main bathroom.

Walking distance to the village shops, cafes, primary school and train station. This is an exceptional opportunity in one of the inner west''s most tightly held streets.',
  'House', 'active',
  145000000,  -- $1,450,000
  4, 2.0, 2, 612, 285, 1924,
  '42 Wentworth Street', 'Haberfield', 'NSW', '2045',
  -33.8838, 151.1388,
  'premium',
  now() - interval '14 days',
  now() + interval '76 days'
);

insert into public.listing_features (listing_id, feature) values
  ('b0000000-0000-0000-0000-000000000001', 'Renovated Kitchen'),
  ('b0000000-0000-0000-0000-000000000001', 'Ducted Air Conditioning'),
  ('b0000000-0000-0000-0000-000000000001', 'Original Fireplaces'),
  ('b0000000-0000-0000-0000-000000000001', 'Landscaped Garden'),
  ('b0000000-0000-0000-0000-000000000001', 'Double Lock-Up Garage'),
  ('b0000000-0000-0000-0000-000000000001', 'Solar Panels'),
  ('b0000000-0000-0000-0000-000000000001', 'North-Facing Deck'),
  ('b0000000-0000-0000-0000-000000000001', 'Walk-in Robe');

insert into public.inspection_times (listing_id, starts_at, ends_at) values
  ('b0000000-0000-0000-0000-000000000001',
   date_trunc('week', now()) + interval '5 days 10 hours',
   date_trunc('week', now()) + interval '5 days 10 hours 30 minutes'),
  ('b0000000-0000-0000-0000-000000000001',
   date_trunc('week', now()) + interval '12 days 11 hours',
   date_trunc('week', now()) + interval '12 days 11 hours 30 minutes');

-- ── Listing 2: Draft (seller can see, buyers cannot) ─────────
insert into public.listings (
  id, seller_id,
  title, description, property_type, status,
  price_cents,
  bedrooms, bathrooms, parking, land_size_m2,
  street, suburb, state, postcode,
  package, listed_at
) values (
  'b0000000-0000-0000-0000-000000000002',
  'a0000000-0000-0000-0000-000000000001',
  'Waterfront Apartment — Draft',
  'Draft listing — not yet published.',
  'Apartment', 'draft',
  89500000,  -- $895,000
  2, 2.0, 1, 0,
  '8/12 Harbour View Road', 'Balmain', 'NSW', '2041',
  'basic', null
);
