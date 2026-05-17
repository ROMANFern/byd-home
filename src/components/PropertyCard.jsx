import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Bed, Bath, Car, Maximize, ChevronLeft, ChevronRight } from 'lucide-react';
import { formatPrice } from '../data/properties';

export default function PropertyCard({ property, view = 'grid' }) {
  const [currentImage, setCurrentImage] = useState(0);
  const [isSaved, setIsSaved] = useState(false);
  const { id, title, address, price, propertyType, bedrooms, bathrooms, parking, landSize, images, description } = property;

  const nextImage = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImage((prev) => (prev + 1) % images.length);
  };

  const prevImage = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length);
  };

  const toggleSave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsSaved(!isSaved);
  };

  if (view === 'list') {
    return (
      <Link to={`/property/${id}`} className="group block bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-neutral-200">
        <div className="flex flex-col sm:flex-row">
          <div className="relative w-full sm:w-72 h-48 sm:h-auto shrink-0">
            <img src={images[0]} alt={title} className="w-full h-full object-cover" loading="lazy" />
            <span className="absolute top-3 left-3 px-2.5 py-1 bg-secondary/80 text-white text-xs font-medium rounded-md backdrop-blur-sm">{propertyType}</span>
            <button onClick={toggleSave} className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-sm transition-all ${isSaved ? 'bg-primary text-white' : 'bg-white/80 text-neutral-600 hover:bg-white'}`} aria-label={isSaved ? 'Unsave' : 'Save'}>
              <Heart size={16} fill={isSaved ? 'currentColor' : 'none'} />
            </button>
          </div>
          <div className="flex-1 p-4 sm:p-5 flex flex-col justify-between">
            <div>
              <div className="text-2xl font-bold text-primary mb-1">{formatPrice(price)}</div>
              <h3 className="font-semibold text-secondary mb-1 group-hover:text-primary transition-colors">{title}</h3>
              <p className="text-sm text-neutral-500 mb-3">{address.street}, {address.suburb}, {address.state} {address.postcode}</p>
              <p className="text-sm text-neutral-600 line-clamp-2 mb-3">{description}</p>
            </div>
            <div className="flex items-center gap-4 text-sm text-neutral-600">
              {bedrooms > 0 && <span className="flex items-center gap-1"><Bed size={16} /> {bedrooms}</span>}
              {bathrooms > 0 && <span className="flex items-center gap-1"><Bath size={16} /> {bathrooms}</span>}
              {parking > 0 && <span className="flex items-center gap-1"><Car size={16} /> {parking}</span>}
              {landSize > 0 && <span className="flex items-center gap-1"><Maximize size={16} /> {landSize}m²</span>}
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link to={`/property/${id}`} className="group block bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-neutral-200">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img src={images[currentImage]} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        <span className="absolute top-3 left-3 px-2.5 py-1 bg-secondary/80 text-white text-xs font-medium rounded-md backdrop-blur-sm">{propertyType}</span>
        <button onClick={toggleSave} className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-sm transition-all ${isSaved ? 'bg-primary text-white scale-110' : 'bg-white/80 text-neutral-600 hover:bg-white'}`} aria-label={isSaved ? 'Unsave' : 'Save'}>
          <Heart size={16} fill={isSaved ? 'currentColor' : 'none'} />
        </button>
        {images.length > 1 && (
          <>
            <button onClick={prevImage} className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-white/80 text-neutral-700 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white" aria-label="Previous image"><ChevronLeft size={16} /></button>
            <button onClick={nextImage} className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-white/80 text-neutral-700 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white" aria-label="Next image"><ChevronRight size={16} /></button>
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1">
              {images.map((_, i) => (
                <span key={i} className={`w-1.5 h-1.5 rounded-full transition-all ${i === currentImage ? 'bg-white w-3' : 'bg-white/60'}`} />
              ))}
            </div>
          </>
        )}
      </div>
      {/* Details */}
      <div className="p-4">
        <div className="text-xl font-bold text-primary mb-1">{formatPrice(price)}</div>
        <p className="text-sm text-neutral-500 mb-1">{address.street}</p>
        <p className="text-sm font-medium text-secondary mb-3">{address.suburb}, {address.state} {address.postcode}</p>
        <div className="flex items-center gap-4 text-sm text-neutral-600 pt-3 border-t border-neutral-100">
          {bedrooms > 0 && <span className="flex items-center gap-1.5"><Bed size={15} className="text-neutral-400" /> {bedrooms}</span>}
          {bathrooms > 0 && <span className="flex items-center gap-1.5"><Bath size={15} className="text-neutral-400" /> {bathrooms}</span>}
          {parking > 0 && <span className="flex items-center gap-1.5"><Car size={15} className="text-neutral-400" /> {parking}</span>}
          {landSize > 0 && <span className="flex items-center gap-1.5"><Maximize size={15} className="text-neutral-400" /> {landSize > 999 ? `${(landSize/1000).toFixed(1)}ha` : `${landSize}m²`}</span>}
        </div>
      </div>
    </Link>
  );
}
