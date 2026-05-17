import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Search, User, ChevronDown } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { to: '/properties', label: 'Buy' },
    { to: '/sell', label: 'Sell' },
    { to: '/how-it-works', label: 'How It Works' },
    { to: '/pricing', label: 'Pricing' },
    { to: '/resources', label: 'Resources' },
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
                    location.pathname === link.to
                      ? 'text-primary font-semibold'
                      : textColor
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
                to="/sell"
                className="px-5 py-2.5 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary-dark transition-colors"
              >
                List Your Property
              </Link>
              <button
                className={`p-2 rounded-lg transition-colors ${textColor} hover:bg-white/10`}
                aria-label="Sign in"
              >
                <User size={20} />
              </button>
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
              <button className="block w-full px-4 py-3 border border-neutral-300 text-secondary rounded-lg text-center font-medium hover:bg-neutral-50 transition-colors">
                Sign In
              </button>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
