import React, { useState, useId } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { apiClient } from '../services/apiClient';
import { toast } from 'react-toastify';

export const NewsletterSection = () => {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const inputId = useId();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    try {
      const res = await apiClient.post('/newsletter', { email: email.trim() });
      toast.success(res.data?.message || 'Subscribed to Nexa updates!');
      setSubscribed(true);
      setEmail('');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Please enter a valid email address.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-[-0.02em] mb-5">
            Stay in the loop.
          </h2>
          <p className="text-lg text-neutral-500 mb-10 max-w-md mx-auto">
            Get early access to new products, exclusive deals, and curated
            recommendations. No spam, ever.
          </p>

          {subscribed ? (
            <div className="inline-flex items-center gap-2.5 bg-emerald-50 text-emerald-800 border border-emerald-200 px-6 py-4 rounded-full text-sm font-semibold">
              <CheckCircle2 size={18} aria-hidden="true" />
              You’re on the list! Watch your inbox for our next release.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-3 max-w-md mx-auto">
              <label htmlFor={inputId} className="visually-hidden">
                Email address
              </label>
              <input
                id={inputId}
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-6 py-4 rounded-full bg-neutral-100 border border-neutral-200 outline-none text-sm text-neutral-900 placeholder:text-neutral-500 focus:ring-2 focus:ring-black/15 focus:border-black transition-all"
              />
              <button
                type="submit"
                disabled={submitting}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-black text-white px-8 py-4 rounded-full text-sm font-semibold hover:bg-neutral-800 disabled:opacity-60 transition-colors duration-300 shrink-0"
              >
                {submitting ? 'Subscribing...' : 'Subscribe'}
                <ArrowRight
                  size={14}
                  aria-hidden="true"
                  className="group-hover:translate-x-1 transition-transform duration-300"
                />
              </button>
            </form>
          )}

          <p className="text-xs text-neutral-500 mt-6">
            By subscribing, you agree to our{' '}
            <Link to="/privacy" className="underline hover:text-black">
              Privacy Policy
            </Link>
            .
          </p>
        </motion.div>
      </div>
    </section>
  );
};
