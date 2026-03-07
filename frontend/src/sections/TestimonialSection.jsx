import React from 'react';
import { motion } from 'framer-motion';

const quotes = [
  {
    text: 'The attention to detail is unmatched. Every product feels like it was designed specifically for me.',
    author: 'Wired',
    role: 'Editors\' Pick 2025',
  },
  {
    text: 'A masterclass in modern minimalism meeting incredible engineering quality.',
    author: 'The Verge',
    role: 'Best of the Year',
  },
  {
    text: 'Shopping here feels like walking into an Apple Store. Clean, curated, and premium.',
    author: 'TechCrunch',
    role: 'Featured Review',
  },
];

export const TestimonialSection = () => {
  return (
    <section className="py-32 lg:py-44 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-24"
        >
          <p className="text-sm font-medium tracking-[0.2em] uppercase text-neutral-400 mb-4">
            Press
          </p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-[-0.02em]">
            What they say.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
          {quotes.map((q, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="text-center"
            >
              <div className="text-6xl text-neutral-200 font-serif leading-none mb-6">
                "
              </div>
              <p className="text-lg md:text-xl text-neutral-600 leading-relaxed mb-10 italic">
                {q.text}
              </p>
              <div className="text-sm font-bold uppercase tracking-wider">
                {q.author}
              </div>
              <div className="text-xs text-neutral-400 mt-1">{q.role}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
