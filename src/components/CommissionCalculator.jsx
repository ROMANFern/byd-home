import { useState, useRef, useEffect } from 'react';

const TIERS = [
  { name: 'Basic', fee: 299 },
  { name: 'Premium', fee: 599 },
  { name: 'Professional', fee: 999 },
];

export default function CommissionCalculator({ variant = 'default' }) {
  const [propertyPrice, setPropertyPrice] = useState(1000000);
  const [tierIndex, setTierIndex] = useState(1);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const agentRate = 0.025;
  const agentFee = propertyPrice * agentRate;
  const bydFee = TIERS[tierIndex].fee;
  const savings = Math.max(0, agentFee - bydFee);

  const formatCurrency = (val) => `$${Math.round(val).toLocaleString()}`;
  const handlePriceChange = (e) => setPropertyPrice(Number(e.target.value));

  const isCompact = variant === 'compact';

  return (
    <div ref={ref} className={`${isCompact ? '' : 'bg-white rounded-2xl shadow-xl border border-neutral-100 p-6 md:p-8'}`}>
      {!isCompact && (
        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold text-secondary mb-2">Commission Savings Calculator</h3>
          <p className="text-neutral-500">See how much you could save by selling direct</p>
        </div>
      )}

      <div className={`${isCompact ? '' : 'max-w-lg mx-auto'}`}>
        <label className="block text-sm font-semibold text-secondary mb-2" htmlFor="calc-price">
          Your Property Value
        </label>
        <div className="relative mb-2">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 font-medium">$</span>
          <input
            type="text"
            id="calc-price"
            value={propertyPrice.toLocaleString()}
            onChange={(e) => {
              const num = Number(e.target.value.replace(/[^0-9]/g, ''));
              if (!isNaN(num)) setPropertyPrice(num);
            }}
            className="w-full pl-8 pr-4 py-3 border border-neutral-200 rounded-lg text-lg font-medium focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
          />
        </div>
        <input
          type="range"
          min="200000"
          max="10000000"
          step="50000"
          value={propertyPrice}
          onChange={handlePriceChange}
          className="w-full h-2 bg-neutral-200 rounded-full appearance-none cursor-pointer accent-primary mb-6"
          aria-label="Property price slider"
        />

        <div className="mb-6">
          <p className="text-sm font-semibold text-secondary mb-2">Listing Package</p>
          <div className="inline-flex bg-neutral-100 rounded-xl p-1 gap-1">
            {TIERS.map((tier, i) => (
              <button
                key={tier.name}
                type="button"
                onClick={() => setTierIndex(i)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  tierIndex === i ? 'bg-white text-primary shadow-sm' : 'text-neutral-500 hover:text-secondary'
                }`}
              >
                {tier.name} <span className="text-xs font-normal">(${tier.fee})</span>
              </button>
            ))}
          </div>
        </div>

        <div className={`grid gap-4 ${isCompact ? 'grid-cols-1' : 'md:grid-cols-3'} ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="bg-red-50 rounded-xl p-4 text-center border border-red-100">
            <p className="text-xs font-semibold text-red-400 uppercase tracking-wider mb-1">Traditional Agent Fee</p>
            <p className="text-2xl font-bold text-red-500">{formatCurrency(agentFee)}</p>
            <p className="text-xs text-red-400 mt-1">2.5% commission</p>
          </div>
          <div className="bg-green-50 rounded-xl p-4 text-center border border-green-100">
            <p className="text-xs font-semibold text-green-600 uppercase tracking-wider mb-1">BYD Home Fee</p>
            <p className="text-2xl font-bold text-green-600">{formatCurrency(bydFee)}</p>
            <p className="text-xs text-green-500 mt-1">{TIERS[tierIndex].name} package</p>
          </div>
          <div className="bg-primary/5 rounded-xl p-4 text-center border border-primary/10">
            <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-1">You Save</p>
            <p className="text-2xl font-bold text-primary">{formatCurrency(savings)}</p>
            <p className="text-xs text-primary/70 mt-1">Keep in your pocket</p>
          </div>
        </div>
      </div>
    </div>
  );
}
