import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Search, User, LogOut, Heart, ChevronDown, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const userMenuRef = useRef(null);
  const location = useLocation();
  const isHome = location.pathname === '/';

  const { user, openAuthModal, signOut } = useAuth();

  // Derive display name and initial from Supabase user metadata
  const displayName = user?.user_metadata?.full_name || user?.email || '';
  const initial = displayName.charAt(0).toUpperCase();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on navigation
  useEffect(() => { setIsMobileMenuOpen(false); }, [location]);

  // Close user dropdown on outside click
  useEffect(() => {
    if (!showUserMenu) return;
    const handleClickOutside = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showUserMenu]);

  const handleSignOut = async () => {
    setShowUserMenu(false);
    await signOut();
  };

  const navLinks = [
    { to: '/properties', label: 'Buy' },
    { to: '/sell', label: 'Sell' },
    { to: '/how-it-works', label: 'How It Works' },
    { to: '/pricing', label: 'Pricing' },
    { to: '/resources', label: 'Resources' },
    { to: '/contact', label: 'Contact' },
  ];

  const headerBg = isScrolled || !isHome || isMobileMenuOpen
    ? 'bg-white shadow-lg'
    : 'bg-transparent';
  const textColor = isScrolled || !isHome || isMobileMenuOpen
    ? 'text-secondary'
    : 'text-white';
  const logoFilter = isScrolled || !isHome || isMobileMenuOpen
    ? '' : 'brightness-0 invert';

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${headerBg}`}
        role="banner"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 shrink-0" aria-label="BYD Home — homepage">
              <img
                src="/bydhome-logo.png"
                alt="BYD Home Logo"
                className={`h-10 w-auto transition-all duration-300 ${logoFilter}`}
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-white/10 ${
                    location.pathname === link.to ? 'text-primary font-semibold' : textColor
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                to="/properties"
                className={`p-2 rounded-lg transition-colors ${textColor} hover:bg-white/10`}
                aria-label="Search properties"
              >
                <Search size={20} />
              </Link>
              <Link
                to={user ? '/dashboard/create' : '/sell'}
                className="px-5 py-2.5 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary-dark transition-colors"
              >
                List Your Property
              </Link>

              {/* ── Logged out ── */}
              {!user && (
                <button
                  onClick={() => openAuthModal('signin')}
                  className={`flex items-center gap-1.5 p-2 rounded-lg transition-colors ${textColor} hover:bg-white/10`}
                  aria-label="Sign in"
                >
                  <User size={20} />
                </button>
              )}

              {/* ── Logged in ── */}
              {user && (
                <div className="relative" ref={userMenuRef}>
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-xl hover:bg-white/10 transition-colors"
                    aria-label="Account menu"
                  >
                    <div className="w-8 h-8 rounded-full bg-primary text-white text-sm font-bold flex items-center justify-center shrink-0">
                      {initial}
                    </div>
                    <ChevronDown size={14} className={`${textColor} transition-transform ${showUserMenu ? 'rotate-180' : ''}`} />
                  </button>

                  {/* Dropdown */}
                  {showUserMenu && (
                    <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-xl border border-neutral-100 py-2 z-50 animate-scale-in">
                      {/* User info */}
                      <div className="px-4 py-3 border-b border-neutral-100">
                        <p className="text-sm font-semibold text-secondary truncate">{displayName}</p>
                        {user.user_metadata?.full_name && (
                          <p className="text-xs text-neutral-400 truncate">{user.email}</p>
                        )}
                      </div>
                      <div className="py-1">
                        <Link
                          to="/dashboard"
                          onClick={() => setShowUserMenu(false)}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-secondary hover:bg-neutral-50 transition-colors"
                        >
                          <LayoutDashboard size={16} className="text-neutral-400" />
                          My Dashboard
                        </Link>
                        <Link
                          to="/properties"
                          onClick={() => setShowUserMenu(false)}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-secondary hover:bg-neutral-50 transition-colors"
                        >
                          <Heart size={16} className="text-neutral-400" />
                          Saved Properties
                        </Link>
                      </div>
                      <div className="border-t border-neutral-100 py-1">
                        <button
                          onClick={handleSignOut}
                          className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors"
                        >
                          <LogOut size={16} />
                          Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              className={`lg:hidden p-2 rounded-lg transition-colors ${textColor}`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 bg-white ${
            isMobileMenuOpen ? 'max-h-[500px] border-t border-neutral-200' : 'max-h-0'
          }`}
        >
          <nav className="px-4 py-4 space-y-1" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`block px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                  location.pathname === link.to
                    ? 'bg-primary-light text-primary'
                    : 'text-secondary hover:bg-neutral-100'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 border-t border-neutral-200 space-y-2">
              <Link
                to="/sell"
                className="block w-full px-4 py-3 bg-primary text-white rounded-lg text-center font-semibold hover:bg-primary-dark transition-colors"
              >
                List Your Property
              </Link>
              {!user ? (
                <button
                  onClick={() => { setIsMobileMenuOpen(false); openAuthModal('signin'); }}
                  className="block w-full px-4 py-3 border border-neutral-300 text-secondary rounded-lg text-center font-medium hover:bg-neutral-50 transition-colors"
                >
                  Sign In
                </button>
              ) : (
                <div className="px-4 py-3 bg-neutral-50 rounded-lg">
                  <p className="text-sm font-semibold text-secondary">{displayName}</p>
                  <Link
                    to="/dashboard"
                    className="mt-2 text-sm text-primary font-medium flex items-center gap-1.5"
                  >
                    <LayoutDashboard size={14} /> My Dashboard
                  </Link>
                  <button
                    onClick={handleSignOut}
                    className="mt-2 text-sm text-red-600 font-medium flex items-center gap-1.5"
                  >
                    <LogOut size={14} /> Sign Out
                  </button>
                </div>
              )}
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
