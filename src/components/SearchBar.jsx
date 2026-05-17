import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Home, DollarSign, Bed, SlidersHorizontal, X } from 'lucide-react';
import { suburbs } from '../data/content';

export default function SearchBar({ onSearch, variant = 'hero', initialValues = {} }) {
  const navigate = useNavigate();
  const [location, setLocation] = useState(initialValues.location || '');
  const [propertyType, setPropertyType] = useState(initialValues.propertyType || '');
  const [minPrice, setMinPrice] = useState(initialValues.minPrice || '');
  const [maxPrice, setMaxPrice] = useState(initialValues.maxPrice || '');
  const [bedrooms, setBedrooms] = useState(initialValues.bedrooms || '');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const suggestionsRef = useRef(null);

  const propertyTypes = ['House', 'Apartment', 'Townhouse', 'Land', 'Rural'];
  const priceOptions = [100000, 200000, 300000, 400000, 500000, 600000, 750000, 1000000, 1250000, 1500000, 2000000, 3000000, 5000000];

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (suggestionsRef.current && !suggestionsRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLocationChange = (val) => {
    setLocation(val);
    if (val.length > 1) {
      const filtered = suburbs.filter(s => s.toLowerCase().includes(val.toLowerCase())).slice(0, 6);
      setSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const selectSuggestion = (s) => {
    setLocation(s);
    setShowSuggestions(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (location) params.set('location', location);
    if (propertyType) params.set('type', propertyType);
    if (minPrice) params.set('minPrice', minPrice);
    if (maxPrice) params.set('maxPrice', maxPrice);
    if (bedrooms) params.set('beds', bedrooms);
    if (onSearch) {
      onSearch({ location, propertyType, minPrice, maxPrice, bedrooms });
    } else {
      navigate(`/properties?${params.toString()}`);
    }
  };

  const formatPriceOption = (p) => p >= 1000000 ? `$${p / 1000000}M` : `$${(p / 1000).toFixed(0)}K`;

  const isHero = variant === 'hero';

  return (
    <form onSubmit={handleSearch} className={`${isHero ? 'bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-4 md:p-6' : 'bg-white rounded-xl shadow-md p-3 md:p-4'}`}>
      <div className={`grid gap-3 ${isHero ? 'md:grid-cols-[1fr_auto_auto_auto_auto]' : 'md:grid-cols-[1fr_auto_auto_auto_auto]'} items-end`}>
        {/* Location */}
        <div className="relative" ref={suggestionsRef}>
          <label className="block text-xs font-semibold text-neutral-500 uppercase tracking-wide mb-1.5">Location</label>
          <div className="relative">
            <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              value={location}
              onChange={(e) => handleLocationChange(e.target.value)}
              placeholder="Search suburb, postcode or state"
              className="w-full pl-9 pr-3 py-2.5 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
              id="search-location"
            />
          </div>
          {showSuggestions && suggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-lg shadow-xl border border-neutral-200 z-50 overflow-hidden">
              {suggestions.map((s, i) => (
                <button key={i} type="button" onClick={() => selectSuggestion(s)} className="w-full text-left px-4 py-2.5 text-sm hover:bg-primary-light hover:text-primary transition-colors flex items-center gap-2">
                  <MapPin size={14} className="text-neutral-400 shrink-0" /> {s}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Property Type */}
        <div>
          <label className="block text-xs font-semibold text-neutral-500 uppercase tracking-wide mb-1.5">Type</label>
          <select value={propertyType} onChange={(e) => setPropertyType(e.target.value)} className="w-full px-3 py-2.5 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary bg-white appearance-none min-w-[120px]" id="search-type">
            <option value="">All Types</option>
            {propertyTypes.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>

        {/* Price */}
        <div className="hidden md:block">
          <label className="block text-xs font-semibold text-neutral-500 uppercase tracking-wide mb-1.5">Price Range</label>
          <div className="flex items-center gap-1">
            <select value={minPrice} onChange={(e) => setMinPrice(e.target.value)} className="w-full px-2 py-2.5 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary bg-white appearance-none" id="search-min-price">
              <option value="">Min</option>
              {priceOptions.map(p => <option key={p} value={p}>{formatPriceOption(p)}</option>)}
            </select>
            <span className="text-neutral-400 text-xs">–</span>
            <select value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} className="w-full px-2 py-2.5 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary bg-white appearance-none" id="search-max-price">
              <option value="">Max</option>
              {priceOptions.map(p => <option key={p} value={p}>{formatPriceOption(p)}</option>)}
            </select>
          </div>
        </div>

        {/* Bedrooms */}
        <div className="hidden md:block">
          <label className="block text-xs font-semibold text-neutral-500 uppercase tracking-wide mb-1.5">Beds</label>
          <select value={bedrooms} onChange={(e) => setBedrooms(e.target.value)} className="w-full px-3 py-2.5 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary bg-white appearance-none min-w-[80px]" id="search-beds">
            <option value="">Any</option>
            {[1,2,3,4,5].map(b => <option key={b} value={b}>{b}{b === 5 ? '+' : ''}</option>)}
          </select>
        </div>

        {/* Search Button */}
        <button type="submit" className={`${isHero ? 'px-8 py-2.5' : 'px-6 py-2.5'} bg-primary text-white rounded-lg font-semibold hover:bg-primary-dark transition-colors flex items-center justify-center gap-2`} id="search-submit">
          <Search size={18} />
          <span>Search</span>
        </button>
      </div>
    </form>
  );
}
