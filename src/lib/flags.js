/**
 * Feature flags — single source of truth.
 *
 * To enable payments (Stripe contact fee + listing packages):
 *   Set VITE_PAYMENTS_ENABLED=true in your .env.local and redeploy.
 *
 * Everything that changes behaviour based on this flag imports from here —
 * never read import.meta.env directly in components.
 */

export const PAYMENTS_ENABLED = import.meta.env.VITE_PAYMENTS_ENABLED === 'true';
