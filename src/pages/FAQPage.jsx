import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, ChevronDown, MessageCircle } from 'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';
import { faqData } from '../data/content';

export default function FAQPage() {
  const [activeTab, setActiveTab] = useState('sellers');
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaq, setOpenFaq] = useState(null);

  const currentFaqs = faqData[activeTab] || [];

  const filteredFaqs = useMemo(() => {
    if (!searchQuery) return currentFaqs;
    const q = searchQuery.toLowerCase();
    return currentFaqs.filter(f => f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q));
  }, [currentFaqs, searchQuery]);

  return (
    <main id="main-content">
      <section className="relative pt-32 pb-16 bg-gradient-to-br from-secondary via-secondary to-primary/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Frequently Asked Questions</h1>
          <p className="text-lg text-white/80 mb-8">Find answers to common questions about buying and selling with BYD Home</p>
          <div className="max-w-lg mx-auto relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input type="text" placeholder="Search questions..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-11 pr-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" id="faq-search" />
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center mb-10">
            <div className="inline-flex bg-neutral-100 rounded-xl p-1">
              {[{ key: 'sellers', label: 'For Sellers' }, { key: 'buyers', label: 'For Buyers' }, { key: 'general', label: 'General' }].map(tab => (
                <button key={tab.key} onClick={() => { setActiveTab(tab.key); setOpenFaq(null); }} className={`px-5 py-2.5 rounded-lg font-semibold text-sm transition-all ${activeTab === tab.key ? 'bg-white text-primary shadow-sm' : 'text-neutral-500 hover:text-secondary'}`}>
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {filteredFaqs.length > 0 ? (
            <div className="space-y-3">
              {filteredFaqs.map((faq, i) => (
                <ScrollReveal key={`${activeTab}-${i}`} delay={i * 50}>
                  <div className="bg-white rounded-xl border border-neutral-100 overflow-hidden">
                    <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between p-5 text-left font-semibold text-secondary hover:text-primary transition-colors">
                      <span className="pr-4">{faq.q}</span>
                      <ChevronDown size={18} className={`shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                    </button>
                    <div className={`overflow-hidden transition-all duration-300 ${openFaq === i ? 'max-h-60 pb-5' : 'max-h-0'}`}>
                      <p className="px-5 text-sm text-neutral-600 leading-relaxed">{faq.a}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-neutral-500 mb-4">No matching questions found.</p>
              <button onClick={() => setSearchQuery('')} className="text-primary font-semibold hover:underline">Clear search</button>
            </div>
          )}

          <ScrollReveal>
            <div className="mt-12 bg-accent rounded-2xl p-8 text-center border border-neutral-200">
              <MessageCircle size={32} className="mx-auto text-primary mb-3" />
              <h3 className="text-xl font-bold text-secondary mb-2">Still Have Questions?</h3>
              <p className="text-neutral-500 mb-4">Our support team is here to help.</p>
              <Link to="/contact" className="px-6 py-2.5 bg-primary text-white rounded-lg font-semibold hover:bg-primary-dark transition-colors inline-block">Contact Support</Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
