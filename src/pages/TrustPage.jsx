import { Shield, CheckCircle, Lock, AlertTriangle, Users, HeartHandshake } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ScrollReveal } from '../components/ScrollReveal';

const pillars = [
  {
    icon: <Shield size={28} />,
    title: 'Verified Sellers',
    body: 'Every seller completes an identity check and must prove property ownership before a listing goes live. Look for the Verified Seller badge on every listing.',
  },
  {
    icon: <Lock size={28} />,
    title: 'Secure Payments',
    body: 'All payments are processed via PCI-DSS compliant infrastructure. We never store your card details. Buyer contact fees are held securely until the transaction is confirmed.',
  },
  {
    icon: <CheckCircle size={28} />,
    title: 'Listing Accuracy',
    body: 'We monitor listings for accuracy and flag suspicious content. Sellers who provide misleading information are removed from the platform and may face legal consequences.',
  },
  {
    icon: <Users size={28} />,
    title: 'Direct Communication',
    body: 'Our in-platform messaging keeps a clear record of all communication between buyers and sellers, providing a transparent paper trail if disputes arise.',
  },
  {
    icon: <HeartHandshake size={28} />,
    title: 'Buyer Protections',
    body: 'If a seller is unresponsive for 7 days after you pay the contact fee, we issue a full refund. Our support team reviews every complaint within 24 hours.',
  },
  {
    icon: <AlertTriangle size={28} />,
    title: 'Report a Concern',
    body: 'Spotted a suspicious listing or user? Use the Report button on any listing or contact our Trust & Safety team directly. All reports are reviewed within 24 hours.',
  },
];

const tips = [
  'Always engage a licensed conveyancer or solicitor before signing any contract.',
  'Never pay a deposit directly to a seller outside of the formal conveyancing process.',
  'Request a building and pest inspection report before committing to a purchase.',
  'Verify the contract of sale with your solicitor before exchange.',
  'Be cautious of sellers who pressure you to act quickly or skip legal steps.',
];

export default function TrustPage() {
  return (
    <main id="main-content">
      <section className="relative pt-32 pb-16 bg-gradient-to-br from-secondary via-secondary to-primary/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Trust & Safety</h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            How we protect buyers and sellers on Australia's direct property marketplace.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-secondary mb-3">Our Safety Pillars</h2>
              <p className="text-neutral-500 max-w-xl mx-auto">BYD Home is built around transparency and accountability at every step.</p>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {pillars.map((p, i) => (
              <ScrollReveal key={i} delay={i * 80}>
                <div className="bg-white rounded-xl p-6 border border-neutral-100 shadow-sm h-full">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                    {p.icon}
                  </div>
                  <h3 className="font-bold text-secondary mb-2">{p.title}</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">{p.body}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div className="bg-accent rounded-2xl p-8 border border-neutral-200 mb-10">
              <h2 className="text-2xl font-bold text-secondary mb-5">Safe Buying Tips</h2>
              <ul className="space-y-3">
                {tips.map((tip, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-neutral-600">
                    <CheckCircle size={16} className="text-success shrink-0 mt-0.5" />
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="bg-white rounded-xl p-8 border border-neutral-100 shadow-sm text-center">
              <AlertTriangle size={32} className="mx-auto text-primary mb-3" />
              <h3 className="text-xl font-bold text-secondary mb-2">Report a Safety Issue</h3>
              <p className="text-neutral-500 mb-5 max-w-md mx-auto text-sm">
                If you encounter a suspicious listing, fraudulent user, or any safety concern, please let us know immediately.
              </p>
              <Link
                to="/contact"
                className="px-6 py-2.5 bg-primary text-white rounded-lg font-semibold hover:bg-primary-dark transition-colors inline-block"
              >
                Contact Trust & Safety
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
