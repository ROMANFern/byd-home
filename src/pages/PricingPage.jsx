import { Link } from 'react-router-dom';
import { Check, X as XIcon, ArrowRight, ChevronDown, Gift } from 'lucide-react';
import { useState } from 'react';
import CommissionCalculator from '../components/CommissionCalculator';
import { ScrollReveal } from '../components/ScrollReveal';
import { PAYMENTS_ENABLED } from '../lib/flags';

export default function PricingPage() {
  const [openFaq, setOpenFaq] = useState(null);

  const packages = [
    { name: 'Basic', price: 299, duration: '30 days', features: { photos: '5 photos', featured: false, social: false, photography: false, floorPlan: false, analytics: 'Basic', support: 'Email', duration: '30 days' }, popular: false },
    { name: 'Premium', price: 599, duration: '60 days', features: { photos: '15 photos', featured: true, social: false, photography: false, floorPlan: true, analytics: 'Advanced', support: 'Email & Phone', duration: '60 days' }, popular: true },
    { name: 'Professional', price: 999, duration: '90 days', features: { photos: 'Unlimited', featured: true, social: true, photography: true, floorPlan: true, analytics: 'Advanced', support: 'Priority', duration: '90 days' }, popular: false },
  ];

  const addOns = [
    { name: 'Professional Photography', price: 299, desc: 'Professional photographer visit with edited images' },
    { name: 'Drone Photography', price: 199, desc: 'Aerial shots showcasing property and surrounds' },
    { name: 'Virtual Tour', price: 399, desc: '3D walkthrough experience for remote buyers' },
    { name: 'Social Media Campaign', price: 249, desc: 'Targeted ads on Facebook and Instagram' },
    { name: 'Featured Listing Upgrade', price: 49, desc: 'Priority placement for 7 days' },
  ];

  const faqs = [
    { q: 'What payment methods do you accept?', a: 'We accept all major credit and debit cards (Visa, Mastercard, American Express) as well as bank transfers for listing packages.' },
    { q: 'Is there a refund policy?', a: "If you're not satisfied within the first 7 days and your property has received no enquiries, we offer a full refund. Contact our support team." },
    { q: 'Can I upgrade my package later?', a: 'Yes! You can upgrade at any time from your seller dashboard. You only pay the difference between packages.' },
    { q: 'Are there any ongoing or hidden fees?', a: 'Absolutely not. Our pricing is one-time and transparent. No commission, no monthly fees, no surprise charges.' },
  ];

  return (
    <main id="main-content">
      {/* Hero */}
      <section className="relative pt-32 pb-16 bg-gradient-to-br from-secondary via-secondary to-primary/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Transparent Pricing. No Hidden Fees.</h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">Choose the package that suits your needs. No commission — ever.</p>
        </div>
      </section>

      {/* Launch banner */}
      {!PAYMENTS_ENABLED && (
        <section className="py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4 bg-green-50 border border-green-200 rounded-2xl px-6 py-4">
              <div className="w-10 h-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0">
                <Gift size={20} />
              </div>
              <div>
                <p className="font-bold text-green-800">Everything is free during our launch period</p>
                <p className="text-sm text-green-700">Buyers contact sellers for free. Sellers list for free. Full access, no strings attached — while we build our community.</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Buyer Pricing */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="bg-blue-50 rounded-2xl p-8 text-center border border-blue-100">
              <h2 className="text-2xl font-bold text-secondary mb-2">For Buyers</h2>
              <p className="text-neutral-600 mb-4">Free to browse, search, and save properties</p>
              {PAYMENTS_ENABLED ? (
                <>
                  <p className="text-3xl font-bold text-secondary mb-2">$49.95 <span className="text-base font-normal text-neutral-500">per property contact</span></p>
                  <p className="text-sm text-neutral-500">One-time fee includes: seller's phone, email, documents access, and messaging</p>
                </>
              ) : (
                <>
                  <p className="text-3xl font-bold text-green-600 mb-1">Free <span className="text-base font-normal text-neutral-500">per property contact</span></p>
                  <p className="text-sm text-neutral-400 line-through mb-1">Usually $49.95 per contact</p>
                  <p className="text-sm text-neutral-500">Includes: seller's phone, email, documents access, and messaging</p>
                </>
              )}
              <Link to="/properties" className="inline-flex items-center gap-2 mt-6 px-6 py-2.5 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Start Browsing <ArrowRight size={16} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Seller Packages */}
      <section className="py-12 md:py-16 bg-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal><div className="text-center mb-10"><h2 className="text-3xl font-bold text-secondary mb-2">For Sellers</h2><p className="text-neutral-500">{PAYMENTS_ENABLED ? 'One-time listing fee — no commission on sale' : 'List your property for free during our launch period'}</p></div></ScrollReveal>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {packages.map((pkg, i) => (
              <ScrollReveal key={i} delay={i * 150}>
                <div className={`bg-white rounded-2xl p-6 border-2 relative ${pkg.popular ? 'border-primary shadow-xl' : 'border-neutral-100 shadow-sm'}`}>
                  {pkg.popular && <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-white text-xs font-bold rounded-full">Most Popular</span>}
                  <h3 className="text-xl font-bold text-secondary mb-1">{pkg.name}</h3>
                  <p className="text-sm text-neutral-500 mb-4">{pkg.duration} listing</p>
                  <div className="mb-6">
                    {PAYMENTS_ENABLED ? (
                      <span className="text-4xl font-bold text-secondary">${pkg.price}</span>
                    ) : (
                      <div>
                        <span className="text-4xl font-bold text-green-600">Free</span>
                        <p className="text-sm text-neutral-400 line-through mt-0.5">Usually ${pkg.price}</p>
                      </div>
                    )}
                  </div>
                  <ul className="space-y-3 mb-6 text-sm">
                    <li className="flex items-center gap-2 text-neutral-600"><Check size={16} className="text-success shrink-0" /> {pkg.features.photos}</li>
                    <li className={`flex items-center gap-2 ${pkg.features.featured ? 'text-neutral-600' : 'text-neutral-400'}`}>{pkg.features.featured ? <Check size={16} className="text-success shrink-0" /> : <XIcon size={16} className="text-neutral-300 shrink-0" />} Featured placement</li>
                    <li className={`flex items-center gap-2 ${pkg.features.social ? 'text-neutral-600' : 'text-neutral-400'}`}>{pkg.features.social ? <Check size={16} className="text-success shrink-0" /> : <XIcon size={16} className="text-neutral-300 shrink-0" />} Social media boost</li>
                    <li className={`flex items-center gap-2 ${pkg.features.photography ? 'text-neutral-600' : 'text-neutral-400'}`}>{pkg.features.photography ? <Check size={16} className="text-success shrink-0" /> : <XIcon size={16} className="text-neutral-300 shrink-0" />} Professional photography</li>
                    <li className={`flex items-center gap-2 ${pkg.features.floorPlan ? 'text-neutral-600' : 'text-neutral-400'}`}>{pkg.features.floorPlan ? <Check size={16} className="text-success shrink-0" /> : <XIcon size={16} className="text-neutral-300 shrink-0" />} Floor plan</li>
                    <li className="flex items-center gap-2 text-neutral-600"><Check size={16} className="text-success shrink-0" /> {pkg.features.analytics} analytics</li>
                    <li className="flex items-center gap-2 text-neutral-600"><Check size={16} className="text-success shrink-0" /> {pkg.features.support} support</li>
                  </ul>
                  <Link
                    to="/dashboard/create"
                    className={`block w-full py-3 rounded-xl font-semibold text-center transition-colors ${pkg.popular ? 'bg-primary text-white hover:bg-primary-dark' : 'border-2 border-primary text-primary hover:bg-primary hover:text-white'}`}
                  >
                    {PAYMENTS_ENABLED ? `Select ${pkg.name}` : 'Get Started Free'}
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Add-Ons */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal><div className="text-center mb-10"><h2 className="text-3xl font-bold text-secondary mb-2">Add-On Services</h2><p className="text-neutral-500">Enhance your listing with premium services</p></div></ScrollReveal>
          <div className="space-y-3">
            {addOns.map((addon, i) => (
              <ScrollReveal key={i} delay={i * 50}>
                <div className="bg-white rounded-xl p-5 border border-neutral-100 flex items-center justify-between hover:shadow-sm transition-shadow">
                  <div><h3 className="font-semibold text-secondary">{addon.name}</h3><p className="text-sm text-neutral-500">{addon.desc}</p></div>
                  <div className="text-right shrink-0 ml-4"><p className="text-lg font-bold text-secondary">${addon.price}</p><button className="text-xs text-primary font-semibold hover:underline">Add</button></div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section className="py-12 md:py-16 bg-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal><CommissionCalculator /></ScrollReveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal><div className="text-center mb-10"><h2 className="text-3xl font-bold text-secondary">Pricing FAQ</h2></div></ScrollReveal>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl border border-neutral-100 overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between p-5 text-left font-semibold text-secondary hover:text-primary transition-colors">
                  {faq.q}<ChevronDown size={18} className={`shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${openFaq === i ? 'max-h-40 pb-5' : 'max-h-0'}`}>
                  <p className="px-5 text-sm text-neutral-600">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
