import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { value: '60+', label: 'Premium Products' },
  { value: '6', label: 'Categories' },
  { value: '4.8', label: 'Avg. Rating' },
  { value: '24/7', label: 'Support' },
];

export const AboutSection = () => {
  return (
    <section className="py-32 lg:py-44 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-sm font-medium tracking-[0.2em] uppercase text-neutral-400 mb-6">
              Our Philosophy
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-[3.5rem] font-bold leading-[1.1] tracking-[-0.02em] mb-8">
              Crafted with
              <br />
              intention.
            </h2>
            <p className="text-lg text-neutral-500 leading-relaxed mb-6 max-w-lg">
              We believe technology should be beautiful, accessible, and
              purposeful. Every product in our collection is selected for its
              exceptional design, build quality, and lasting value.
            </p>
            <p className="text-lg text-neutral-500 leading-relaxed max-w-lg">
              From the materials we source to the brands we partner with, everything
              reflects our commitment to a higher standard.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-6 mt-16 pt-12 border-t border-neutral-100">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <div className="text-2xl md:text-3xl font-bold tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-xs text-neutral-400 mt-1 uppercase tracking-wider">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1 }}
            className="relative aspect-[4/5] overflow-hidden rounded-3xl"
          >
            <img
              src="https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&q=80&w=800"
              alt="Design philosophy"
              className="absolute inset-0 w-full h-full object-cover grayscale-[0.3] hover:grayscale-0 transition-all duration-1000"
              loading="lazy"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
