import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Mail, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { Button } from '../components/Button';
import { toast } from 'react-toastify';

const PAGE_CONTENT = {
  about: {
    eyebrow: 'Company',
    title: 'Our Story',
    subtitle: 'Designing and curating objects built to elevate everyday life.',
    sections: [
      {
        heading: 'Built on intention',
        body: 'Nexa started with a straightforward goal: remove the clutter from modern tech and lifestyle retail. Every device, garment, and home essential in our catalog is vetted for longevity, repairability, and quiet visual harmony.',
      },
      {
        heading: 'Global design standards',
        body: 'We partner directly with leading engineering teams and independent ateliers across 10 product categories — from studio-grade laptops and audio gear to sustainably sourced apparel and ergonomic workspace tools.',
      },
    ],
  },
  sustainability: {
    eyebrow: 'Impact Report',
    title: 'Sustainability & Carbon Neutrality',
    subtitle: '100% recyclable packaging and verified carbon-offset fulfillment on every order.',
    sections: [
      {
        heading: 'Supply chain accountability',
        body: 'All fulfillment centers operate on renewable electricity, and we audit upstream manufacturing partners annually for energy intensity, recycled aluminum/textile usage, and fair labor standards.',
      },
      {
        heading: 'Zero single-use plastics',
        body: 'Every Nexa parcel ships in FSC-certified molded fiber and paper-based protective cushioning, eliminating foam inserts and poly-mailers across 100% of domestic and international routes.',
      },
    ],
  },
  careers: {
    eyebrow: 'Join Nexa',
    title: 'Careers',
    subtitle: 'We are a focused team of engineers, designers, and merchandisers.',
    sections: [
      {
        heading: 'Open Roles',
        body: 'We are currently hiring Senior Full-Stack Engineers, Industrial Product Curators, and Customer Experience Specialists across remote and hybrid hubs.',
      },
      {
        heading: 'How we work',
        body: 'Small autonomous teams, written clarity, generous learning budgets, and deep ownership over every detail our customers experience.',
      },
    ],
  },
  press: {
    eyebrow: 'Media Kit',
    title: 'Press & Newsroom',
    subtitle: 'Coverage, product announcements, and brand assets.',
    sections: [
      {
        heading: 'Featured Recognition',
        body: 'Named Editors’ Pick by Wired, Best of the Year by The Verge, and Featured Retail Experience by TechCrunch for our minimalist digital storefront.',
      },
      {
        heading: 'Media Inquiries',
        body: 'For press samples, founder interviews, or high-resolution product photography, contact press@nexastore.com.',
      },
    ],
  },
  help: {
    eyebrow: 'Support',
    title: 'Help Center',
    subtitle: 'Answers to the most common questions about orders, warranties, and accounts.',
    sections: [
      {
        heading: 'Order Tracking & Changes',
        body: 'Sign in to your Profile and open My Orders to inspect live status updates (Pending, Processing, Shipped, Delivered) for every purchase.',
      },
      {
        heading: '2-Year Extended Warranty',
        body: 'Every electronics purchase includes a standard 2-year hardware coverage plan against manufacturing defects.',
      },
    ],
  },
  shipping: {
    eyebrow: 'Fulfillment',
    title: 'Shipping Information',
    subtitle: 'Complimentary standard shipping on orders over $100.',
    sections: [
      {
        heading: 'Delivery Timelines',
        body: 'Orders placed before 2:00 PM local time ship the same business day. Standard delivery arrives in 3–5 business days; express 1–2 day air is available at checkout.',
      },
      {
        heading: 'Carbon-Offset Delivery',
        body: 'Every shipment is automatically matched with verified carbon-removal credits at zero extra cost to you.',
      },
    ],
  },
  returns: {
    eyebrow: 'Guarantee',
    title: 'Returns & Exchanges',
    subtitle: 'Hassle-free 30-day returns on all unused items.',
    sections: [
      {
        heading: '30-Day Return Window',
        body: 'Return any item in its original condition and packaging within 30 days of delivery for a full refund to your original payment method.',
      },
      {
        heading: 'Instant Exchanges',
        body: 'Need a different size or color? Initiate an exchange through your account or contact our support team for a prepaid return label.',
      },
    ],
  },
  contact: {
    eyebrow: 'Get in Touch',
    title: 'Contact Us',
    subtitle: 'Our support specialists typically respond within 2 hours.',
    isContact: true,
    sections: [],
  },
  privacy: {
    eyebrow: 'Legal',
    title: 'Privacy Policy',
    subtitle: 'How Nexa collects, uses, and protects your personal information.',
    sections: [
      {
        heading: 'Data Minimization',
        body: 'We collect only the information required to process your orders, secure your account via encrypted JWT sessions, and notify you of shipment updates.',
      },
      {
        heading: 'Your Rights',
        body: 'You may view, update, or request deletion of your account information at any time from your Account Settings or by contacting privacy@nexastore.com.',
      },
    ],
  },
  terms: {
    eyebrow: 'Legal',
    title: 'Terms of Service',
    subtitle: 'Terms governing purchases and use of the Nexa platform.',
    sections: [
      {
        heading: 'Orders & Pricing',
        body: 'All prices are listed in USD unless specified otherwise. Inventory availability is confirmed in real time when your order is submitted.',
      },
      {
        heading: 'Account Security',
        body: 'You are responsible for maintaining the confidentiality of your account credentials and for all activities occurring under your login.',
      },
    ],
  },
  cookies: {
    eyebrow: 'Legal',
    title: 'Cookie Policy',
    subtitle: 'Essential storage used for authentication and your shopping cart.',
    sections: [
      {
        heading: 'Essential Storage Only',
        body: 'Nexa uses browser localStorage exclusively to keep your shopping cart intact across visits and maintain your signed-in session tokens.',
      },
    ],
  },
};

export const InfoPage = ({ pageKey }) => {
  const data = PAGE_CONTENT[pageKey] || PAGE_CONTENT.about;
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success('Message received! Our support team will reply shortly.');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="bg-white min-h-[75vh] py-16 sm:py-24">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400 mb-3">
          {data.eyebrow}
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-neutral-950 mb-4">
          {data.title}
        </h1>
        <p className="text-lg text-neutral-600 mb-12 max-w-2xl">
          {data.subtitle}
        </p>

        {pageKey === 'sustainability' && (
          <div className="grid sm:grid-cols-3 gap-4 mb-12">
            {[
              { icon: Truck, label: '100% Carbon-Offset Shipping' },
              { icon: RotateCcw, label: '100% Recyclable Packaging' },
              { icon: ShieldCheck, label: '2-Year Product Longevity Plan' },
            ].map((item) => (
              <div key={item.label} className="p-5 rounded-2xl bg-neutral-50 border border-neutral-100 flex items-center gap-3">
                <item.icon size={20} className="text-neutral-900 shrink-0" aria-hidden="true" />
                <span className="text-sm font-medium text-neutral-800">{item.label}</span>
              </div>
            ))}
          </div>
        )}

        {data.sections.length > 0 && (
          <div className="space-y-8">
            {data.sections.map((s) => (
              <section key={s.heading} className="p-6 sm:p-8 rounded-2xl bg-neutral-50 border border-neutral-100">
                <h2 className="text-xl font-semibold text-neutral-900 mb-3">{s.heading}</h2>
                <p className="text-neutral-600 leading-relaxed">{s.body}</p>
              </section>
            ))}
          </div>
        )}

        {data.isContact && (
          <div className="bg-neutral-50 p-6 sm:p-8 rounded-2xl border border-neutral-100">
            {submitted ? (
              <div className="text-center py-8">
                <CheckCircle2 size={40} className="mx-auto text-emerald-600 mb-3" />
                <h2 className="text-xl font-semibold text-neutral-900 mb-2">Thanks for reaching out!</h2>
                <p className="text-neutral-600 text-sm mb-6">We’ve logged your inquiry and will reply via email shortly.</p>
                <Button type="button" variant="outline" onClick={() => setSubmitted(false)}>
                  Send another message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-5">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-neutral-700 mb-1.5">Full Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-2.5 bg-white border border-neutral-300 rounded-xl focus:ring-2 focus:ring-black/15 focus:border-black"
                    placeholder="Alex Rivera"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-neutral-700 mb-1.5">Email Address</label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-2.5 bg-white border border-neutral-300 rounded-xl focus:ring-2 focus:ring-black/15 focus:border-black"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="contact-msg" className="block text-sm font-medium text-neutral-700 mb-1.5">Message</label>
                  <textarea
                    id="contact-msg"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-2.5 bg-white border border-neutral-300 rounded-xl focus:ring-2 focus:ring-black/15 focus:border-black"
                    placeholder="How can we help?"
                  />
                </div>
                <Button type="submit" className="inline-flex items-center gap-2">
                  <Mail size={16} aria-hidden="true" /> Send Message
                </Button>
              </form>
            )}
          </div>
        )}

        <div className="mt-12 pt-8 border-t border-neutral-100 flex items-center justify-between">
          <Link to="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-black hover:underline">
            Browse Products <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <Link to="/" className="text-sm text-neutral-500 hover:text-black">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};
