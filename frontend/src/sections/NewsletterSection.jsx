import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export const NewsletterSection = () => {
  const [email, setEmail] = useState('');

  return (
    <section className="py-32 bg-white">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-[-0.02em] mb-6">
            Stay in the loop.
          </h2>
          <p className="text-lg text-neutral-500 mb-12 max-w-md mx-auto">
            Get early access to new products, exclusive deals, and curated
            recommendations. No spam, ever.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full px-6 py-4 rounded-full bg-neutral-100 border-none outline-none text-sm placeholder:text-neutral-400 focus:ring-2 focus:ring-black/10 transition-shadow"
            />
            <button className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-black text-white px-8 py-4 rounded-full text-sm font-semibold hover:bg-neutral-800 transition-colors duration-300 shrink-0">
              Subscribe
              <ArrowRight
                size={14}
                className="group-hover:translate-x-1 transition-transform duration-300"
              />
            </button>
          </div>

          <p className="text-xs text-neutral-400 mt-6">
            By subscribing, you agree to our Privacy Policy.
          </p>
        </motion.div>
      </div>
    </section>
  );
};
