import { useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';

/**
 * Wrap any route element to require authentication.
 * While auth is loading, shows a centered spinner.
 * Once loaded, if no user is present, opens the sign-in modal and renders nothing.
 */
export default function ProtectedRoute({ children }) {
  const { user, isAuthLoading, openAuthModal } = useAuth();

  useEffect(() => {
    if (!isAuthLoading && !user) {
      openAuthModal('signin');
    }
  }, [isAuthLoading, user, openAuthModal]);

  if (isAuthLoading) {
    return (
      <main id="main-content" className="pt-24 min-h-screen flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
      </main>
    );
  }

  if (!user) return null;

  return children;
}
