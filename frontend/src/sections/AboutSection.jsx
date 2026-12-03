import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { value: '60+', label: 'Curated Products' },
  { value: '10', label: 'Categories' },
  { value: '4.8', label: 'Avg. Rating' },
  { value: '24/7', label: 'Support' },
];

export const AboutSection = () => {
  return (
    <section className="py-24 lg:py-36 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-sm font-medium tracking-[0.2em] uppercase text-neutral-400 mb-5">
              Our Philosophy
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-[3.5rem] font-bold leading-[1.1] tracking-[-0.02em] mb-7">
              Crafted with
              <br />
              intention.
            </h2>
            <p className="text-lg text-neutral-600 leading-relaxed mb-5 max-w-lg">
              We believe everyday essentials should be beautiful, capable, and
              purposeful. Every item in our collection is selected for its
              exceptional design, build quality, and lasting value.
            </p>
            <p className="text-lg text-neutral-500 leading-relaxed max-w-lg">
              From the materials we source to the brands we partner with, everything
              reflects our commitment to a higher standard.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-12 pt-10 border-t border-neutral-100">
              {stats.map((stat, i) => (
                <div key={i}>
                  <div className="text-2xl md:text-3xl font-bold tracking-tight text-neutral-950">
                    {stat.value}
                  </div>
                  <div className="text-xs text-neutral-500 mt-1 uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-neutral-100"
          >
            <img
              src="https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&q=80&w=1200"
              alt="Minimalist workspace and precision electronics"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              loading="lazy"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
