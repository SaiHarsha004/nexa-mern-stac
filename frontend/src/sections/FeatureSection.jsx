import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, Shield, Leaf, ArrowRight } from 'lucide-react';

const features = [
  {
    icon: <Zap size={24} strokeWidth={1.5} aria-hidden="true" />,
    title: 'Cutting-Edge Performance',
    description: 'Every product is engineered with the latest technology to deliver blazing-fast, reliable performance.',
    to: '/products',
  },
  {
    icon: <Shield size={24} strokeWidth={1.5} aria-hidden="true" />,
    title: 'Built to Last',
    description: 'Premium materials and rigorous testing ensure products that stand the test of time with 2-year coverage.',
    to: '/help',
  },
  {
    icon: <Leaf size={24} strokeWidth={1.5} aria-hidden="true" />,
    title: 'Sustainable by Design',
    description: 'We prioritize eco-friendly manufacturing and carbon-neutral shipping on every order.',
    to: '/sustainability',
  },
];

export const FeatureSection = () => {
  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-medium tracking-[0.2em] uppercase text-neutral-400 mb-4">
            Why Us
          </p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-[-0.02em]">
            The difference is in
            <br />
            the details.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <Link
                to={feature.to}
                className="group block h-full p-8 sm:p-10 rounded-3xl bg-neutral-50 hover:bg-black transition-colors duration-500"
              >
                <div className="w-14 h-14 rounded-2xl bg-white group-hover:bg-white/10 flex items-center justify-center text-black group-hover:text-white transition-all duration-500 mb-7">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-neutral-950 group-hover:text-white transition-colors duration-500">
                  {feature.title}
                </h3>
                <p className="text-neutral-600 group-hover:text-neutral-300 leading-relaxed transition-colors duration-500 mb-7">
                  {feature.description}
                </p>
                <div className="flex items-center gap-2 text-sm font-semibold text-neutral-700 group-hover:text-white transition-colors duration-500">
                  Learn more
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" aria-hidden="true" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
