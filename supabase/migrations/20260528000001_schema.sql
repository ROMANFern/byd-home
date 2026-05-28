-- ============================================================
-- BYD Home — Database Schema
-- Migration: 20260528000001_schema.sql
-- ============================================================

-- Enable UUID generation
create extension if not exists "pgcrypto";

-- ============================================================
-- PROFILES
-- One row per auth.users record. Created automatically via
-- a trigger when a user signs up.
-- ============================================================
create table public.profiles (
  id               uuid primary key references auth.users(id) on delete cascade,
  full_name        text,
  phone            text,
  avatar_url       text,                       -- Supabase Storage path
  is_verified      boolean not null default false,
  response_rate    smallint check (response_rate between 0 and 100),
  avg_response_time text,                      -- e.g. "Within 2 hours"
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

comment on table public.profiles is
  'Public profile data for every registered user (buyer or seller).';

-- Keep updated_at current automatically
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_updated_at
  before update on public.profiles
  for each row execute procedure public.set_updated_at();

-- Auto-create a profile row when a new auth user is inserted
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.profiles (id, full_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', '')
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();


-- ============================================================
-- LISTINGS
-- Core property listing entity.
-- ============================================================
create type public.listing_status as enum ('draft', 'active', 'sold', 'withdrawn');
create type public.listing_package as enum ('basic', 'premium', 'professional');
create type public.property_type as enum (
  'House', 'Apartment', 'Townhouse', 'Villa', 'Land',
  'Rural', 'Commercial', 'Other'
);

create table public.listings (
  id                  uuid primary key default gen_random_uuid(),
  seller_id           uuid not null references public.profiles(id) on delete cascade,

  -- Core details
  title               text not null,
  description         text,
  property_type       public.property_type not null default 'House',
  status              public.listing_status not null default 'draft',

  -- Price stored in cents to avoid floating-point issues
  price_cents         bigint not null check (price_cents > 0),

  -- Property specs
  bedrooms            smallint not null default 0 check (bedrooms >= 0),
  bathrooms           numeric(3,1) not null default 0 check (bathrooms >= 0),
  parking             smallint not null default 0 check (parking >= 0),
  land_size_m2        integer check (land_size_m2 > 0),
  building_size_m2    integer check (building_size_m2 > 0),
  year_built          smallint check (year_built between 1800 and 2100),

  -- Address
  street              text not null,
  suburb              text not null,
  state               text not null,
  postcode            text not null,
  lat                 double precision,
  lng                 double precision,

  -- Meta
  views               integer not null default 0,
  package             public.listing_package not null default 'basic',
  listed_at           timestamptz,             -- null while draft
  expires_at          timestamptz,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

comment on table public.listings is
  'One row per property listing. price_cents is in Australian cents.';
comment on column public.listings.price_cents is
  'Price in cents, e.g. 85000000 = $850,000.';

create trigger listings_updated_at
  before update on public.listings
  for each row execute procedure public.set_updated_at();

-- Increment view count safely (called from the edge function / client)
create or replace function public.increment_listing_views(listing_id uuid)
returns void language sql security definer as $$
  update public.listings
  set views = views + 1
  where id = listing_id and status = 'active';
$$;


-- ============================================================
-- LISTING IMAGES
-- Ordered image references stored in Supabase Storage.
-- ============================================================
create table public.listing_images (
  id             uuid primary key default gen_random_uuid(),
  listing_id     uuid not null references public.listings(id) on delete cascade,
  storage_path   text not null,               -- e.g. listings/<listing_id>/01.webp
  display_order  smallint not null default 0, -- 0 = hero / cover image
  created_at     timestamptz not null default now(),

  unique (listing_id, display_order)
);

comment on table public.listing_images is
  'Ordered image references for a listing. display_order 0 is the hero image.';

create index idx_listing_images_listing on public.listing_images(listing_id, display_order);


-- ============================================================
-- LISTING FEATURES
-- Flat tag list — "Pool", "Solar Panels", "Air Conditioning" …
-- ============================================================
create table public.listing_features (
  listing_id  uuid not null references public.listings(id) on delete cascade,
  feature     text not null,
  primary key (listing_id, feature)
);

comment on table public.listing_features is
  'Amenity / feature tags attached to a listing (e.g. Pool, Solar, EV Charger).';


-- ============================================================
-- INSPECTION TIMES
-- Open-home / private inspection schedule.
-- ============================================================
create table public.inspection_times (
  id          uuid primary key default gen_random_uuid(),
  listing_id  uuid not null references public.listings(id) on delete cascade,
  starts_at   timestamptz not null,
  ends_at     timestamptz not null,
  check (ends_at > starts_at)
);

comment on table public.inspection_times is
  'Scheduled inspection windows for a listing.';

create index idx_inspection_times_listing on public.inspection_times(listing_id, starts_at);


-- ============================================================
-- SAVED LISTINGS
-- Buyer wishlist / heart saves.
-- ============================================================
create table public.saved_listings (
  user_id     uuid not null references public.profiles(id) on delete cascade,
  listing_id  uuid not null references public.listings(id) on delete cascade,
  saved_at    timestamptz not null default now(),
  primary key (user_id, listing_id)
);

comment on table public.saved_listings is
  'Buyer-saved (hearted) listings.';

create index idx_saved_listings_user on public.saved_listings(user_id);


-- ============================================================
-- CONTACT REQUESTS
-- Created when a buyer clicks "Contact Seller". The Stripe
-- payment intent is attached here. Seller contact details
-- are only readable once status = 'paid'.
-- ============================================================
create type public.contact_request_status as enum (
  'pending_payment', 'paid', 'refunded', 'expired'
);

create table public.contact_requests (
  id                       uuid primary key default gen_random_uuid(),
  listing_id               uuid not null references public.listings(id) on delete cascade,
  buyer_id                 uuid not null references public.profiles(id) on delete cascade,
  status                   public.contact_request_status not null default 'pending_payment',
  stripe_payment_intent_id text,
  amount_cents             integer not null default 4995,  -- $49.95
  paid_at                  timestamptz,
  -- Seller must respond within 7 days or buyer gets a refund
  seller_deadline          timestamptz,
  created_at               timestamptz not null default now(),
  updated_at               timestamptz not null default now(),

  unique (listing_id, buyer_id)  -- one active request per buyer per listing
);

comment on table public.contact_requests is
  'Tracks buyer payment ($49.95) to unlock seller contact details.';
comment on column public.contact_requests.seller_deadline is
  'Set by trigger to paid_at + 7 days. Seller must respond before this or a refund is triggered.';

-- Auto-set seller_deadline = paid_at + 7 days whenever paid_at is written
create or replace function public.set_seller_deadline()
returns trigger language plpgsql as $$
begin
  if new.paid_at is not null then
    new.seller_deadline = new.paid_at + interval '7 days';
  end if;
  return new;
end;
$$;

create trigger contact_requests_seller_deadline
  before insert or update of paid_at on public.contact_requests
  for each row execute procedure public.set_seller_deadline();

create trigger contact_requests_updated_at
  before update on public.contact_requests
  for each row execute procedure public.set_updated_at();

create index idx_contact_requests_buyer   on public.contact_requests(buyer_id);
create index idx_contact_requests_listing on public.contact_requests(listing_id);


-- ============================================================
-- MESSAGES
-- In-platform messaging, gated behind a paid contact request.
-- ============================================================
create table public.messages (
  id                   uuid primary key default gen_random_uuid(),
  contact_request_id   uuid not null references public.contact_requests(id) on delete cascade,
  sender_id            uuid not null references public.profiles(id) on delete cascade,
  body                 text not null check (char_length(body) > 0),
  sent_at              timestamptz not null default now()
);

comment on table public.messages is
  'Messages between a buyer and seller, locked behind a paid contact request.';

create index idx_messages_contact_request on public.messages(contact_request_id, sent_at);
