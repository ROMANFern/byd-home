import { Link } from 'react-router-dom';
import { Heart, Shield, Lightbulb, Eye, Users, ArrowRight, CheckCircle, Lock, UserCheck, CreditCard } from 'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';

export default function AboutPage() {
  const values = [
    { icon: <Eye size={24} />, title: 'Transparency', desc: 'No hidden fees, no fine print. What you see is what you get.' },
    { icon: <Shield size={24} />, title: 'Trust', desc: 'Verified sellers and secure transactions keep everyone safe.' },
    { icon: <Users size={24} />, title: 'Empowerment', desc: 'We give property owners the tools to sell confidently.' },
    { icon: <Lightbulb size={24} />, title: 'Innovation', desc: 'Modern technology making property transactions simpler.' },
    { icon: <Heart size={24} />, title: 'Customer-First', desc: 'Every decision we make starts with our users in mind.' },
  ];

  const trustItems = [
    { icon: <UserCheck size={24} />, title: 'Seller Verification', desc: 'Every seller verifies their identity and property ownership before listing.' },
    { icon: <Shield size={24} />, title: 'Buyer Pre-Qualification', desc: 'Contact fees ensure only serious, committed buyers reach sellers.' },
    { icon: <CreditCard size={24} />, title: 'Secure Payments', desc: 'All payments processed through bank-grade encrypted systems.' },
    { icon: <Lock size={24} />, title: 'Data Privacy', desc: 'Your personal information is protected and never sold to third parties.' },
  ];

  return (
    <main id="main-content">
      <section className="relative pt-32 pb-16 bg-gradient-to-br from-secondary via-secondary to-primary/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Changing the Way Australia<br />Buys and Sells Property</h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">We believe everyone deserves the right to sell their property directly, without paying thousands in unnecessary commission.</p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="text-3xl font-bold text-secondary mb-6">Our Story</h2>
            <div className="prose prose-lg text-neutral-600 space-y-4">
              <p>BYD Home was born from a simple frustration: why should selling your property cost tens of thousands of dollars in agent commission? In an age where technology empowers us to do so much ourselves, the traditional real estate model felt outdated.</p>
              <p>Founded in 2024 by a team of property enthusiasts and technology innovators, BYD Home set out to create Australia's most transparent and affordable property marketplace. Our platform connects buyers and sellers directly — no middlemen, no inflated fees, just honest property transactions.</p>
              <p>Today, we've helped thousands of Australians save millions in commission fees, and we're just getting started. Our mission is to make direct property sales the new normal.</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal><div className="text-center mb-12"><h2 className="text-3xl font-bold text-secondary mb-3">Our Values</h2></div></ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {values.map((v, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="bg-white rounded-xl p-6 text-center border border-neutral-100 shadow-sm">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4">{v.icon}</div>
                  <h3 className="font-bold text-secondary mb-2">{v.title}</h3>
                  <p className="text-sm text-neutral-500">{v.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal><div className="text-center mb-12"><h2 className="text-3xl font-bold text-secondary mb-3">Trust & Safety</h2><p className="text-neutral-500 max-w-2xl mx-auto">We take the safety and security of every transaction seriously.</p></div></ScrollReveal>
          <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {trustItems.map((item, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="flex items-start gap-4 p-6 bg-white rounded-xl border border-neutral-100 shadow-sm">
                  <div className="w-12 h-12 rounded-xl bg-success/10 text-success flex items-center justify-center shrink-0">{item.icon}</div>
                  <div><h3 className="font-bold text-secondary mb-1">{item.title}</h3><p className="text-sm text-neutral-500">{item.desc}</p></div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-secondary text-center">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-white mb-4">Join Thousands of Australians Selling Direct</h2>
          <Link to="/sell" className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary text-white rounded-xl font-bold hover:bg-primary-dark transition-colors">Get Started <ArrowRight size={18} /></Link>
        </div>
      </section>
    </main>
  );
}
