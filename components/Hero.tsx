"use client";
import site from '@/content/site.json';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="min-h-[60vh] flex flex-col items-center justify-center text-center py-20 relative">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl sm:text-5xl font-bold mb-4 text-brand-dark dark:text-white"
      >
        {site.slogan}
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.0, delay: 0.2 }}
        className="max-w-2xl text-text-secondary dark:text-gray-300 mb-8"
      >
        {site.description}
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.4 }}
        className="flex flex-col sm:flex-row gap-4"
      >
        <a
          href="#contact"
          className="px-6 py-3 border border-highlight-gold bg-highlight-gold text-brand-dark font-medium rounded-full transition-colors duration-200 hover:bg-highlight-gold/90 hover:text-brand-dark dark:bg-transparent dark:text-highlight-gold dark:hover:bg-highlight-gold dark:hover:text-brand-dark"
        >
          {site.cta.consulting}
        </a>
        <a
          href="https://www.instagram.com/"
          className="px-6 py-3 border border-accent-mint bg-accent-mint text-brand-dark font-medium rounded-full transition-colors duration-200 hover:bg-accent-mint/80 hover:text-brand-dark dark:bg-transparent dark:text-accent-mint dark:hover:bg-accent-mint dark:hover:text-brand-dark"
        >
          {site.cta.instagram}
        </a>
        <a
          href="https://www.youtube.com/"
          className="px-6 py-3 border border-brand-dark text-brand-dark font-medium rounded-full transition-colors duration-200 hover:bg-brand-dark hover:text-white"
        >
          {site.cta.youtube}
        </a>
      </motion.div>
    </section>
  );
}
