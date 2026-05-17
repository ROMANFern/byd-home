import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Home, Eye, MessageCircle, Calendar, Handshake, UserPlus, Camera, Globe, Users, Clock, DollarSign, ArrowRight } from 'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';

export default function HowItWorksPage() {
  const [activeTab, setActiveTab] = useState('buyers');

  const buyerSteps = [
    { icon: <Search size={28} />, title: 'Search for Properties', desc: 'Use our powerful search tools to find properties by location, price, bedrooms, and more. Set up alerts to be notified when new properties match your criteria.' },
    { icon: <Eye size={28} />, title: 'Browse Verified Listings', desc: 'Every listing on BYD Home is from a verified property owner. View detailed descriptions, professional photos, and property documents.' },
    { icon: <MessageCircle size={28} />, title: 'Contact Sellers Directly', desc: 'Pay a one-time fee of $49.95 to access the seller\'s direct contact details. No agents, no middlemen — just you and the property owner.' },
    { icon: <Calendar size={28} />, title: 'Schedule Inspections', desc: 'Arrange property inspections directly with the seller at times that suit both parties. No waiting for open home schedules.' },
    { icon: <Handshake size={28} />, title: 'Make Your Offer', desc: 'Negotiate directly with the seller. We recommend engaging a solicitor or conveyancer to handle the legal paperwork.' },
  ];

  const sellerSteps = [
    { icon: <UserPlus size={28} />, title: 'Sign Up & Verify', desc: 'Create your account and verify your identity and property ownership. This process ensures trust and safety for all users.' },
    { icon: <Camera size={28} />, title: 'Create Your Listing', desc: 'Use our easy listing tools to add photos, write your description, set your price, and upload documents. Professional photography available.' },
    { icon: <Globe size={28} />, title: 'Get Discovered by Buyers', desc: 'Your listing reaches thousands of active buyers searching daily. Premium and Professional packages include featured placement.' },
    { icon: <MessageCircle size={28} />, title: 'Communicate Directly', desc: 'Receive enquiries from verified buyers through our secure messaging platform. Only serious buyers who\'ve paid the contact fee will reach you.' },
    { icon: <Calendar size={28} />, title: 'Schedule Inspections', desc: 'Manage inspection times through your dashboard. Arrange private viewings at your convenience.' },
    { icon: <DollarSign size={28} />, title: 'Sell & Save Thousands', desc: 'Close the deal directly with your buyer. Save 1–3.6% in agent commission — that\'s thousands of dollars back in your pocket.' },
  ];

  const steps = activeTab === 'buyers' ? buyerSteps : sellerSteps;

  return (
    <main id="main-content">
      {/* Hero */}
      <section className="relative pt-32 pb-16 bg-gradient-to-br from-secondary via-secondary to-primary/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">How BYD Home Works</h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">Whether you're buying or selling, we make direct property transactions simple, safe, and affordable.</p>
        </div>
      </section>

      {/* Tab Switcher */}
      <section className="py-12 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center mb-12">
            <div className="inline-flex bg-neutral-100 rounded-xl p-1">
              <button onClick={() => setActiveTab('buyers')} className={`px-6 py-3 rounded-lg font-semibold text-sm transition-all ${activeTab === 'buyers' ? 'bg-white text-primary shadow-sm' : 'text-neutral-500 hover:text-secondary'}`}>For Buyers</button>
              <button onClick={() => setActiveTab('sellers')} className={`px-6 py-3 rounded-lg font-semibold text-sm transition-all ${activeTab === 'sellers' ? 'bg-white text-primary shadow-sm' : 'text-neutral-500 hover:text-secondary'}`}>For Sellers</button>
            </div>
          </div>

          <div className="space-y-8">
            {steps.map((step, i) => (
              <ScrollReveal key={`${activeTab}-${i}`} delay={i * 100}>
                <div className="flex items-start gap-6">
                  <div className="flex flex-col items-center shrink-0">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">{step.icon}</div>
                    {i < steps.length - 1 && <div className="w-0.5 h-12 bg-neutral-200 mt-3" />}
                  </div>
                  <div className="pt-2">
                    <p className="text-xs font-bold text-primary uppercase tracking-wider mb-1">Step {i + 1}</p>
                    <h3 className="text-xl font-bold text-secondary mb-2">{step.title}</h3>
                    <p className="text-neutral-500 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to={activeTab === 'buyers' ? '/properties' : '/sell'} className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary text-white rounded-xl font-bold hover:bg-primary-dark transition-colors">
              {activeTab === 'buyers' ? 'Start Searching' : 'Start Selling'} <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
