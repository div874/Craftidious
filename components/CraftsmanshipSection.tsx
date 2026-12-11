'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { craftsmanshipPillars } from '@/lib/site-config';

export default function CraftsmanshipSection() {
  return (
    <section
      id="craftsmanship"
      className="py-20 sm:py-24 bg-canvas border-b border-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl mb-12">
          <p className="text-[11px] tracking-[0.22em] uppercase font-semibold text-terracotta mb-3">
            The Craft
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] leading-tight text-cocoa">
            Rooted in tradition,{' '}
            <em className="italic font-normal">finished by hand.</em>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {craftsmanshipPillars.map((pillar, idx) => (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="group"
            >
              <div className="relative aspect-[3/4] bg-linen overflow-hidden mb-4">
                <Image
                  src={pillar.image}
                  alt={pillar.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
              <h3 className="font-serif text-xl text-cocoa">{pillar.title}</h3>
              <p className="mt-1.5 text-sm text-charcoal/75 leading-relaxed">
                {pillar.caption}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
