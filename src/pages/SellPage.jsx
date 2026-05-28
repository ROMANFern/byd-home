import { Link } from 'react-router-dom';
import { Check, X as XIcon, ArrowRight, Shield, Users, MessageCircle, DollarSign, Camera, BarChart3, Clock, ChevronDown, Gift } from 'lucide-react';
import { PAYMENTS_ENABLED } from '../lib/flags';
import { useState } from 'react';
import CommissionCalculator from '../components/CommissionCalculator';
import TestimonialCarousel from '../components/TestimonialCarousel';
import { ScrollReveal } from '../components/ScrollReveal';
import { testimonials } from '../data/content';

export default function SellPage() {
  const [openFaq, setOpenFaq] = useState(null);

  const steps = [
    { icon: <Users size={24} />, title: 'Sign Up & Verify', desc: 'Create your account and verify your identity and property ownership.' },
    { icon: <Camera size={24} />, title: 'Create Your Listing', desc: 'Add photos, description, and documents. Our tools make it easy.' },
    { icon: <BarChart3 size={24} />, title: 'Get Discovered', desc: 'Your listing reaches thousands of active buyers searching daily.' },
    { icon: <MessageCircle size={24} />, title: 'Communicate Directly', desc: 'Chat with interested buyers through our secure messaging platform.' },
    { icon: <Clock size={24} />, title: 'Schedule Inspections', desc: 'Arrange property viewings at times that suit you.' },
    { icon: <DollarSign size={24} />, title: 'Sell & Save Thousands', desc: 'Close the deal and keep your hard-earned commission savings.' },
  ];

  const packages = [
    { name: 'Basic', price: 299, duration: '30 days', features: { photos: '5 photos', featured: false, social: false, photography: false, floorPlan: false, analytics: 'Basic', support: 'Email' }, popular: false },
    { name: 'Premium', price: 599, duration: '60 days', features: { photos: '15 photos', featured: true, social: false, photography: false, floorPlan: true, analytics: 'Advanced', support: 'Email & Phone' }, popular: true },
    { name: 'Professional', price: 999, duration: '90 days', features: { photos: 'Unlimited', featured: true, social: true, photography: true, floorPlan: true, analytics: 'Advanced', support: 'Priority' }, popular: false },
  ];

  const benefits = [
    { icon: <DollarSign size={24} />, title: 'Save on Commission', desc: 'Keep 1–3.6% that would go to agent fees' },
    { icon: <Shield size={24} />, title: 'Full Control', desc: 'You decide on pricing, inspections, and negotiations' },
    { icon: <MessageCircle size={24} />, title: 'Direct Communication', desc: 'Talk to buyers without a middleman' },
    { icon: <Camera size={24} />, title: 'Professional Listing Tools', desc: 'Create stunning listings that attract buyers' },
    { icon: <BarChart3 size={24} />, title: 'Real-Time Analytics', desc: 'Track views, saves, and enquiries' },
    { icon: <Users size={24} />, title: 'Verified Buyers Only', desc: 'Only serious, pre-qualified buyers contact you' },
  ];

  const faqs = [
    { q: 'Is it legal to sell without an agent?', a: 'Yes, absolutely. In every Australian state and territory, property owners have the legal right to sell their property privately without a real estate agent.' },
    { q: 'What documents do I need?', a: 'Requirements vary by state. Generally you need a Contract of Sale (from a solicitor/conveyancer), vendor disclosure statements, and any relevant reports. We provide state-specific checklists.' },
    { q: 'How do I price my property?', a: 'Research recent comparable sales in your suburb. We recommend getting a professional property valuation for the most accurate pricing. Our platform also provides market data to help.' },
    { q: "What if buyers aren't serious?", a: 'Buyers must pay a contact fee before receiving your details, which filters out casual browsers. Only genuinely interested buyers will reach out to you.' },
    { q: 'Can I get professional photos?', a: 'Yes! Professional photography is included in our Professional package, or available as an add-on for Basic and Premium packages.' },
    { q: 'What if my property doesn\'t sell?', a: "If you haven't received interest, our team will review your listing and provide tailored recommendations. You can also upgrade your package or adjust your pricing at any time." },
  ];

  return (
    <main id="main-content">
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary via-secondary to-primary/80" />
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&h=1080&fit=crop')] bg-cover bg-center" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">Sell Your Property.<br /><span className="text-primary-light">Keep Your Commission.</span></h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-8">Save thousands by listing directly with buyers. No agents, no commission, no hidden fees.</p>
          <Link to="/dashboard/create" className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-xl font-bold text-lg hover:bg-primary-dark transition-colors shadow-lg shadow-primary/30">
            {PAYMENTS_ENABLED ? 'Get Started' : 'List for Free'} <ArrowRight size={20} />
          </Link>
          {!PAYMENTS_ENABLED && (
            <p className="text-white/60 text-sm mt-3">No credit card required · Free during launch</p>
          )}
        </div>
      </section>

      {/* Calculator */}
      <section className="py-16 md:py-24 bg-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal><CommissionCalculator /></ScrollReveal>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-3">How Selling Works</h2>
              <p className="text-neutral-500 max-w-2xl mx-auto">Six simple steps to sell your property and save thousands</p>
            </div>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {steps.map((step, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="bg-white rounded-xl p-6 border border-neutral-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">{i + 1}</div>
                    <div className="w-10 h-10 rounded-lg bg-primary/5 text-primary flex items-center justify-center">{step.icon}</div>
                  </div>
                  <h3 className="text-lg font-bold text-secondary mb-2">{step.title}</h3>
                  <p className="text-sm text-neutral-500">{step.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16 md:py-24 bg-accent" id="pricing">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-3">
                {PAYMENTS_ENABLED ? 'Choose Your Package' : 'List Your Property for Free'}
              </h2>
              <p className="text-neutral-500">
                {PAYMENTS_ENABLED
                  ? 'Transparent pricing — no hidden fees, no commission'
                  : 'All packages are free during our launch period — pick the one that suits your needs'}
              </p>
            </div>
          </ScrollReveal>
          {!PAYMENTS_ENABLED && (
            <ScrollReveal>
              <div className="flex items-center gap-4 bg-green-50 border border-green-200 rounded-2xl px-6 py-4 max-w-5xl mx-auto mb-8">
                <div className="w-10 h-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0">
                  <Gift size={20} />
                </div>
                <p className="text-sm text-green-800">
                  <span className="font-bold">Free launch offer:</span> All listing packages are free while we grow our community. Pricing will be introduced with 30 days notice to existing sellers.
                </p>
              </div>
            </ScrollReveal>
          )}
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {packages.map((pkg, i) => (
              <ScrollReveal key={i} delay={i * 150}>
                <div className={`bg-white rounded-2xl p-6 border-2 transition-shadow relative ${pkg.popular ? 'border-primary shadow-xl' : 'border-neutral-100 shadow-sm hover:shadow-md'}`}>
                  {pkg.popular && <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-white text-xs font-bold rounded-full">Most Popular</span>}
                  <h3 className="text-xl font-bold text-secondary mb-1">{pkg.name}</h3>
                  <p className="text-sm text-neutral-500 mb-4">{pkg.duration} listing</p>
                  <div className="mb-6">
                    {PAYMENTS_ENABLED ? (
                      <>
                        <span className="text-4xl font-bold text-secondary">${pkg.price}</span>
                        <span className="text-neutral-500 text-sm ml-1">one-time</span>
                      </>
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

      {/* Benefits */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-3">Why Choose BYD Home</h2>
            </div>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="flex items-start gap-4 p-5 rounded-xl hover:bg-accent transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">{b.icon}</div>
                  <div><h3 className="font-semibold text-secondary mb-1">{b.title}</h3><p className="text-sm text-neutral-500">{b.desc}</p></div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 bg-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12"><h2 className="text-3xl md:text-4xl font-bold text-secondary mb-3">Success Stories</h2></div>
          </ScrollReveal>
          <ScrollReveal delay={200}><TestimonialCarousel testimonials={testimonials} /></ScrollReveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-10"><h2 className="text-3xl font-bold text-secondary mb-3">Frequently Asked Questions</h2></div>
          </ScrollReveal>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <ScrollReveal key={i} delay={i * 50}>
                <div className="bg-white rounded-xl border border-neutral-100 overflow-hidden">
                  <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between p-5 text-left font-semibold text-secondary hover:text-primary transition-colors">
                    {faq.q}
                    <ChevronDown size={18} className={`shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                  </button>
                  <div className={`overflow-hidden transition-all duration-300 ${openFaq === i ? 'max-h-48 pb-5' : 'max-h-0'}`}>
                    <p className="px-5 text-sm text-neutral-600 leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 md:py-24 bg-secondary text-center">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Save Thousands?</h2>
          <p className="text-white/70 mb-8 max-w-xl mx-auto">List your property today and join thousands of Australians who've sold directly.</p>
          <Link to="/dashboard/create" className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-xl font-bold text-lg hover:bg-primary-dark transition-colors">
            {PAYMENTS_ENABLED ? 'Get Started Now' : 'List for Free Now'} <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </main>
  );
}
