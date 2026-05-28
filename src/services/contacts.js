/**
 * Contact requests service.
 * Handles inserting a contact_request row when a buyer reaches out to a seller.
 */

import { supabase } from '../lib/supabase';
import { PAYMENTS_ENABLED } from '../lib/flags';

/**
 * Create a contact request for a listing.
 *
 * In free mode  → status is set to 'paid' immediately (no payment required).
 * In paid mode  → status is 'pending_payment'; Stripe webhook upgrades it later.
 *
 * Returns { data, error }. error.code === '23505' means the buyer already
 * has an active request for this listing (unique constraint).
 */
export async function createContactRequest(listingId, buyerId) {
  const now = new Date().toISOString();

  const { data, error } = await supabase
    .from('contact_requests')
    .insert({
      listing_id:   listingId,
      buyer_id:     buyerId,
      status:       PAYMENTS_ENABLED ? 'pending_payment' : 'paid',
      amount_cents: PAYMENTS_ENABLED ? 4995 : 0,
      paid_at:      PAYMENTS_ENABLED ? null : now,
    })
    .select('id')
    .single();

  return { data, error };
}

/**
 * Check whether the current user has already paid to contact a listing.
 * Returns true / false.
 */
export async function hasActiveContact(listingId, buyerId) {
  const { data } = await supabase
    .from('contact_requests')
    .select('id')
    .eq('listing_id', listingId)
    .eq('buyer_id', buyerId)
    .eq('status', 'paid')
    .maybeSingle();

  return !!data;
}
