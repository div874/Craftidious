'use client';

import { motion } from 'framer-motion';

const items = [
  'Handcrafted in India',
  'Wedding Trousseau Packing',
  'Bespoke Return Gifts',
  'Handmade Torans & Hangings',
  'Personalized Celebration Hampers',
  'Festive Home Accents',
];

export default function ScrollingBanner() {
  const repeated = [...items, ...items];

  return (
    <div
      className="bg-linen border-b border-border py-3.5 overflow-hidden select-none"
      aria-label="Craftidious highlights"
    >
      <motion.div
        className="flex whitespace-nowrap gap-10 w-max"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ repeat: Infinity, duration: 28, ease: 'linear' }}
      >
        {repeated.map((label, idx) => (
          <span
            key={`${label}-${idx}`}
            className="inline-flex items-center gap-10 text-[11px] tracking-[0.22em] uppercase text-cocoa font-medium"
          >
            <span>{label}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-terracotta/70" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
