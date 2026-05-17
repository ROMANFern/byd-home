import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Scale, FileText, Download, Map, ChevronDown, ArrowRight, CheckCircle } from 'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';

export default function ResourcesPage() {
  const [activeState, setActiveState] = useState('NSW');

  const guides = [
    { icon: <BookOpen size={24} />, title: 'How to Sell Your House Without an Agent in Australia', excerpt: 'A comprehensive guide covering everything you need to know about private property sales across all states.', category: 'Selling' },
    { icon: <Scale size={24} />, title: 'Private Sale vs Real Estate Agent: Pros and Cons', excerpt: 'An honest comparison to help you decide the best selling approach for your situation.', category: 'Selling' },
    { icon: <FileText size={24} />, title: 'What Documents Do You Need to Sell a Property?', excerpt: 'State-by-state breakdown of required legal documents for selling property in Australia.', category: 'Legal' },
    { icon: <BookOpen size={24} />, title: 'Questions to Ask a Homeowner Before Buying', excerpt: 'Essential questions that every buyer should ask when inspecting a property or dealing directly with sellers.', category: 'Buying' },
    { icon: <Scale size={24} />, title: 'Understanding Contracts of Sale', excerpt: 'What to look for, what to negotiate, and when to seek legal advice on property contracts.', category: 'Legal' },
    { icon: <BookOpen size={24} />, title: 'How to Price Your Property Correctly', excerpt: 'Research methods, valuation tools, and pricing strategies to attract buyers and maximise your sale price.', category: 'Selling' },
  ];

  const stateInfo = {
    NSW: { name: 'New South Wales', docs: ['Contract of Sale (prepared by solicitor/conveyancer)', 'Section 149 Certificate', 'Drainage Diagram', 'Title Search', 'Zoning Certificate'], notes: 'Cooling-off period of 5 business days applies. Vendor disclosure required.' },
    VIC: { name: 'Victoria', docs: ['Section 32 Vendor\'s Statement', 'Contract of Sale', 'Title Search', 'Planning Certificate', 'Land Tax Certificate'], notes: 'Section 32 must be provided before contract is signed. Cooling-off period of 3 business days.' },
    QLD: { name: 'Queensland', docs: ['Contract of Sale (REIQ standard)', 'Title Search', 'Body Corporate Records (if applicable)', 'Pool Safety Certificate (if applicable)'], notes: 'Cooling-off period of 5 business days. Sustainability Declaration may be required.' },
    SA: { name: 'South Australia', docs: ['Contract of Sale', 'Form 1 Vendor\'s Statement', 'Title Search', 'Council Rates Certificate'], notes: 'Cooling-off period of 2 business days. Form 1 must be provided to buyer.' },
    WA: { name: 'Western Australia', docs: ['Contract of Sale (Joint Form)', 'Title Search', 'Strata Title Records (if applicable)'], notes: 'No statutory cooling-off period for private sales. Settlement typically 30-60 days.' },
    TAS: { name: 'Tasmania', docs: ['Contract of Sale', 'Property Information Sheet', 'Title Search', 'Council Rates Certificate'], notes: 'Cooling-off period applies. Property Information Sheet must be provided.' },
  };

  const downloads = [
    { name: 'Seller Checklist', desc: 'Step-by-step checklist for selling your property privately', format: 'PDF' },
    { name: 'Buyer Checklist', desc: 'Essential checklist for buyers purchasing directly', format: 'PDF' },
    { name: 'Inspection Checklist', desc: 'What to look for during property inspections', format: 'PDF' },
    { name: 'Offer Template', desc: 'Template for making a written offer on a property', format: 'PDF' },
  ];

  return (
    <main id="main-content">
      <section className="relative pt-32 pb-16 bg-gradient-to-br from-secondary via-secondary to-primary/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Your Property Resource Hub</h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">Guides, checklists, and legal information to help you buy or sell with confidence.</p>
        </div>
      </section>

      {/* Guides */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal><h2 className="text-3xl font-bold text-secondary mb-8">Featured Guides</h2></ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {guides.map((guide, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="bg-white rounded-xl p-6 border border-neutral-100 shadow-sm hover:shadow-md transition-shadow group cursor-pointer">
                  <span className="inline-block px-2.5 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-md mb-3">{guide.category}</span>
                  <div className="w-10 h-10 rounded-lg bg-accent text-primary flex items-center justify-center mb-4">{guide.icon}</div>
                  <h3 className="font-bold text-secondary mb-2 group-hover:text-primary transition-colors">{guide.title}</h3>
                  <p className="text-sm text-neutral-500 mb-4">{guide.excerpt}</p>
                  <span className="text-primary font-semibold text-sm inline-flex items-center gap-1 group-hover:gap-2 transition-all">Read More <ArrowRight size={14} /></span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* State Requirements */}
      <section className="py-16 md:py-24 bg-accent">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="text-3xl font-bold text-secondary mb-3">State-by-State Legal Requirements</h2>
            <p className="text-neutral-500 mb-8">Requirements vary by state. Select your state to see specific legal requirements.</p>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="flex flex-wrap gap-2 mb-6">
              {Object.keys(stateInfo).map(state => (
                <button key={state} onClick={() => setActiveState(state)} className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${activeState === state ? 'bg-primary text-white' : 'bg-white text-neutral-600 border border-neutral-200 hover:border-primary hover:text-primary'}`}>
                  {state}
                </button>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="bg-white rounded-2xl p-6 md:p-8 border border-neutral-100 shadow-sm">
              <h3 className="text-xl font-bold text-secondary mb-4">{stateInfo[activeState].name}</h3>
              <h4 className="text-sm font-semibold text-neutral-500 uppercase tracking-wider mb-3">Required Documents</h4>
              <ul className="space-y-2 mb-6">
                {stateInfo[activeState].docs.map((doc, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-neutral-600">
                    <CheckCircle size={16} className="text-success shrink-0 mt-0.5" /> {doc}
                  </li>
                ))}
              </ul>
              <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                <p className="text-sm text-blue-700"><strong>Note:</strong> {stateInfo[activeState].notes}</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Downloads */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal><h2 className="text-3xl font-bold text-secondary mb-8">Downloadable Resources</h2></ScrollReveal>
          <div className="grid sm:grid-cols-2 gap-4">
            {downloads.map((dl, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="bg-white rounded-xl p-5 border border-neutral-100 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow cursor-pointer group">
                  <div className="w-12 h-12 rounded-xl bg-red-50 text-primary flex items-center justify-center shrink-0"><Download size={22} /></div>
                  <div className="flex-1"><h3 className="font-semibold text-secondary group-hover:text-primary transition-colors">{dl.name}</h3><p className="text-sm text-neutral-500">{dl.desc}</p></div>
                  <span className="text-xs font-semibold text-neutral-400 bg-neutral-100 px-2 py-1 rounded">{dl.format}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-secondary text-center">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-white mb-3">Need More Help?</h2>
          <p className="text-white/70 mb-6">Our support team is always happy to assist.</p>
          <Link to="/contact" className="px-6 py-3 bg-primary text-white rounded-xl font-semibold hover:bg-primary-dark transition-colors inline-block">Contact Support</Link>
        </div>
      </section>
    </main>
  );
}
