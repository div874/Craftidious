'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { editorialImages } from '@/lib/site-config';

export default function BrandStory() {
  return (
    <section
      id="story"
      className="bg-linen border-y border-border overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left: Craftsmanship Photograph */}
        <div className="lg:col-span-6 relative min-h-[360px] sm:min-h-[460px] lg:min-h-[540px] bg-canvas">
          <Image
            src={editorialImages.brandStory.src}
            alt={editorialImages.brandStory.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        {/* Right: Editorial Story Copy */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-6 px-4 sm:px-10 lg:px-16 py-16 sm:py-20 lg:py-24 flex flex-col justify-center items-start"
        >
          <p className="text-[11px] tracking-[0.22em] uppercase font-semibold text-terracotta mb-4">
            THE CRAFTIDIOUS STORY
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] leading-[1.14] text-cocoa max-w-md">
            Every little detail{' '}
            <em className="italic font-normal">tells a story.</em>
          </h2>

          <p className="mt-6 text-sm sm:text-base leading-[1.85] text-charcoal/80 max-w-md">
            We believe the most beautiful gifts are the ones that carry thought,
            creativity and a personal touch. At Craftidious, we bring traditional
            inspiration and thoughtful craftsmanship together to make every
            celebration special.
          </p>

          <Link
            href="#craftsmanship"
            className="mt-8 inline-flex items-center px-7 py-3.5 border border-cocoa text-cocoa text-xs tracking-[0.14em] uppercase hover:bg-cocoa hover:text-canvas transition-colors"
          >
            Discover Our Story
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
