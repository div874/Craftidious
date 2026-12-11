'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const promos = [
  {
    eyebrow: 'Bridal & Ceremonial',
    title: 'Wedding Trousseau Packing',
    subtitle: 'Handcrafted trays, saree wraps & bespoke presentation boxes.',
    cta: 'Shop Trousseau',
    href: '/shop?category=Trousseau%20Packing',
    image:
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=85',
    alt: 'Wedding trousseau gift packing (placeholder imagery)',
  },
  {
    eyebrow: 'Doorways & Corners',
    title: 'Handmade Torans & Decor',
    subtitle: 'Traditional Indian festive accents finished by hand.',
    cta: 'Explore Decor',
    href: '/shop?category=Toran%20%26%20Hangings',
    image:
      'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=1000&q=85',
    alt: 'Handmade festive toran and home decor (placeholder imagery)',
  },
];

export default function PromoBanners() {
  return (
    <section className="py-12 sm:py-16 bg-canvas border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        {promos.map((promo, idx) => (
          <motion.div
            key={promo.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
          >
            <Link
              href={promo.href}
              className="group relative block aspect-[16/10] sm:aspect-[16/11] bg-linen overflow-hidden"
            >
              <Image
                src={promo.image}
                alt={promo.alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-cocoa/80 via-cocoa/30 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-canvas">
                <p className="text-[10px] tracking-[0.22em] uppercase text-blush font-semibold mb-2">
                  {promo.eyebrow}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl text-white leading-tight">
                  {promo.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-canvas/85 max-w-sm">
                  {promo.subtitle}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-xs tracking-[0.14em] uppercase text-white border-b border-blush pb-1 group-hover:border-white transition-colors">
                  <span>{promo.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
