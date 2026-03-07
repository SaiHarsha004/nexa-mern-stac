import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Shield, Leaf, ArrowRight } from 'lucide-react';

const features = [
  {
    icon: <Zap size={24} strokeWidth={1.5} />,
    title: 'Cutting-Edge Performance',
    description: 'Every product is engineered with the latest technology to deliver blazing-fast, reliable performance.',
  },
  {
    icon: <Shield size={24} strokeWidth={1.5} />,
    title: 'Built to Last',
    description: 'Premium materials and rigorous testing ensure products that stand the test of time.',
  },
  {
    icon: <Leaf size={24} strokeWidth={1.5} />,
    title: 'Sustainable by Design',
    description: 'We prioritize eco-friendly manufacturing and carbon-neutral shipping on every order.',
  },
];

export const FeatureSection = () => {
  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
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

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group p-10 rounded-3xl bg-neutral-50 hover:bg-black transition-colors duration-500 cursor-default"
            >
              <div className="w-14 h-14 rounded-2xl bg-white group-hover:bg-white/10 flex items-center justify-center text-black group-hover:text-white transition-all duration-500 mb-8">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-4 group-hover:text-white transition-colors duration-500">
                {feature.title}
              </h3>
              <p className="text-neutral-500 group-hover:text-neutral-400 leading-relaxed transition-colors duration-500 mb-8">
                {feature.description}
              </p>
              <div className="flex items-center gap-2 text-sm font-medium text-neutral-400 group-hover:text-white transition-colors duration-500">
                Learn more
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
