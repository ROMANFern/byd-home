import { ScrollReveal } from '../components/ScrollReveal';

const sections = [
  {
    title: '1. Acceptance of Terms',
    body: 'By accessing or using BYD Home, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using this platform.',
  },
  {
    title: '2. Platform Description',
    body: 'BYD Home is a direct property marketplace that connects property sellers and buyers in Australia. We provide tools for listing, searching, and facilitating communication between parties. BYD Home is not a licensed real estate agent and does not act as one.',
  },
  {
    title: '3. Seller Responsibilities',
    body: 'Sellers must be the legal owner or authorised representative of any property listed. All information provided must be accurate and current. Sellers are responsible for compliance with all applicable state and territory laws regarding private property sales, including preparation of contracts and vendor disclosure statements.',
  },
  {
    title: '4. Buyer Responsibilities',
    body: 'Buyers are responsible for conducting their own due diligence prior to purchasing any property. BYD Home strongly recommends engaging a licensed conveyancer or solicitor to review all contracts before signing. The $49.95 contact fee is non-refundable except as described in our refund policy.',
  },
  {
    title: '5. Listing Fees & Payments',
    body: 'Listing fees are charged as one-time, upfront payments. There is no commission on the sale of your property. All fees are in Australian Dollars (AUD) and inclusive of GST where applicable. Payments are processed securely through our payment provider.',
  },
  {
    title: '6. Prohibited Conduct',
    body: 'You must not post false, misleading, or fraudulent listings. You must not use the platform to harass, spam, or defraud other users. BYD Home reserves the right to remove any listing and suspend any account that violates these terms.',
  },
  {
    title: '7. Limitation of Liability',
    body: 'BYD Home provides this platform on an "as is" basis and makes no warranties regarding the accuracy of any listing. To the maximum extent permitted by law, BYD Home is not liable for any loss or damage arising from your use of the platform or any property transaction facilitated through it.',
  },
  {
    title: '8. Changes to Terms',
    body: 'We may update these Terms at any time. Continued use of the platform after changes constitutes acceptance of the new Terms. We will notify registered users of material changes via email.',
  },
];

export default function TermsPage() {
  return (
    <main id="main-content">
      <section className="relative pt-32 pb-16 bg-gradient-to-br from-secondary via-secondary to-primary/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Terms of Service</h1>
          <p className="text-white/70 text-sm">Last updated: 1 January 2026</p>
        </div>
      </section>

      <section className="py-12 md:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {sections.map((s, i) => (
            <ScrollReveal key={i} delay={i * 50}>
              <div className="bg-white rounded-xl p-6 border border-neutral-100 shadow-sm">
                <h2 className="text-lg font-bold text-secondary mb-3">{s.title}</h2>
                <p className="text-neutral-600 leading-relaxed text-sm">{s.body}</p>
              </div>
            </ScrollReveal>
          ))}

          <ScrollReveal>
            <div className="bg-accent rounded-xl p-6 border border-neutral-200 text-center">
              <p className="text-neutral-500 text-sm">
                Questions about these terms?{' '}
                <a href="/contact" className="text-primary font-semibold hover:underline">
                  Contact our support team
                </a>
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
