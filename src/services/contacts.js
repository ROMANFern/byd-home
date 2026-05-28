/**
 * Contact requests service.
 * Handles inserting a contact_request row when a buyer reaches out to a seller.
 */

import { supabase } from '../lib/supabase';
import { PAYMENTS_ENABLED } from '../lib/flags';

/**
 * Create a contact request for a listing, optionally with an initial message.
 *
 * In free mode  → status is set to 'paid' immediately (no payment required),
 *                 and the initial message (if any) is stored straight away.
 * In paid mode  → status is 'pending_payment'; Stripe webhook upgrades it later.
 *
 * Returns { data, error }. error.code === '23505' means the buyer already
 * has an active request for this listing (unique constraint).
 */
export async function createContactRequest(listingId, buyerId, message = '') {
  const now = new Date().toISOString();
  const status = PAYMENTS_ENABLED ? 'pending_payment' : 'paid';

  const { data, error } = await supabase
    .from('contact_requests')
    .insert({
      listing_id:   listingId,
      buyer_id:     buyerId,
      status,
      amount_cents: PAYMENTS_ENABLED ? 4995 : 0,
      paid_at:      PAYMENTS_ENABLED ? null : now,
    })
    .select('id')
    .single();

  if (error) return { data, error };

  // In free mode (status = 'paid'), store the initial message immediately.
  // In paid mode, the message is stored after payment confirmation.
  if (message.trim() && status === 'paid' && data?.id) {
    const { error: msgError } = await supabase.from('messages').insert({
      contact_request_id: data.id,
      sender_id:          buyerId,
      content:            message.trim(),
    });
    if (msgError) {
      console.warn('[contacts] initial message insert failed:', msgError.message);
    }
  }

  return { data, error: null };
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

/**
 * Fetch all paid contact requests for the current seller's listings.
 * RLS ensures sellers only see requests for listings they own.
 */
export async function getSellerEnquiries() {
  const { data, error } = await supabase
    .from('contact_requests')
    .select(`
      id,
      created_at,
      status,
      listing:listings!listing_id ( id, title, suburb, street ),
      buyer:profiles!buyer_id ( id, full_name )
    `)
    .eq('status', 'paid')
    .order('created_at', { ascending: false })
    .limit(50);

  if (error) {
    console.error('[contacts] getSellerEnquiries:', error.message);
    return [];
  }

  return data ?? [];
}
