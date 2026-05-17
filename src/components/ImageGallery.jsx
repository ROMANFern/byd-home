import { useState } from 'react';
import { ChevronLeft, ChevronRight, X, Expand } from 'lucide-react';

export default function ImageGallery({ images, title }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const goTo = (i) => setCurrentIndex(i);
  const prev = () => setCurrentIndex((p) => (p - 1 + images.length) % images.length);
  const next = () => setCurrentIndex((p) => (p + 1) % images.length);

  return (
    <>
      <div className="relative">
        {/* Main Image */}
        <div className="relative aspect-[16/9] md:aspect-[2/1] rounded-xl overflow-hidden bg-neutral-100 cursor-pointer" onClick={() => setIsFullscreen(true)}>
          <img src={images[currentIndex]} alt={`${title} - Photo ${currentIndex + 1}`} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          <button className="absolute top-4 right-4 p-2 rounded-lg bg-black/40 text-white hover:bg-black/60 transition-colors backdrop-blur-sm" aria-label="View fullscreen">
            <Expand size={20} />
          </button>
          <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-lg bg-black/40 text-white text-sm backdrop-blur-sm">
            {currentIndex + 1} / {images.length}
          </div>
          {images.length > 1 && (
            <>
              <button onClick={(e) => { e.stopPropagation(); prev(); }} className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 text-neutral-700 hover:bg-white transition-all shadow-lg" aria-label="Previous photo"><ChevronLeft size={20} /></button>
              <button onClick={(e) => { e.stopPropagation(); next(); }} className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 text-neutral-700 hover:bg-white transition-all shadow-lg" aria-label="Next photo"><ChevronRight size={20} /></button>
            </>
          )}
        </div>

        {/* Thumbnails */}
        {images.length > 1 && (
          <div className="flex gap-2 mt-3 overflow-x-auto pb-2">
            {images.map((img, i) => (
              <button key={i} onClick={() => goTo(i)} className={`shrink-0 w-20 h-14 rounded-lg overflow-hidden border-2 transition-all ${i === currentIndex ? 'border-primary opacity-100' : 'border-transparent opacity-60 hover:opacity-100'}`} aria-label={`View photo ${i + 1}`}>
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Fullscreen Modal */}
      {isFullscreen && (
        <div className="fixed inset-0 z-[100] bg-black flex items-center justify-center" role="dialog" aria-modal="true" aria-label="Image gallery fullscreen">
          <button onClick={() => setIsFullscreen(false)} className="absolute top-4 right-4 p-3 rounded-full text-white hover:bg-white/10 transition-colors z-10" aria-label="Close fullscreen">
            <X size={24} />
          </button>
          <div className="absolute top-4 left-4 px-3 py-1.5 rounded-lg bg-white/10 text-white text-sm backdrop-blur-sm">
            {currentIndex + 1} / {images.length}
          </div>
          <img src={images[currentIndex]} alt={`${title} - Photo ${currentIndex + 1}`} className="max-w-full max-h-full object-contain p-4" />
          {images.length > 1 && (
            <>
              <button onClick={prev} className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors" aria-label="Previous photo"><ChevronLeft size={28} /></button>
              <button onClick={next} className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors" aria-label="Next photo"><ChevronRight size={28} /></button>
            </>
          )}
        </div>
      )}
    </>
  );
}
