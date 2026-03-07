import React from 'react';
import { motion } from 'framer-motion';

export const StorySection = () => {
  return (
    <section className="bg-black text-white overflow-hidden">
      <div className="grid lg:grid-cols-2 min-h-[80vh]">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="relative h-[50vh] lg:h-auto overflow-hidden"
        >
          <img
            src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1000"
            alt="Sustainability"
            className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-[2s]"
            loading="lazy"
          />
        </motion.div>

        {/* Text */}
        <div className="flex items-center px-8 lg:px-20 py-20 lg:py-32">
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="max-w-lg"
          >
            <p className="text-sm font-medium tracking-[0.2em] uppercase text-neutral-500 mb-6">
              Our Commitment
            </p>
            <h2 className="text-4xl md:text-5xl font-bold leading-[1.1] tracking-[-0.02em] mb-8">
              A lighter
              <br />
              footprint.
            </h2>
            <p className="text-lg text-neutral-400 leading-relaxed mb-6">
              We've achieved carbon neutrality across our entire supply chain.
              From responsible sourcing to eco-friendly packaging, sustainability
              isn't an afterthought — it's our foundation.
            </p>
            <p className="text-lg text-neutral-400 leading-relaxed mb-12">
              Every order ships in 100% recyclable materials with carbon-offset
              delivery. Because the future deserves better.
            </p>
            <button className="text-sm font-medium tracking-wider uppercase text-white border-b border-white/30 pb-1 hover:border-white transition-colors duration-500">
              Read Our Impact Report
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
