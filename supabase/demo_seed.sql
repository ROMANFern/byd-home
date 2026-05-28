-- ============================================================
-- BYD Home — Demo Data Seed
-- Run once in: Supabase dashboard → SQL Editor → New query
--
-- Creates 3 demo seller accounts and inserts all 12 showcase
-- listings with features and images. Safe to re-run (idempotent).
-- ============================================================

begin;

-- ── Demo seller auth accounts ────────────────────────────────

insert into auth.users (
  id, email, encrypted_password, email_confirmed_at,
  raw_user_meta_data, created_at, updated_at, aud, role
) values
  (
    'c0000000-0000-0000-0000-000000000001',
    'james.mitchell@demo.bydhome.com.au',
    crypt('demo-seller-1', gen_salt('bf')),
    now(), '{"full_name":"James Mitchell"}'::jsonb,
    now(), now(), 'authenticated', 'authenticated'
  ),
  (
    'c0000000-0000-0000-0000-000000000002',
    'sarah.chen@demo.bydhome.com.au',
    crypt('demo-seller-2', gen_salt('bf')),
    now(), '{"full_name":"Sarah Chen"}'::jsonb,
    now(), now(), 'authenticated', 'authenticated'
  ),
  (
    'c0000000-0000-0000-0000-000000000003',
    'david.thompson@demo.bydhome.com.au',
    crypt('demo-seller-3', gen_salt('bf')),
    now(), '{"full_name":"David Thompson"}'::jsonb,
    now(), now(), 'authenticated', 'authenticated'
  )
on conflict (id) do nothing;

-- Update profiles (trigger already created the rows)
update public.profiles set
  full_name = 'James Mitchell', is_verified = true,
  response_rate = 98, avg_response_time = 'Within 1 hour'
where id = 'c0000000-0000-0000-0000-000000000001';

update public.profiles set
  full_name = 'Sarah Chen', is_verified = true,
  response_rate = 95, avg_response_time = 'Within 2 hours'
where id = 'c0000000-0000-0000-0000-000000000002';

update public.profiles set
  full_name = 'David Thompson', is_verified = true,
  response_rate = 92, avg_response_time = 'Within 3 hours'
where id = 'c0000000-0000-0000-0000-000000000003';


-- ── Listings ─────────────────────────────────────────────────

insert into public.listings (
  id, seller_id,
  title, description, property_type, status,
  price_cents, bedrooms, bathrooms, parking,
  land_size_m2, building_size_m2, year_built,
  street, suburb, state, postcode, lat, lng,
  views, package, listed_at, expires_at
) values

-- 001 ── Stunning Harbour View Family Home
( 'd0000000-0000-0000-0000-000000000001', 'c0000000-0000-0000-0000-000000000001',
  'Stunning Harbour View Family Home',
  'This magnificent family home offers breathtaking harbour views from multiple living areas. Featuring a recently renovated gourmet kitchen, four generous bedrooms including a luxurious master suite, and seamless indoor-outdoor living. The sparkling pool and entertainment terrace are perfect for family gatherings.',
  'House', 'active', 285000000, 4, 3.0, 2, 680, 280, 2005,
  '42 Military Road', 'Mosman', 'NSW', '2088', -33.8269, 151.2466,
  542, 'premium', '2026-04-15', '2026-07-14' ),

-- 002 ── Modern Penthouse in Heart of CBD
( 'd0000000-0000-0000-0000-000000000002', 'c0000000-0000-0000-0000-000000000002',
  'Modern Penthouse in Heart of CBD',
  'Luxurious penthouse apartment with panoramic city views. This stunning three-bedroom residence features floor-to-ceiling windows, a state-of-the-art kitchen with premium European appliances, and a private rooftop terrace. Building amenities include 24-hour concierge, gym, pool, and resident lounge.',
  'Apartment', 'active', 195000000, 3, 2.0, 2, null, 175, 2020,
  'Level 42, 200 Spencer St', 'Melbourne', 'VIC', '3000', -37.8197, 144.9520,
  421, 'premium', '2026-04-20', '2026-07-19' ),

-- 003 ── Charming Queenslander with Pool
( 'd0000000-0000-0000-0000-000000000003', 'c0000000-0000-0000-0000-000000000003',
  'Charming Queenslander with Pool',
  'Beautifully restored Queenslander home combining heritage charm with modern luxury. The wide verandas, VJ walls, and polished timber floors are complemented by a stunning contemporary kitchen and bathrooms. The resort-style pool and tropical gardens create a private oasis.',
  'House', 'active', 135000000, 3, 2.0, 1, 405, 165, 1920,
  '15 Latrobe Terrace', 'Paddington', 'QLD', '4064', -27.4583, 153.0177,
  289, 'premium', '2026-04-25', '2026-07-24' ),

-- 004 ── Beachside Apartment with Ocean Views
( 'd0000000-0000-0000-0000-000000000004', 'c0000000-0000-0000-0000-000000000002',
  'Beachside Apartment with Ocean Views',
  'Wake up to stunning ocean views in this modern beachside apartment. Open-plan living flows to a generous balcony overlooking the Pacific Ocean. Resort-style amenities include pool, BBQ terrace, and direct beach access.',
  'Apartment', 'active', 89500000, 2, 2.0, 1, null, 95, 2018,
  'Unit 8, 55 The Esplanade', 'Burleigh Heads', 'QLD', '4220', -28.0920, 153.4560,
  678, 'premium', '2026-04-10', '2026-07-09' ),

-- 005 ── Executive Townhouse in Prestigious Estate
( 'd0000000-0000-0000-0000-000000000005', 'c0000000-0000-0000-0000-000000000003',
  'Executive Townhouse in Prestigious Estate',
  'This impressive double-storey townhouse offers the space of a home with low-maintenance living. Four bedrooms all with built-ins, master with walk-in robe and ensuite. Open-plan living and dining opens to a private courtyard garden.',
  'Townhouse', 'active', 118000000, 4, 3.0, 2, 280, 210, 2019,
  '12 Parkview Circuit', 'Bella Vista', 'NSW', '2153', -33.7427, 150.9543,
  312, 'premium', '2026-05-01', '2026-07-30' ),

-- 006 ── Luxury Waterfront Estate
( 'd0000000-0000-0000-0000-000000000006', 'c0000000-0000-0000-0000-000000000001',
  'Luxury Waterfront Estate',
  'An exceptional waterfront residence that defines luxury living. Five bedrooms, four bathrooms, a home theatre, wine cellar, and resort-style pool with cabana. Smart home automation throughout.',
  'House', 'active', 420000000, 5, 4.0, 3, 850, 420, 2015,
  '8 Harbourside Drive', 'Brighton', 'VIC', '3186', -37.9060, 145.0010,
  892, 'professional', '2026-04-05', '2026-07-04' ),

-- 007 ── Renovated Unit — First Home Buyer Special
( 'd0000000-0000-0000-0000-000000000007', 'c0000000-0000-0000-0000-000000000002',
  'Renovated Unit — First Home Buyer Special',
  'Perfectly positioned freshly renovated apartment ideal for first home buyers or investors. New kitchen with stone benchtops, updated bathroom, fresh paint and new flooring throughout.',
  'Apartment', 'active', 48500000, 2, 1.0, 1, null, 72, 2001,
  'Unit 3, 28 Railway Parade', 'Westmead', 'NSW', '2145', -33.8080, 150.9880,
  445, 'basic', '2026-05-05', '2026-08-03' ),

-- 008 ── Spacious Family Home on Quiet Street
( 'd0000000-0000-0000-0000-000000000008', 'c0000000-0000-0000-0000-000000000003',
  'Spacious Family Home on Quiet Street',
  'Set on a generous 607sqm block in a quiet, family-friendly cul-de-sac. Four bedrooms, two modern bathrooms, and multiple living areas. The covered deck overlooks a lush tropical garden.',
  'House', 'active', 105000000, 4, 2.0, 2, 607, 195, 1985,
  '67 Banksia Avenue', 'Ashgrove', 'QLD', '4060', -27.4370, 152.9930,
  198, 'basic', '2026-05-10', '2026-08-08' ),

-- 009 ── Designer Apartment in Trendy Inner West
( 'd0000000-0000-0000-0000-000000000009', 'c0000000-0000-0000-0000-000000000002',
  'Designer Apartment in Trendy Inner West',
  'Stylish near-new apartment in the heart of Marrickville''s thriving cultural precinct. Premium finishes including timber flooring, stone benchtops, and matte-black tapware.',
  'Apartment', 'active', 72000000, 2, 1.0, 1, null, 82, 2022,
  'Unit 12, 88 Illawarra Rd', 'Marrickville', 'NSW', '2204', -33.9110, 151.1580,
  367, 'basic', '2026-05-03', '2026-08-01' ),

-- 010 ── Rural Retreat on 5 Acres
( 'd0000000-0000-0000-0000-000000000010', 'c0000000-0000-0000-0000-000000000003',
  'Rural Retreat on 5 Acres',
  'Escape to this stunning country retreat set on five picturesque acres. Contemporary home features three spacious bedrooms, a cosy fireplace, and expansive windows framing serene garden views.',
  'Rural', 'active', 98000000, 3, 2.0, 4, 20234, 180, 2010,
  'Lot 12 Glenbrook Road', 'Daylesford', 'VIC', '3460', -37.3530, 144.1430,
  256, 'basic', '2026-04-28', '2026-07-27' ),

-- 011 ── Prime Development Site — DA Approved
( 'd0000000-0000-0000-0000-000000000011', 'c0000000-0000-0000-0000-000000000001',
  'Prime Development Site — DA Approved',
  'Exceptional development opportunity with DA approval for a 24-unit residential complex. 1,200sqm corner block zoned R4 High Density Residential, 800m from Parramatta CBD.',
  'Land', 'active', 350000000, 0, 0.0, 0, 1200, null, null,
  '145 Victoria Road', 'Parramatta', 'NSW', '2150', -33.8150, 151.0050,
  534, 'professional', '2026-04-18', '2026-07-17' ),

-- 012 ── Elegant Victorian Terrace
( 'd0000000-0000-0000-0000-000000000012', 'c0000000-0000-0000-0000-000000000003',
  'Elegant Victorian Terrace',
  'Meticulously renovated Victorian terrace on one of Paddington''s most coveted streets. Original ironwork façade and tessellated tile entry open to soaring ceilings, ornate fireplaces, and polished floorboards.',
  'Townhouse', 'active', 210000000, 3, 2.0, 0, 155, 140, 1890,
  '18 Liverpool Street', 'Paddington', 'NSW', '2021', -33.8838, 151.2255,
  478, 'premium', '2026-05-08', '2026-08-06' )

on conflict (id) do nothing;


-- ── Features ─────────────────────────────────────────────────

insert into public.listing_features (listing_id, feature) values
  -- 001
  ('d0000000-0000-0000-0000-000000000001', 'Pool'),
  ('d0000000-0000-0000-0000-000000000001', 'Air Conditioning'),
  ('d0000000-0000-0000-0000-000000000001', 'Heating'),
  ('d0000000-0000-0000-0000-000000000001', 'Dishwasher'),
  ('d0000000-0000-0000-0000-000000000001', 'Balcony'),
  ('d0000000-0000-0000-0000-000000000001', 'Garage'),
  ('d0000000-0000-0000-0000-000000000001', 'Solar Panels'),
  -- 002
  ('d0000000-0000-0000-0000-000000000002', 'Air Conditioning'),
  ('d0000000-0000-0000-0000-000000000002', 'Heating'),
  ('d0000000-0000-0000-0000-000000000002', 'Dishwasher'),
  ('d0000000-0000-0000-0000-000000000002', 'Balcony'),
  ('d0000000-0000-0000-0000-000000000002', 'Gym'),
  ('d0000000-0000-0000-0000-000000000002', 'Concierge'),
  -- 003
  ('d0000000-0000-0000-0000-000000000003', 'Pool'),
  ('d0000000-0000-0000-0000-000000000003', 'Air Conditioning'),
  ('d0000000-0000-0000-0000-000000000003', 'Polished Floors'),
  ('d0000000-0000-0000-0000-000000000003', 'Veranda'),
  ('d0000000-0000-0000-0000-000000000003', 'Outdoor Entertainment'),
  -- 004
  ('d0000000-0000-0000-0000-000000000004', 'Air Conditioning'),
  ('d0000000-0000-0000-0000-000000000004', 'Balcony'),
  ('d0000000-0000-0000-0000-000000000004', 'Ocean Views'),
  ('d0000000-0000-0000-0000-000000000004', 'Pool'),
  ('d0000000-0000-0000-0000-000000000004', 'BBQ Area'),
  -- 005
  ('d0000000-0000-0000-0000-000000000005', 'Air Conditioning'),
  ('d0000000-0000-0000-0000-000000000005', 'Heating'),
  ('d0000000-0000-0000-0000-000000000005', 'Dishwasher'),
  ('d0000000-0000-0000-0000-000000000005', 'Garage'),
  ('d0000000-0000-0000-0000-000000000005', 'Ensuite'),
  ('d0000000-0000-0000-0000-000000000005', 'Study'),
  -- 006
  ('d0000000-0000-0000-0000-000000000006', 'Pool'),
  ('d0000000-0000-0000-0000-000000000006', 'Air Conditioning'),
  ('d0000000-0000-0000-0000-000000000006', 'Heating'),
  ('d0000000-0000-0000-0000-000000000006', 'Home Theatre'),
  ('d0000000-0000-0000-0000-000000000006', 'Wine Cellar'),
  ('d0000000-0000-0000-0000-000000000006', 'Garage'),
  ('d0000000-0000-0000-0000-000000000006', 'Smart Home'),
  -- 007
  ('d0000000-0000-0000-0000-000000000007', 'Air Conditioning'),
  ('d0000000-0000-0000-0000-000000000007', 'Built-in Wardrobes'),
  ('d0000000-0000-0000-0000-000000000007', 'Internal Laundry'),
  ('d0000000-0000-0000-0000-000000000007', 'Balcony'),
  -- 008
  ('d0000000-0000-0000-0000-000000000008', 'Air Conditioning'),
  ('d0000000-0000-0000-0000-000000000008', 'Dishwasher'),
  ('d0000000-0000-0000-0000-000000000008', 'Shed'),
  ('d0000000-0000-0000-0000-000000000008', 'Garden'),
  ('d0000000-0000-0000-0000-000000000008', 'Outdoor Entertainment'),
  ('d0000000-0000-0000-0000-000000000008', 'Deck'),
  -- 009
  ('d0000000-0000-0000-0000-000000000009', 'Air Conditioning'),
  ('d0000000-0000-0000-0000-000000000009', 'Balcony'),
  ('d0000000-0000-0000-0000-000000000009', 'Built-in Wardrobes'),
  ('d0000000-0000-0000-0000-000000000009', 'Dishwasher'),
  ('d0000000-0000-0000-0000-000000000009', 'Intercom'),
  -- 010
  ('d0000000-0000-0000-0000-000000000010', 'Fireplace'),
  ('d0000000-0000-0000-0000-000000000010', 'Heating'),
  ('d0000000-0000-0000-0000-000000000010', 'Shed'),
  ('d0000000-0000-0000-0000-000000000010', 'Dam'),
  ('d0000000-0000-0000-0000-000000000010', 'Solar Panels'),
  ('d0000000-0000-0000-0000-000000000010', 'Vegetable Garden'),
  -- 011
  ('d0000000-0000-0000-0000-000000000011', 'DA Approved'),
  ('d0000000-0000-0000-0000-000000000011', 'Corner Block'),
  ('d0000000-0000-0000-0000-000000000011', 'R4 Zoning'),
  ('d0000000-0000-0000-0000-000000000011', 'Close to Transport'),
  -- 012
  ('d0000000-0000-0000-0000-000000000012', 'Fireplace'),
  ('d0000000-0000-0000-0000-000000000012', 'Polished Floors'),
  ('d0000000-0000-0000-0000-000000000012', 'Courtyard'),
  ('d0000000-0000-0000-0000-000000000012', 'Skylight'),
  ('d0000000-0000-0000-0000-000000000012', 'Original Features')
on conflict (listing_id, feature) do nothing;


-- ── Images ───────────────────────────────────────────────────
-- storage_path holds Unsplash URLs for demo purposes.
-- When real images are uploaded to Supabase Storage, update
-- these rows with the actual storage paths.

insert into public.listing_images (listing_id, storage_path, display_order) values
  -- 001
  ('d0000000-0000-0000-0000-000000000001', 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop', 0),
  ('d0000000-0000-0000-0000-000000000001', 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop', 1),
  ('d0000000-0000-0000-0000-000000000001', 'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=800&h=600&fit=crop', 2),
  ('d0000000-0000-0000-0000-000000000001', 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop', 3),
  -- 002
  ('d0000000-0000-0000-0000-000000000002', 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop', 0),
  ('d0000000-0000-0000-0000-000000000002', 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop', 1),
  ('d0000000-0000-0000-0000-000000000002', 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop', 2),
  ('d0000000-0000-0000-0000-000000000002', 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop', 3),
  -- 003
  ('d0000000-0000-0000-0000-000000000003', 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&h=600&fit=crop', 0),
  ('d0000000-0000-0000-0000-000000000003', 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&h=600&fit=crop', 1),
  ('d0000000-0000-0000-0000-000000000003', 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&h=600&fit=crop', 2),
  ('d0000000-0000-0000-0000-000000000003', 'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=800&h=600&fit=crop', 3),
  -- 004
  ('d0000000-0000-0000-0000-000000000004', 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop', 0),
  ('d0000000-0000-0000-0000-000000000004', 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&h=600&fit=crop', 1),
  ('d0000000-0000-0000-0000-000000000004', 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop', 2),
  ('d0000000-0000-0000-0000-000000000004', 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop', 3),
  -- 005
  ('d0000000-0000-0000-0000-000000000005', 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&h=600&fit=crop', 0),
  ('d0000000-0000-0000-0000-000000000005', 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&h=600&fit=crop', 1),
  ('d0000000-0000-0000-0000-000000000005', 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&h=600&fit=crop', 2),
  ('d0000000-0000-0000-0000-000000000005', 'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=800&h=600&fit=crop', 3),
  -- 006
  ('d0000000-0000-0000-0000-000000000006', 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop', 0),
  ('d0000000-0000-0000-0000-000000000006', 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop', 1),
  ('d0000000-0000-0000-0000-000000000006', 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop', 2),
  ('d0000000-0000-0000-0000-000000000006', 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&h=600&fit=crop', 3),
  -- 007
  ('d0000000-0000-0000-0000-000000000007', 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop', 0),
  ('d0000000-0000-0000-0000-000000000007', 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop', 1),
  ('d0000000-0000-0000-0000-000000000007', 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&h=600&fit=crop', 2),
  ('d0000000-0000-0000-0000-000000000007', 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&h=600&fit=crop', 3),
  -- 008
  ('d0000000-0000-0000-0000-000000000008', 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&h=600&fit=crop', 0),
  ('d0000000-0000-0000-0000-000000000008', 'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=800&h=600&fit=crop', 1),
  ('d0000000-0000-0000-0000-000000000008', 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop', 2),
  ('d0000000-0000-0000-0000-000000000008', 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&h=600&fit=crop', 3),
  -- 009
  ('d0000000-0000-0000-0000-000000000009', 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop', 0),
  ('d0000000-0000-0000-0000-000000000009', 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop', 1),
  ('d0000000-0000-0000-0000-000000000009', 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&h=600&fit=crop', 2),
  ('d0000000-0000-0000-0000-000000000009', 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop', 3),
  -- 010
  ('d0000000-0000-0000-0000-000000000010', 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop', 0),
  ('d0000000-0000-0000-0000-000000000010', 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop', 1),
  ('d0000000-0000-0000-0000-000000000010', 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&h=600&fit=crop', 2),
  ('d0000000-0000-0000-0000-000000000010', 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&h=600&fit=crop', 3),
  -- 011 (land — 2 images only)
  ('d0000000-0000-0000-0000-000000000011', 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&h=600&fit=crop', 0),
  ('d0000000-0000-0000-0000-000000000011', 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=800&h=600&fit=crop', 1),
  -- 012
  ('d0000000-0000-0000-0000-000000000012', 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&h=600&fit=crop', 0),
  ('d0000000-0000-0000-0000-000000000012', 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&h=600&fit=crop', 1),
  ('d0000000-0000-0000-0000-000000000012', 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&h=600&fit=crop', 2),
  ('d0000000-0000-0000-0000-000000000012', 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&h=600&fit=crop', 3)
on conflict (listing_id, display_order) do nothing;


-- ── Inspection times (future-dated from today) ───────────────

insert into public.inspection_times (listing_id, starts_at, ends_at) values
  ('d0000000-0000-0000-0000-000000000001', now() + interval '3 days 10 hours',  now() + interval '3 days 10 hours 30 minutes'),
  ('d0000000-0000-0000-0000-000000000001', now() + interval '10 days 10 hours', now() + interval '10 days 10 hours 30 minutes'),
  ('d0000000-0000-0000-0000-000000000002', now() + interval '4 days 11 hours',  now() + interval '4 days 12 hours'),
  ('d0000000-0000-0000-0000-000000000003', now() + interval '2 days 9 hours',   now() + interval '2 days 10 hours'),
  ('d0000000-0000-0000-0000-000000000004', now() + interval '5 days 10 hours',  now() + interval '5 days 11 hours'),
  ('d0000000-0000-0000-0000-000000000005', now() + interval '3 days 13 hours',  now() + interval '3 days 14 hours'),
  ('d0000000-0000-0000-0000-000000000006', now() + interval '6 days 11 hours',  now() + interval '6 days 12 hours'),
  ('d0000000-0000-0000-0000-000000000008', now() + interval '4 days 10 hours',  now() + interval '4 days 10 hours 30 minutes'),
  ('d0000000-0000-0000-0000-000000000012', now() + interval '2 days 11 hours',  now() + interval '2 days 11 hours 45 minutes');

commit;
