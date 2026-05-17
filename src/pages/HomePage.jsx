import { Link } from 'react-router-dom';
import { Search, Home, Users, MessageCircle, DollarSign, Shield, TrendingUp, Award, ArrowRight } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import CommissionCalculator from '../components/CommissionCalculator';
import PropertyCard from '../components/PropertyCard';
import StatsCounter from '../components/StatsCounter';
import TestimonialCarousel from '../components/TestimonialCarousel';
import { ScrollReveal } from '../components/ScrollReveal';
import { properties } from '../data/properties';
import { testimonials } from '../data/content';

export default function HomePage() {
  const featuredProperties = properties.slice(0, 6);
  const stats = [
    { value: 2450, label: 'Active Listings', icon: <Home size={28} />, suffix: '+' },
    { value: 12500000, label: 'Commission Saved', prefix: '$', icon: <DollarSign size={28} /> },
    { value: 1850, label: 'Successful Sales', icon: <TrendingUp size={28} />, suffix: '+' },
    { value: 4800, label: 'Verified Users', icon: <Shield size={28} />, suffix: '+' },
  ];

  const buyerSteps = [
    { icon: <Search size={24} />, title: 'Search', desc: 'Browse thousands of verified listings across Australia' },
    { icon: <Home size={24} />, title: 'View', desc: 'Explore detailed property information and photos' },
    { icon: <MessageCircle size={24} />, title: 'Contact', desc: 'Connect directly with the property owner' },
    { icon: <Award size={24} />, title: 'Buy', desc: 'Negotiate and purchase with full transparency' },
  ];

  const sellerSteps = [
    { icon: <Home size={24} />, title: 'List', desc: 'Create your professional property listing in minutes' },
    { icon: <Users size={24} />, title: 'Connect', desc: 'Receive enquiries from verified, serious buyers' },
    { icon: <MessageCircle size={24} />, title: 'Sell', desc: 'Negotiate directly and close the deal' },
    { icon: <DollarSign size={24} />, title: 'Save', desc: 'Keep thousands in commission savings' },
  ];

  return (
    <main id="main-content">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&h=1080&fit=crop')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-br from-secondary/80 via-secondary/60 to-primary/40" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 w-full">
          <div className="text-center mb-10 animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
              Sell Direct. <span className="text-primary-light">Save More.</span>
            </h1>
            <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
              Australia's direct property marketplace. No agent commission. Connect buyers and sellers directly.
            </p>
          </div>
          <div className="max-w-4xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <SearchBar variant="hero" />
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6 mt-8 text-white/70 text-sm animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <span className="flex items-center gap-1.5"><Shield size={14} /> Verified Sellers</span>
            <span className="flex items-center gap-1.5"><DollarSign size={14} /> No Commission</span>
            <span className="flex items-center gap-1.5"><Users size={14} /> Direct Communication</span>
          </div>
        </div>
      </section>

      {/* Commission Calculator */}
      <section className="py-16 md:py-24 bg-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <CommissionCalculator />
          </ScrollReveal>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-3">How It Works</h2>
              <p className="text-neutral-500 max-w-2xl mx-auto">Whether you're buying or selling, BYD Home makes property transactions simple, transparent, and affordable.</p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
            {/* Buyers */}
            <ScrollReveal delay={100}>
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-neutral-100">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center"><Search size={20} /></div>
                  <h3 className="text-xl font-bold text-secondary">For Buyers</h3>
                </div>
                <div className="space-y-5">
                  {buyerSteps.map((step, i) => (
                    <div key={i} className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center shrink-0 text-sm font-bold">{i + 1}</div>
                      <div>
                        <p className="font-semibold text-secondary">{step.title}</p>
                        <p className="text-sm text-neutral-500">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Link to="/properties" className="inline-flex items-center gap-2 mt-6 text-blue-500 font-semibold hover:gap-3 transition-all">
                  Start Searching <ArrowRight size={16} />
                </Link>
              </div>
            </ScrollReveal>

            {/* Sellers */}
            <ScrollReveal delay={200}>
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-neutral-100">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center"><DollarSign size={20} /></div>
                  <h3 className="text-xl font-bold text-secondary">For Sellers</h3>
                </div>
                <div className="space-y-5">
                  {sellerSteps.map((step, i) => (
                    <div key={i} className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 text-sm font-bold">{i + 1}</div>
                      <div>
                        <p className="font-semibold text-secondary">{step.title}</p>
                        <p className="text-sm text-neutral-500">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Link to="/sell" className="inline-flex items-center gap-2 mt-6 text-primary font-semibold hover:gap-3 transition-all">
                  Start Selling <ArrowRight size={16} />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-16 md:py-24 bg-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex items-end justify-between mb-10">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-2">Featured Properties</h2>
                <p className="text-neutral-500">Discover the latest listings from verified sellers across Australia</p>
              </div>
              <Link to="/properties" className="hidden md:inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
                View All <ArrowRight size={16} />
              </Link>
            </div>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProperties.map((property, i) => (
              <ScrollReveal key={property.id} delay={i * 100}>
                <PropertyCard property={property} />
              </ScrollReveal>
            ))}
          </div>
          <div className="text-center mt-8 md:hidden">
            <Link to="/properties" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary-dark transition-colors">
              View All Properties <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-3">Trusted by Thousands</h2>
              <p className="text-neutral-500">Join Australia's fastest-growing direct property marketplace</p>
            </div>
          </ScrollReveal>
          <StatsCounter stats={stats} />
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 bg-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-3">What Our Users Say</h2>
              <p className="text-neutral-500">Real stories from real Australians who've sold and bought with BYD Home</p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <TestimonialCarousel testimonials={testimonials} />
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
