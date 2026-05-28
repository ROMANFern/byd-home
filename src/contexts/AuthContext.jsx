import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';

const AuthContext = createContext(null);

// UUID v4 pattern — only real DB listings can be persisted in saved_listings
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  // Auth modal — state lives here so any component can trigger it
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authModalTab, setAuthModalTab] = useState('signin');

  // Saved listing IDs (Set of UUIDs, synced from DB)
  const [savedIds, setSavedIds] = useState(new Set());

  // ── Bootstrap session ──────────────────────────────────────
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setIsAuthLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => setUser(session?.user ?? null),
    );

    return () => subscription.unsubscribe();
  }, []);

  // ── Sync saved listings whenever user changes ──────────────
  useEffect(() => {
    if (!user) { setSavedIds(new Set()); return; }

    supabase
      .from('saved_listings')
      .select('listing_id')
      .eq('user_id', user.id)
      .then(({ data }) => {
        if (data) setSavedIds(new Set(data.map((r) => r.listing_id)));
      });
  }, [user]);

  // ── Auth modal helpers ─────────────────────────────────────
  const openAuthModal = useCallback((tab = 'signin') => {
    setAuthModalTab(tab);
    setShowAuthModal(true);
  }, []);

  const closeAuthModal = useCallback(() => setShowAuthModal(false), []);

  // ── Save / unsave a listing ────────────────────────────────
  const toggleSave = useCallback(async (listingId) => {
    if (!user) { openAuthModal('signin'); return; }

    const isSaved = savedIds.has(listingId);
    const isDbListing = UUID_RE.test(listingId);

    // Optimistic UI update
    setSavedIds((prev) => {
      const next = new Set(prev);
      isSaved ? next.delete(listingId) : next.add(listingId);
      return next;
    });

    // Persist to DB (only for real UUID listings)
    if (isDbListing) {
      if (isSaved) {
        await supabase
          .from('saved_listings')
          .delete()
          .eq('user_id', user.id)
          .eq('listing_id', listingId);
      } else {
        await supabase
          .from('saved_listings')
          .insert({ user_id: user.id, listing_id: listingId });
      }
    }
  }, [user, savedIds, openAuthModal]);

  // ── Sign out ───────────────────────────────────────────────
  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
  }, []);

  return (
    <AuthContext.Provider value={{
      user,
      isAuthLoading,
      showAuthModal,
      authModalTab,
      openAuthModal,
      closeAuthModal,
      savedIds,
      toggleSave,
      signOut,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
