import { useParams, Link } from 'react-router-dom';
import { Heart, Share2, Bed, Bath, Car, Maximize, Calendar, Clock, CheckCircle, MapPin, ChevronRight, FileText } from 'lucide-react';
import { useState, useEffect } from 'react';
import ImageGallery from '../components/ImageGallery';
import PropertyCard from '../components/PropertyCard';
import { ScrollReveal } from '../components/ScrollReveal';
import { formatPriceFull } from '../data/properties';
import { getListingById, getRelatedListings } from '../services/listings';

export default function PropertyDetailPage() {
  const { id } = useParams();

  const [property, setProperty] = useState(null);
  const [relatedProperties, setRelatedProperties] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaved, setIsSaved] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);

  // Fetch listing + related whenever the ID changes
  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    setProperty(null);
    setRelatedProperties([]);

    Promise.all([getListingById(id), getRelatedListings(id, 3)]).then(
      ([listing, related]) => {
        if (!cancelled) {
          setProperty(listing);
          setRelatedProperties(related);
          setIsLoading(false);
        }
      },
    );

    return () => { cancelled = true; };
  }, [id]);

  // Close contact modal on Escape key
  useEffect(() => {
    if (!showContactModal) return;
    const handleKey = (e) => { if (e.key === 'Escape') setShowContactModal(false); };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [showContactModal]);

  // ── Loading state ─────────────────────────────────────────
  if (isLoading) {
    return (
      <main id="main-content" className="pt-24 min-h-screen flex items-center justify-center bg-accent">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin mx-auto mb-4" />
          <p className="text-neutral-500">Loading property…</p>
        </div>
      </main>
    );
  }

  // ── Not found ─────────────────────────────────────────────
  if (!property) {
    return (
      <main id="main-content" className="pt-24 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-secondary mb-3">Property Not Found</h1>
          <p className="text-neutral-500 mb-6">This property may have been sold or removed.</p>
          <Link
            to="/properties"
            className="px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary-dark transition-colors"
          >
            Browse Properties
          </Link>
        </div>
      </main>
    );
  }

  const {
    title, address, price, propertyType, bedrooms, bathrooms, parking,
    landSize, buildingSize, yearBuilt, features, description, images,
    seller, views, listedDate, inspectionTimes,
  } = property;

  const daysListed = Math.max(
    1,
    Math.floor((new Date() - new Date(listedDate)) / (1000 * 60 * 60 * 24)),
  );

  return (
    <main id="main-content" className="pt-20 bg-accent min-h-screen">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <nav className="flex items-center gap-2 text-sm text-neutral-500" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight size={14} />
          <Link to="/properties" className="hover:text-primary transition-colors">Properties</Link>
          <ChevronRight size={14} />
          <span className="text-secondary font-medium truncate">{address.suburb}</span>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {/* Image Gallery */}
        <ImageGallery images={images} title={title} />

        <div className="grid lg:grid-cols-3 gap-8 mt-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-neutral-100">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2.5 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-md">
                      {propertyType}
                    </span>
                    {seller.verified && (
                      <span className="flex items-center gap-1 px-2.5 py-1 bg-success/10 text-success text-xs font-semibold rounded-md">
                        <CheckCircle size={12} /> Verified Seller
                      </span>
                    )}
                  </div>
                  <h1 className="text-3xl font-bold text-secondary mb-1">{formatPriceFull(price)}</h1>
                  <p className="text-lg text-secondary font-medium">{title}</p>
                  <p className="text-neutral-500 flex items-center gap-1 mt-1">
                    <MapPin size={14} /> {address.street}, {address.suburb}, {address.state} {address.postcode}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setIsSaved(!isSaved)}
                    className={`p-3 rounded-xl border transition-all ${isSaved ? 'bg-primary border-primary text-white' : 'border-neutral-200 text-neutral-500 hover:border-primary hover:text-primary'}`}
                    aria-label={isSaved ? 'Unsave' : 'Save'}
                  >
                    <Heart size={20} fill={isSaved ? 'currentColor' : 'none'} />
                  </button>
                  <button
                    className="p-3 rounded-xl border border-neutral-200 text-neutral-500 hover:border-primary hover:text-primary transition-all"
                    aria-label="Share"
                  >
                    <Share2 size={20} />
                  </button>
                </div>
              </div>

              {/* Key Details */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 pt-4 border-t border-neutral-100">
                {bedrooms > 0 && (
                  <div className="text-center">
                    <Bed size={22} className="mx-auto text-neutral-400 mb-1" />
                    <p className="text-lg font-bold text-secondary">{bedrooms}</p>
                    <p className="text-xs text-neutral-500">Bedrooms</p>
                  </div>
                )}
                {bathrooms > 0 && (
                  <div className="text-center">
                    <Bath size={22} className="mx-auto text-neutral-400 mb-1" />
                    <p className="text-lg font-bold text-secondary">{bathrooms}</p>
                    <p className="text-xs text-neutral-500">Bathrooms</p>
                  </div>
                )}
                {parking > 0 && (
                  <div className="text-center">
                    <Car size={22} className="mx-auto text-neutral-400 mb-1" />
                    <p className="text-lg font-bold text-secondary">{parking}</p>
                    <p className="text-xs text-neutral-500">Parking</p>
                  </div>
                )}
                {landSize > 0 && (
                  <div className="text-center">
                    <Maximize size={22} className="mx-auto text-neutral-400 mb-1" />
                    <p className="text-lg font-bold text-secondary">
                      {landSize > 999 ? `${(landSize / 1000).toFixed(1)}ha` : `${landSize}m²`}
                    </p>
                    <p className="text-xs text-neutral-500">Land Size</p>
                  </div>
                )}
                {buildingSize > 0 && (
                  <div className="text-center">
                    <Maximize size={22} className="mx-auto text-neutral-400 mb-1" />
                    <p className="text-lg font-bold text-secondary">{buildingSize}m²</p>
                    <p className="text-xs text-neutral-500">Building</p>
                  </div>
                )}
              </div>
            </div>

            {/* Description */}
            <ScrollReveal>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-neutral-100">
                <h2 className="text-xl font-bold text-secondary mb-4">About This Property</h2>
                <p className="text-neutral-600 leading-relaxed whitespace-pre-line">{description}</p>
              </div>
            </ScrollReveal>

            {/* Features */}
            {features.length > 0 && (
              <ScrollReveal>
                <div className="bg-white rounded-xl p-6 shadow-sm border border-neutral-100">
                  <h2 className="text-xl font-bold text-secondary mb-4">Features & Amenities</h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-neutral-600">
                        <CheckCircle size={16} className="text-success shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            )}

            {/* Map Placeholder */}
            <ScrollReveal>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-neutral-100">
                <h2 className="text-xl font-bold text-secondary mb-4">Location</h2>
                <div className="aspect-[16/9] bg-neutral-100 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <MapPin size={32} className="mx-auto text-neutral-400 mb-2" />
                    <p className="text-neutral-500 font-medium">
                      {address.suburb}, {address.state} {address.postcode}
                    </p>
                    <p className="text-sm text-neutral-400 mt-1">Interactive map coming soon</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Documents */}
            <ScrollReveal>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-neutral-100">
                <h2 className="text-xl font-bold text-secondary mb-4">Documents</h2>
                <div className="space-y-3">
                  {['Contract of Sale', 'Building & Pest Report', 'Floor Plan'].map((doc, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 p-3 rounded-lg border border-neutral-100 hover:border-neutral-200 transition-colors"
                    >
                      <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center shrink-0">
                        <FileText size={20} className="text-primary" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-secondary">{doc}</p>
                        <p className="text-xs text-neutral-400">Available after contacting seller</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-neutral-100 sticky top-28">
              <button
                onClick={() => setShowContactModal(true)}
                className="w-full px-6 py-3.5 bg-primary text-white rounded-xl font-bold text-lg hover:bg-primary-dark transition-colors mb-4"
              >
                Contact Seller
              </button>
              <p className="text-xs text-neutral-500 text-center mb-6">Pay $49.95 to access seller details</p>

              {/* Seller Info */}
              <div className="border-t border-neutral-100 pt-5">
                <h3 className="text-sm font-semibold text-secondary mb-3">Listed by</h3>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-11 h-11 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center">
                    {seller.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-secondary text-sm">{seller.name}</p>
                    {seller.verified && (
                      <p className="text-xs text-success flex items-center gap-1">
                        <CheckCircle size={10} /> Verified Seller
                      </p>
                    )}
                  </div>
                </div>
                <div className="space-y-2 text-sm text-neutral-500">
                  {seller.responseRate > 0 && (
                    <p>Response rate: <span className="font-medium text-secondary">{seller.responseRate}%</span></p>
                  )}
                  {seller.averageResponseTime !== 'N/A' && (
                    <p>Avg. response time: <span className="font-medium text-secondary">{seller.averageResponseTime}</span></p>
                  )}
                  <p className="flex items-center gap-1">
                    <Calendar size={14} /> Listed {daysListed} {daysListed === 1 ? 'day' : 'days'} ago
                  </p>
                </div>
              </div>

              {/* Inspection Times */}
              {inspectionTimes.length > 0 && (
                <div className="border-t border-neutral-100 pt-5 mt-5">
                  <h3 className="text-sm font-semibold text-secondary mb-3">Inspection Times</h3>
                  <div className="space-y-2">
                    {inspectionTimes.map((insp, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 text-sm p-2.5 bg-neutral-50 rounded-lg"
                      >
                        <Clock size={14} className="text-neutral-400 shrink-0" />
                        <span className="text-secondary">
                          {new Date(insp.date).toLocaleDateString('en-AU', {
                            weekday: 'short',
                            day: 'numeric',
                            month: 'short',
                          })}{' '}
                          • {insp.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Similar Properties */}
        {relatedProperties.length > 0 && (
          <ScrollReveal>
            <div className="mt-16">
              <h2 className="text-2xl font-bold text-secondary mb-6">Similar Properties</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedProperties.map((p) => (
                  <PropertyCard key={p.id} property={p} />
                ))}
              </div>
            </div>
          </ScrollReveal>
        )}
      </div>

      {/* Mobile Sticky CTA */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-200 p-4 z-40 shadow-[0_-4px_12px_rgba(0,0,0,0.08)]">
        <div className="flex items-center gap-3">
          <div className="flex-1">
            <p className="text-lg font-bold text-secondary">{formatPriceFull(price)}</p>
            <p className="text-xs text-neutral-500">{address.suburb}, {address.state}</p>
          </div>
          <button
            onClick={() => setShowContactModal(true)}
            className="px-6 py-3 bg-primary text-white rounded-xl font-bold hover:bg-primary-dark transition-colors"
          >
            Contact Seller
          </button>
        </div>
      </div>

      {/* Contact Modal */}
      {showContactModal && (
        <div
          className="fixed inset-0 z-[90] bg-black/50 flex items-center justify-center p-4"
          onClick={() => setShowContactModal(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-md w-full p-6 animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-xl font-bold text-secondary mb-2">Contact {seller.name}</h3>
            <p className="text-sm text-neutral-500 mb-5">{address.street}, {address.suburb}</p>
            <div className="bg-accent rounded-xl p-4 mb-5">
              <p className="text-sm font-semibold text-secondary mb-2">What you'll get:</p>
              <ul className="space-y-1.5 text-sm text-neutral-600">
                <li className="flex items-center gap-2"><CheckCircle size={14} className="text-success" /> Direct phone number</li>
                <li className="flex items-center gap-2"><CheckCircle size={14} className="text-success" /> Email address</li>
                <li className="flex items-center gap-2"><CheckCircle size={14} className="text-success" /> All property documents</li>
                <li className="flex items-center gap-2"><CheckCircle size={14} className="text-success" /> Messaging access</li>
              </ul>
            </div>
            <div className="space-y-3 mb-5">
              <input
                type="text"
                placeholder="Your name"
                className="w-full px-4 py-2.5 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
              />
              <input
                type="email"
                placeholder="Your email"
                className="w-full px-4 py-2.5 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
              />
              <textarea
                placeholder="Message to seller (optional)"
                rows={3}
                className="w-full px-4 py-2.5 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary resize-none"
              />
            </div>
            <button className="w-full px-6 py-3 bg-primary text-white rounded-xl font-bold hover:bg-primary-dark transition-colors">
              Pay $49.95 to Contact Seller
            </button>
            <button
              onClick={() => setShowContactModal(false)}
              className="w-full mt-3 text-sm text-neutral-500 hover:text-secondary transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
