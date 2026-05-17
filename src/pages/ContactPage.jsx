import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, Clock, MapPin, Send, MessageCircle } from 'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', role: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main id="main-content">
      <section className="relative pt-32 pb-16 bg-gradient-to-br from-secondary via-secondary to-primary/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">We're Here to Help</h1>
          <p className="text-lg text-white/80">Get in touch with our friendly support team</p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-3">
              <ScrollReveal>
                {submitted ? (
                  <div className="bg-success/10 rounded-2xl p-12 text-center border border-success/20">
                    <div className="w-16 h-16 rounded-full bg-success/20 text-success flex items-center justify-center mx-auto mb-4"><Send size={28} /></div>
                    <h2 className="text-2xl font-bold text-secondary mb-2">Message Sent!</h2>
                    <p className="text-neutral-600 mb-6">Thank you for contacting us. We'll get back to you within 24 hours.</p>
                    <button onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', role: '', subject: '', message: '' }); }} className="px-6 py-2.5 bg-primary text-white rounded-lg font-semibold hover:bg-primary-dark transition-colors">Send Another Message</button>
                  </div>
                ) : (
                  <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 p-6 md:p-8">
                    <h2 className="text-2xl font-bold text-secondary mb-6">Send Us a Message</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="contact-name" className="block text-sm font-medium text-secondary mb-1.5">Name *</label>
                          <input id="contact-name" type="text" required value={form.name} onChange={(e) => setForm(p => ({ ...p, name: e.target.value }))} className="w-full px-4 py-2.5 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary" />
                        </div>
                        <div>
                          <label htmlFor="contact-email" className="block text-sm font-medium text-secondary mb-1.5">Email *</label>
                          <input id="contact-email" type="email" required value={form.email} onChange={(e) => setForm(p => ({ ...p, email: e.target.value }))} className="w-full px-4 py-2.5 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary" />
                        </div>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="contact-phone" className="block text-sm font-medium text-secondary mb-1.5">Phone</label>
                          <input id="contact-phone" type="tel" value={form.phone} onChange={(e) => setForm(p => ({ ...p, phone: e.target.value }))} className="w-full px-4 py-2.5 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary" />
                        </div>
                        <div>
                          <label htmlFor="contact-role" className="block text-sm font-medium text-secondary mb-1.5">I am a</label>
                          <select id="contact-role" value={form.role} onChange={(e) => setForm(p => ({ ...p, role: e.target.value }))} className="w-full px-4 py-2.5 border border-neutral-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary">
                            <option value="">Select...</option>
                            <option value="buyer">Buyer</option>
                            <option value="seller">Seller</option>
                            <option value="other">Other</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label htmlFor="contact-subject" className="block text-sm font-medium text-secondary mb-1.5">Subject *</label>
                        <input id="contact-subject" type="text" required value={form.subject} onChange={(e) => setForm(p => ({ ...p, subject: e.target.value }))} className="w-full px-4 py-2.5 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary" />
                      </div>
                      <div>
                        <label htmlFor="contact-message" className="block text-sm font-medium text-secondary mb-1.5">Message *</label>
                        <textarea id="contact-message" required rows={5} value={form.message} onChange={(e) => setForm(p => ({ ...p, message: e.target.value }))} className="w-full px-4 py-2.5 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary resize-none" />
                      </div>
                      <button type="submit" className="w-full px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary-dark transition-colors flex items-center justify-center gap-2">
                        <Send size={18} /> Send Message
                      </button>
                    </form>
                  </div>
                )}
              </ScrollReveal>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-6">
              <ScrollReveal delay={200}>
                <div className="bg-white rounded-2xl p-6 border border-neutral-100 shadow-sm space-y-5">
                  <h3 className="text-lg font-bold text-secondary">Contact Information</h3>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0"><Mail size={18} /></div>
                    <div><p className="text-sm font-medium text-secondary">Email</p><p className="text-sm text-neutral-500">support@bydhome.com.au</p></div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0"><Phone size={18} /></div>
                    <div><p className="text-sm font-medium text-secondary">Phone</p><p className="text-sm text-neutral-500">1300 BYD HOME (1300 293 466)</p></div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0"><Clock size={18} /></div>
                    <div><p className="text-sm font-medium text-secondary">Business Hours</p><p className="text-sm text-neutral-500">Mon - Fri: 9:00 AM - 6:00 PM AEST</p><p className="text-sm text-neutral-500">Sat: 9:00 AM - 1:00 PM AEST</p></div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0"><MessageCircle size={18} /></div>
                    <div><p className="text-sm font-medium text-secondary">Response Time</p><p className="text-sm text-neutral-500">We typically respond within 24 hours</p></div>
                  </div>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={300}>
                <div className="bg-accent rounded-2xl p-6 border border-neutral-200">
                  <h3 className="text-lg font-bold text-secondary mb-3">Before You Contact Us</h3>
                  <p className="text-sm text-neutral-600 mb-4">Check our FAQ — your question might already be answered!</p>
                  <Link to="/faq" className="text-primary font-semibold text-sm hover:underline">Visit FAQ →</Link>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
