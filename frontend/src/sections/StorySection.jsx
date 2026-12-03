import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';

export const StorySection = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);

  return (
    <section ref={containerRef} className="bg-white text-black overflow-hidden py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
        {/* Text */}
        <div className="order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="max-w-lg"
          >
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-neutral-400 mb-5">
              Our Commitment
            </p>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.02] tracking-tighter mb-8">
              A lighter
              <br />
              <span className="text-neutral-400">footprint.</span>
            </h2>
            <p className="text-xl text-neutral-700 leading-relaxed font-medium mb-5">
              We've achieved carbon neutrality across our entire supply chain.
              From responsible sourcing to eco-friendly packaging, sustainability
              isn't an afterthought — it's our foundation.
            </p>
            <p className="text-lg text-neutral-500 leading-relaxed mb-10">
              Every order ships in 100% recyclable materials with carbon-offset
              delivery. Because the future deserves better.
            </p>
            <Link
              to="/sustainability"
              className="inline-block text-sm font-bold tracking-wider uppercase text-black border-b-2 border-black pb-1 hover:text-neutral-500 hover:border-neutral-500 transition-colors duration-300"
            >
              Read Our Impact Report
            </Link>
          </motion.div>
        </div>

        {/* Parallax Image */}
        <div className="order-1 lg:order-2 h-[50vh] lg:h-[75vh] w-full rounded-3xl overflow-hidden relative bg-neutral-900">
          <motion.div style={{ y: imageY }} className="absolute inset-0 h-[126%] -top-[13%]">
            <img
              src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1000"
              alt="Sustainable materials and natural stewardship"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
