import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

export default function TestimonialCarousel({ testimonials }) {
  const [current, setCurrent] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isAutoPlaying, testimonials.length]);

  const goTo = (index) => {
    setCurrent(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const prev = () => goTo((current - 1 + testimonials.length) % testimonials.length);
  const next = () => goTo((current + 1) % testimonials.length);

  const t = testimonials[current];

  return (
    <div className="relative max-w-3xl mx-auto">
      <div className="bg-white rounded-2xl shadow-lg border border-neutral-100 p-8 md:p-12 text-center">
        {/* Stars */}
        <div className="flex justify-center gap-1 mb-6">
          {Array.from({ length: 5 }, (_, i) => (
            <Star key={i} size={20} className={i < t.rating ? 'text-yellow-400 fill-yellow-400' : 'text-neutral-300'} />
          ))}
        </div>

        {/* Quote */}
        <blockquote className="text-lg md:text-xl text-secondary leading-relaxed mb-6 italic">
          "{t.quote}"
        </blockquote>

        {/* Author */}
        <div>
          <div className="w-12 h-12 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center mx-auto mb-3 text-lg">
            {t.name.charAt(0)}
          </div>
          <p className="font-semibold text-secondary">{t.name}</p>
          <p className="text-sm text-neutral-500">{t.role} — {t.location}</p>
          {t.savedAmount && (
            <p className="text-sm font-semibold text-success mt-1">
              Saved ${t.savedAmount.toLocaleString()} in commission
            </p>
          )}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-center gap-4 mt-6">
        <button onClick={prev} className="p-2 rounded-full border border-neutral-200 text-neutral-500 hover:bg-neutral-50 hover:text-primary transition-colors" aria-label="Previous testimonial">
          <ChevronLeft size={20} />
        </button>
        <div className="flex gap-2">
          {testimonials.map((_, i) => (
            <button key={i} onClick={() => goTo(i)} className={`w-2.5 h-2.5 rounded-full transition-all ${i === current ? 'bg-primary w-6' : 'bg-neutral-300 hover:bg-neutral-400'}`} aria-label={`Go to testimonial ${i + 1}`} />
          ))}
        </div>
        <button onClick={next} className="p-2 rounded-full border border-neutral-200 text-neutral-500 hover:bg-neutral-50 hover:text-primary transition-colors" aria-label="Next testimonial">
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}
