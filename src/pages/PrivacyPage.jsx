import { ScrollReveal } from '../components/ScrollReveal';

const sections = [
  {
    title: '1. Information We Collect',
    body: 'We collect information you provide directly — such as your name, email address, phone number, and property details when you register or create a listing. We also collect usage data (pages visited, search queries, device type) to improve the platform.',
  },
  {
    title: '2. How We Use Your Information',
    body: 'Your information is used to operate and improve the platform, process payments, verify seller identity, facilitate communication between buyers and sellers, and send service notifications. We do not use your data for unrelated third-party marketing.',
  },
  {
    title: '3. Sharing of Information',
    body: 'Seller contact details (phone and email) are shared only with buyers who have completed the $49.95 contact process. We do not sell your personal data to third parties. We may share data with trusted service providers (payment processors, identity verification) under strict confidentiality agreements.',
  },
  {
    title: '4. Data Security',
    body: 'We use industry-standard TLS encryption for all data in transit and AES-256 encryption for sensitive data at rest. Access to user data is restricted to authorised personnel on a need-to-know basis. However, no system is completely secure — we cannot guarantee absolute security.',
  },
  {
    title: '5. Cookies',
    body: 'We use cookies to maintain your session, remember preferences, and analyse platform usage via aggregated analytics. You can disable cookies in your browser settings, but some features may not function correctly without them.',
  },
  {
    title: '6. Your Rights',
    body: 'Under the Australian Privacy Act 1988, you have the right to access, correct, or request deletion of your personal data. To exercise these rights, contact us at privacy@bydhome.com.au. We will respond within 30 days.',
  },
  {
    title: '7. Data Retention',
    body: 'We retain your account data for as long as your account is active. Listing data may be retained for up to 7 years for legal and audit purposes. Deleted accounts are anonymised within 90 days.',
  },
  {
    title: '8. Changes to This Policy',
    body: 'We may update this Privacy Policy from time to time. We will notify you of significant changes by email or a prominent notice on the platform. Continued use after changes constitutes acceptance.',
  },
];

export default function PrivacyPage() {
  return (
    <main id="main-content">
      <section className="relative pt-32 pb-16 bg-gradient-to-br from-secondary via-secondary to-primary/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Privacy Policy</h1>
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
                Privacy questions?{' '}
                <a href="mailto:privacy@bydhome.com.au" className="text-primary font-semibold hover:underline">
                  privacy@bydhome.com.au
                </a>
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
