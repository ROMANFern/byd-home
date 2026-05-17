import { Link } from 'react-router-dom';
import { Globe, MessageSquare, Share2, Users, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const buyerLinks = [
    { to: '/properties', label: 'Search Properties' },
    { to: '/how-it-works', label: 'How It Works' },
    { to: '/faq', label: 'Buyer FAQ' },
    { to: '/resources', label: 'Buyer Guides' },
  ];

  const sellerLinks = [
    { to: '/sell', label: 'Sell Your Property' },
    { to: '/pricing', label: 'Pricing & Packages' },
    { to: '/faq', label: 'Seller FAQ' },
    { to: '/resources', label: 'Seller Guides' },
  ];

  const companyLinks = [
    { to: '/about', label: 'About Us' },
    { to: '/contact', label: 'Contact' },
    { to: '/resources', label: 'Blog & Resources' },
  ];

  const legalLinks = [
    { to: '/terms', label: 'Terms of Service' },
    { to: '/privacy', label: 'Privacy Policy' },
    { to: '/trust', label: 'Trust & Safety' },
  ];

  return (
    <footer className="bg-secondary text-white" role="contentinfo">
      {/* CTA Banner */}
      <div className="bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
            Ready to Sell Direct and Save Thousands?
          </h2>
          <p className="text-white/90 mb-6 max-w-2xl mx-auto">
            Join thousands of Australians who have saved on agent commission with BYD Home.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/sell"
              className="px-8 py-3 bg-white text-primary font-semibold rounded-lg hover:bg-neutral-100 transition-colors"
            >
              List Your Property
            </Link>
            <Link
              to="/properties"
              className="px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors"
            >
              Browse Properties
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {/* For Buyers */}
          <div>
            <h3 className="text-sm font-semibold text-white/60 uppercase tracking-wider mb-4">For Buyers</h3>
            <ul className="space-y-3">
              {buyerLinks.map((link) => (
                <li key={link.to + link.label}>
                  <Link to={link.to} className="text-white/80 hover:text-white transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* For Sellers */}
          <div>
            <h3 className="text-sm font-semibold text-white/60 uppercase tracking-wider mb-4">For Sellers</h3>
            <ul className="space-y-3">
              {sellerLinks.map((link) => (
                <li key={link.to + link.label}>
                  <Link to={link.to} className="text-white/80 hover:text-white transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold text-white/60 uppercase tracking-wider mb-4">Company</h3>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.to + link.label}>
                  <Link to={link.to} className="text-white/80 hover:text-white transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm font-semibold text-white/60 uppercase tracking-wider mb-4">Legal</h3>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.to + link.label}>
                  <Link to={link.to} className="text-white/80 hover:text-white transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Logo & Copyright */}
            <div className="flex items-center gap-3">
              <img src="/bydhome-logo.png" alt="BYD Home Logo" className="h-8 w-auto brightness-0 invert" />
              <div>
                <span className="text-white/50 text-sm">© {currentYear} All rights reserved</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <span className="text-white/40 text-xs">🇦🇺 Made in Australia</span>
              <div className="flex items-center gap-2">
                {[Globe, MessageSquare, Share2, Users].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="p-2 rounded-full text-white/50 hover:text-white hover:bg-white/10 transition-colors"
                    aria-label={`Follow us on ${['Facebook', 'Instagram', 'Twitter', 'LinkedIn'][i]}`}
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
