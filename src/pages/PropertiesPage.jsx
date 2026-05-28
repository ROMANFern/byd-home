import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Grid3X3, List, SlidersHorizontal, X, Search } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import PropertyCard from '../components/PropertyCard';
import { getListings } from '../services/listings';

// ── Skeleton card shown while listings load ──────────────────
function SkeletonCard() {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-neutral-200 animate-pulse">
      <div className="aspect-[4/3] bg-neutral-200" />
      <div className="p-4 space-y-2">
        <div className="h-5 bg-neutral-200 rounded w-1/3" />
        <div className="h-4 bg-neutral-200 rounded w-2/3" />
        <div className="h-4 bg-neutral-200 rounded w-1/2" />
        <div className="h-4 bg-neutral-200 rounded w-3/4 mt-3" />
      </div>
    </div>
  );
}

export default function PropertiesPage() {
  const [searchParams] = useSearchParams();
  const [view, setView] = useState('grid');
  const [sortBy, setSortBy] = useState('newest');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    location: searchParams.get('location') || '',
    propertyType: searchParams.get('type') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    bedrooms: searchParams.get('beds') || '',
    bathrooms: '',
    features: [],
  });

  // ── Data ─────────────────────────────────────────────────
  const [allListings, setAllListings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    getListings().then((data) => {
      if (!cancelled) {
        setAllListings(data);
        setIsLoading(false);
      }
    });
    return () => { cancelled = true; };
  }, []);

  // ── Filtering & sorting (client-side on fetched data) ────
  const handleSearch = (searchValues) => {
    setFilters((prev) => ({ ...prev, ...searchValues }));
  };

  const filteredProperties = useMemo(() => {
    let result = [...allListings];

    if (filters.location) {
      const loc = filters.location.toLowerCase();
      result = result.filter(
        (p) =>
          p.address.suburb.toLowerCase().includes(loc) ||
          p.address.state.toLowerCase().includes(loc) ||
          p.address.postcode.includes(loc),
      );
    }
    if (filters.propertyType) {
      result = result.filter((p) => p.propertyType === filters.propertyType);
    }
    if (filters.minPrice) {
      result = result.filter((p) => p.price >= Number(filters.minPrice));
    }
    if (filters.maxPrice) {
      result = result.filter((p) => p.price <= Number(filters.maxPrice));
    }
    if (filters.bedrooms) {
      const beds = Number(filters.bedrooms);
      result = result.filter((p) =>
        beds >= 5 ? p.bedrooms >= 5 : p.bedrooms >= beds,
      );
    }
    if (filters.bathrooms) {
      result = result.filter((p) => p.bathrooms >= Number(filters.bathrooms));
    }

    switch (sortBy) {
      case 'price-asc':  result.sort((a, b) => a.price - b.price); break;
      case 'price-desc': result.sort((a, b) => b.price - a.price); break;
      case 'newest':
        result.sort((a, b) => new Date(b.listedDate) - new Date(a.listedDate));
        break;
      default: break;
    }
    return result;
  }, [allListings, filters, sortBy]);

  const activeFilterCount = [
    filters.propertyType,
    filters.minPrice,
    filters.maxPrice,
    filters.bedrooms,
    filters.bathrooms,
  ].filter(Boolean).length;

  const clearFilters = () => {
    setFilters({
      location: '',
      propertyType: '',
      minPrice: '',
      maxPrice: '',
      bedrooms: '',
      bathrooms: '',
      features: [],
    });
  };

  return (
    <main id="main-content" className="pt-20 min-h-screen bg-accent">
      {/* Search Bar */}
      <div className="sticky top-16 lg:top-20 z-40 bg-white border-b border-neutral-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <SearchBar variant="compact" onSearch={handleSearch} initialValues={filters} />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Results Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div>
            {isLoading ? (
              <div className="h-8 w-48 bg-neutral-200 rounded animate-pulse" />
            ) : (
              <h1 className="text-2xl font-bold text-secondary">
                {filteredProperties.length}{' '}
                {filteredProperties.length === 1 ? 'property' : 'properties'} found
                {filters.location && (
                  <span className="text-neutral-500 font-normal"> in {filters.location}</span>
                )}
              </h1>
            )}
          </div>
          <div className="flex items-center gap-3">
            {/* Filter Toggle (Mobile) */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden flex items-center gap-2 px-4 py-2 border border-neutral-200 rounded-lg text-sm font-medium hover:bg-neutral-50 transition-colors"
            >
              <SlidersHorizontal size={16} />
              Filters{' '}
              {activeFilterCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-primary text-white text-xs flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
            </button>
            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-neutral-200 rounded-lg text-sm font-medium bg-white focus:outline-none focus:ring-2 focus:ring-primary/30"
            >
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
            {/* View Toggle */}
            <div className="hidden sm:flex border border-neutral-200 rounded-lg overflow-hidden">
              <button
                onClick={() => setView('grid')}
                className={`p-2 ${view === 'grid' ? 'bg-primary text-white' : 'bg-white text-neutral-500 hover:bg-neutral-50'}`}
                aria-label="Grid view"
              >
                <Grid3X3 size={18} />
              </button>
              <button
                onClick={() => setView('list')}
                className={`p-2 ${view === 'list' ? 'bg-primary text-white' : 'bg-white text-neutral-500 hover:bg-neutral-50'}`}
                aria-label="List view"
              >
                <List size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Active Filters */}
        {activeFilterCount > 0 && (
          <div className="flex flex-wrap items-center gap-2 mb-4">
            {filters.propertyType && (
              <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-primary/10 text-primary text-sm rounded-full">
                {filters.propertyType}
                <button
                  onClick={() => setFilters((p) => ({ ...p, propertyType: '' }))}
                  aria-label="Remove type filter"
                >
                  <X size={14} />
                </button>
              </span>
            )}
            {filters.bedrooms && (
              <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-primary/10 text-primary text-sm rounded-full">
                {filters.bedrooms}+ beds
                <button
                  onClick={() => setFilters((p) => ({ ...p, bedrooms: '' }))}
                  aria-label="Remove bedroom filter"
                >
                  <X size={14} />
                </button>
              </span>
            )}
            <button
              onClick={clearFilters}
              className="text-sm text-neutral-500 hover:text-primary transition-colors underline"
            >
              Clear all
            </button>
          </div>
        )}

        {/* Mobile Filters Panel */}
        {showFilters && (
          <div className="lg:hidden bg-white rounded-xl shadow-lg border border-neutral-200 p-5 mb-6 animate-slide-down">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-500 uppercase mb-1.5">Type</label>
                <select
                  value={filters.propertyType}
                  onChange={(e) => setFilters((p) => ({ ...p, propertyType: e.target.value }))}
                  className="w-full px-3 py-2 border border-neutral-200 rounded-lg text-sm bg-white"
                >
                  <option value="">All Types</option>
                  {['House', 'Apartment', 'Townhouse', 'Land', 'Rural'].map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-neutral-500 uppercase mb-1.5">Bedrooms</label>
                <select
                  value={filters.bedrooms}
                  onChange={(e) => setFilters((p) => ({ ...p, bedrooms: e.target.value }))}
                  className="w-full px-3 py-2 border border-neutral-200 rounded-lg text-sm bg-white"
                >
                  <option value="">Any</option>
                  {[1, 2, 3, 4, 5].map((b) => (
                    <option key={b} value={b}>{b}{b === 5 ? '+' : ''}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-neutral-500 uppercase mb-1.5">Bathrooms</label>
                <select
                  value={filters.bathrooms}
                  onChange={(e) => setFilters((p) => ({ ...p, bathrooms: e.target.value }))}
                  className="w-full px-3 py-2 border border-neutral-200 rounded-lg text-sm bg-white"
                >
                  <option value="">Any</option>
                  {[1, 2, 3, 4].map((b) => (
                    <option key={b} value={b}>{b}+</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-4">
              <button
                onClick={() => setShowFilters(false)}
                className="flex-1 px-4 py-2 bg-primary text-white rounded-lg font-semibold text-sm"
              >
                Apply
              </button>
              <button
                onClick={clearFilters}
                className="px-4 py-2 border border-neutral-200 rounded-lg text-sm font-medium text-neutral-600"
              >
                Clear
              </button>
            </div>
          </div>
        )}

        {/* Property Grid / Skeletons / Empty */}
        {isLoading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : filteredProperties.length > 0 ? (
          <div className={view === 'grid' ? 'grid sm:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
            {filteredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} view={view} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-20 h-20 rounded-full bg-neutral-100 flex items-center justify-center mx-auto mb-4">
              <Search size={32} className="text-neutral-400" />
            </div>
            <h2 className="text-xl font-bold text-secondary mb-2">No properties found</h2>
            <p className="text-neutral-500 mb-6 max-w-md mx-auto">
              Try adjusting your search criteria or removing some filters to see more results.
            </p>
            <button
              onClick={clearFilters}
              className="px-6 py-2.5 bg-primary text-white rounded-lg font-semibold hover:bg-primary-dark transition-colors"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
