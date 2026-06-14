/**
 * Listings service — the only file that talks to Supabase for listings.
 * Components always receive the same shape regardless of data source.
 *
 * DB shape  →  component shape
 *   price_cents (bigint, cents)  →  price (number, dollars)
 *   property_type                →  propertyType
 *   land_size_m2                 →  landSize
 *   building_size_m2             →  buildingSize
 *   year_built                   →  yearBuilt
 *   listed_at (timestamptz)      →  listedDate (YYYY-MM-DD string)
 *   listing_images[]             →  images (URL string[])
 *   listing_features[]           →  features (string[])
 *   inspection_times[]           →  inspectionTimes ({date, time}[])
 *   profiles (joined)            →  seller object
 */

import { supabase } from '../lib/supabase';
import {
  properties as staticProperties,
  getRelatedProperties as getStaticRelated,
} from '../data/properties';

// Placeholder shown when a DB listing has no images uploaded yet
const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop';

// ── Helpers ──────────────────────────────────────────────────

function imageUrl(storagePath) {
  // Full URLs (Unsplash, etc.) stored during seeding — use as-is
  if (storagePath.startsWith('http')) return storagePath;
  const { data } = supabase.storage
    .from('listing-images')
    .getPublicUrl(storagePath);
  return data.publicUrl;
}

function formatInspectionTime({ starts_at, ends_at }) {
  const start = new Date(starts_at);
  const end = new Date(ends_at);
  const fmt = (d) =>
    d.toLocaleTimeString('en-AU', { hour: 'numeric', minute: '2-digit', hour12: true });
  return {
    date: start.toISOString().split('T')[0],
    time: `${fmt(start)} - ${fmt(end)}`,
  };
}

/** Convert a raw Supabase listings row into the component-expected shape. */
function normalise(row) {
  const images =
    row.listing_images?.length
      ? [...row.listing_images]
          .sort((a, b) => a.display_order - b.display_order)
          .map((img) => imageUrl(img.storage_path))
      : [FALLBACK_IMAGE];

  const prof = row.profiles ?? {};

  return {
    id: row.id,
    title: row.title,
    address: {
      street: row.street,
      suburb: row.suburb,
      state: row.state,
      postcode: row.postcode,
    },
    price: Math.round((row.price_cents ?? 0) / 100),
    priceDisplay: 'exact',
    propertyType: row.property_type,
    bedrooms: row.bedrooms ?? 0,
    bathrooms: Number(row.bathrooms ?? 0),
    parking: row.parking ?? 0,
    landSize: row.land_size_m2 ?? 0,
    buildingSize: row.building_size_m2 ?? 0,
    yearBuilt: row.year_built ?? 0,
    features: row.listing_features?.map((f) => f.feature) ?? [],
    description: row.description ?? '',
    images,
    seller: {
      id: prof.id ?? '',
      name: prof.full_name ?? 'Private Seller',
      verified: prof.is_verified ?? false,
      responseRate: prof.response_rate ?? 0,
      averageResponseTime: prof.avg_response_time ?? 'N/A',
    },
    status: row.status,
    views: row.views ?? 0,
    saves: 0,
    contactRequests: 0,
    listedDate: row.listed_at
      ? row.listed_at.split('T')[0]
      : new Date().toISOString().split('T')[0],
    inspectionTimes: (row.inspection_times ?? []).map(formatInspectionTime),
  };
}

// Supabase select fragment reused across queries (no inspection_times for list)
const LIST_SELECT = `
  *,
  listing_images ( storage_path, display_order ),
  listing_features ( feature ),
  profiles!seller_id ( id, full_name, is_verified, response_rate, avg_response_time )
`;

const DETAIL_SELECT = `
  *,
  listing_images ( storage_path, display_order ),
  listing_features ( feature ),
  inspection_times ( starts_at, ends_at ),
  profiles!seller_id ( id, full_name, is_verified, response_rate, avg_response_time )
`;

// Seller-dashboard select (includes enquiry count, no inspection_times)
const SELLER_SELECT = `
  id, title, street, suburb, state, postcode, price_cents, status,
  property_type, bedrooms, bathrooms, parking, views, listed_at, created_at,
  listing_images ( storage_path, display_order ),
  contact_requests ( id )
`;

function publishError(stage, error) {
  return { ...error, stage, message: error.message };
}

async function cleanupDraft(listingId, storagePaths = []) {
  if (storagePaths.length > 0) {
    await supabase.storage.from('listing-images').remove(storagePaths);
  }
  await supabase.from('listings').delete().eq('id', listingId);
}

// ── Public API ───────────────────────────────────────────────

/**
 * Fetch all active listings. Falls back to static demo data when the DB
 * has no listings yet, so the UI is never blank during development.
 */
export async function getListings() {
  const { data, error } = await supabase
    .from('listings')
    .select(LIST_SELECT)
    .eq('status', 'active')
    .order('listed_at', { ascending: false });

  if (error) {
    console.error('[listings] getListings:', error.message);
    return staticProperties;
  }

  if (!data || data.length === 0) return staticProperties;

  return data.map(normalise);
}

/**
 * Fetch a single active listing by ID.
 * Static IDs (prop_xxx) bypass the DB immediately.
 * Returns null when not found.
 */
export async function getListingById(id) {
  if (!id) return null;

  // Legacy static IDs skip the round-trip
  if (id.startsWith('prop_')) {
    return staticProperties.find((p) => p.id === id) ?? null;
  }

  const { data, error } = await supabase
    .from('listings')
    .select(DETAIL_SELECT)
    .eq('id', id)
    .eq('status', 'active')
    .maybeSingle();

  if (error) {
    console.error('[listings] getListingById:', error.message);
    return null;
  }

  return data ? normalise(data) : null;
}

/**
 * Fetch all listings that belong to a seller (all statuses).
 * Returns a lightweight shape suitable for the seller dashboard.
 */
export async function getSellerListings(sellerId) {
  const { data, error } = await supabase
    .from('listings')
    .select(SELLER_SELECT)
    .eq('seller_id', sellerId)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('[listings] getSellerListings:', error.message);
    return [];
  }

  return (data ?? []).map((row) => {
    const sorted = [...(row.listing_images ?? [])].sort(
      (a, b) => a.display_order - b.display_order,
    );
    return {
      id: row.id,
      title: row.title,
      address: {
        street: row.street,
        suburb: row.suburb,
        state: row.state,
        postcode: row.postcode,
      },
      price: Math.round((row.price_cents ?? 0) / 100),
      propertyType: row.property_type,
      bedrooms: row.bedrooms ?? 0,
      bathrooms: Number(row.bathrooms ?? 0),
      parking: row.parking ?? 0,
      status: row.status,
      views: row.views ?? 0,
      enquiries: row.contact_requests?.length ?? 0,
      listedDate: row.listed_at ? row.listed_at.split('T')[0] : null,
      thumbnail: sorted.length ? imageUrl(sorted[0].storage_path) : FALLBACK_IMAGE,
    };
  });
}

/**
 * Create a new listing.
 * Flow: insert as draft → upload photos → insert features → activate.
 * Returns { listingId, error }.
 */
export async function createListing(sellerId, formData) {
  // 1. Insert the listing as draft
  const { data: listing, error: listingError } = await supabase
    .from('listings')
    .insert({
      seller_id:        sellerId,
      title:            formData.title,
      property_type:    formData.propertyType,
      status:           'draft',
      price_cents:      Math.round(Number(formData.price) * 100),
      street:           formData.street,
      suburb:           formData.suburb,
      state:            formData.state,
      postcode:         formData.postcode,
      bedrooms:         Number(formData.bedrooms),
      bathrooms:        Number(formData.bathrooms),
      parking:          Number(formData.parking),
      land_size_m2:     formData.landSize   ? Number(formData.landSize)   : null,
      building_size_m2: formData.buildingSize ? Number(formData.buildingSize) : null,
      year_built:       formData.yearBuilt  ? Number(formData.yearBuilt)  : null,
      description:      formData.description,
      package:          formData.package,
    })
    .select('id')
    .single();

  if (listingError) {
    console.error('[listings] createListing insert:', listingError.message);
    return { listingId: null, error: publishError('listing', listingError) };
  }

  const listingId = listing.id;

  // 2. Upload photos to Supabase Storage
  const uploadResults = await Promise.all(
    (formData.photos ?? []).map(async (file, i) => {
      const ext = file.name.split('.').pop().toLowerCase();
      const path = `${listingId}/${i}_${Date.now()}.${ext}`;
      const { error: uploadError } = await supabase.storage
        .from('listing-images')
        .upload(path, file, { cacheControl: '3600', upsert: false });

      if (uploadError) {
        console.error('[listings] photo upload:', uploadError.message);
        return { path, error: uploadError };
      }
      return { path, order: i, error: null };
    }),
  );

  const uploadedPaths = uploadResults.filter(({ error }) => !error).map(({ path }) => path);
  const failedUpload = uploadResults.find(({ error }) => error);

  if (failedUpload) {
    await cleanupDraft(listingId, uploadedPaths);
    return { listingId: null, error: publishError('photos', failedUpload.error) };
  }

  if (uploadResults.length > 0) {
    const { error: imagesError } = await supabase.from('listing_images').insert(
      uploadResults.map(({ path, order }) => ({
        listing_id:    listingId,
        storage_path:  path,
        display_order: order,
      })),
    );

    if (imagesError) {
      console.error('[listings] image records insert:', imagesError.message);
      await cleanupDraft(listingId, uploadedPaths);
      return { listingId: null, error: publishError('photos', imagesError) };
    }
  }

  // 3. Insert features
  if ((formData.features ?? []).length > 0) {
    const { error: featuresError } = await supabase.from('listing_features').insert(
      formData.features.map((f) => ({ listing_id: listingId, feature: f })),
    );

    if (featuresError) {
      console.error('[listings] features insert:', featuresError.message);
      await cleanupDraft(listingId, uploadedPaths);
      return { listingId: null, error: publishError('features', featuresError) };
    }
  }

  // 4. Activate the listing
  const { error: activateError } = await supabase
    .from('listings')
    .update({ status: 'active', listed_at: new Date().toISOString() })
    .eq('id', listingId);

  if (activateError) {
    console.error('[listings] createListing activate:', activateError.message);
    await cleanupDraft(listingId, uploadedPaths);
    return { listingId: null, error: publishError('publish', activateError) };
  }

  return { listingId, error: null };
}

/**
 * Withdraw (soft-delete) a listing.
 */
export async function withdrawListing(listingId) {
  const { error } = await supabase
    .from('listings')
    .update({ status: 'withdrawn' })
    .eq('id', listingId);
  return { error };
}

/**
 * Fetch up to `count` related listings (same property type, excluding source).
 * Falls back to static related properties for static IDs.
 */
export async function getRelatedListings(id, count = 3) {
  if (!id) return [];

  if (id.startsWith('prop_')) {
    return getStaticRelated(id, count);
  }

  const source = await getListingById(id);
  if (!source) return [];

  const { data, error } = await supabase
    .from('listings')
    .select(LIST_SELECT)
    .eq('status', 'active')
    .eq('property_type', source.propertyType)
    .neq('id', id)
    .limit(count);

  if (error || !data || data.length === 0) return [];

  return data.map(normalise);
}
