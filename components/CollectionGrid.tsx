'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { collections } from '@/lib/site-config';

export default function CollectionGrid() {
  return (
    <section
      id="collections"
      className="py-20 sm:py-24 bg-canvas border-b border-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-[11px] tracking-[0.22em] uppercase font-semibold text-terracotta mb-3">
              Curated Occasions
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] leading-tight text-cocoa">
              Made for every <em className="italic font-normal">occasion.</em>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-charcoal/75 max-w-sm">
            Explore our thoughtfully curated collections.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {collections.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <Link
                href={`/shop?category=${encodeURIComponent(item.categoryParam)}`}
                className="group block"
              >
                <div className="relative aspect-[4/5] bg-linen overflow-hidden mb-4">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-xl text-cocoa group-hover:text-terracotta transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-charcoal/70 mt-1">
                      {item.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] tracking-[0.14em] uppercase text-terracotta pt-1.5 flex-shrink-0">
                    Explore
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
