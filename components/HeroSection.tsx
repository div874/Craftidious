'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { editorialImages } from '@/lib/site-config';

const heroSlides = [
  {
    eyebrow: 'THE ART OF THOUGHTFUL GIFTING',
    headingPrefix: 'Gifts that make moments ',
    headingEmphasis: 'unforgettable.',
    description:
      "Handcrafted details, thoughtful designs and beautiful gifts for life's special celebrations.",
    primaryCta: { label: 'Explore Collections', href: '#collections' },
    secondaryCta: { label: 'Our Story', href: '#story' },
    image: editorialImages.hero.src,
    alt: editorialImages.hero.alt,
  },
  {
    eyebrow: 'WEDDING & TROUSSEAU CURATION',
    headingPrefix: 'Handcrafted for ',
    headingEmphasis: 'cherished traditions.',
    description:
      'From bespoke trousseau trays to personalized wedding favours, every piece is finished with warmth and care.',
    primaryCta: {
      label: 'Shop Trousseau',
      href: '/shop?category=Trousseau%20Packing',
    },
    secondaryCta: { label: 'Enquire Custom', href: '#custom-orders' },
    image:
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1400&q=90',
    alt: 'Indian wedding trousseau gifting arrangement (placeholder imagery)',
  },
  {
    eyebrow: 'FESTIVE HOME ACCENTS',
    headingPrefix: 'Warmth for every ',
    headingEmphasis: 'celebration.',
    description:
      'Handmade torans, decorative hangings, and curated return gifts designed to bring Indian artistry home.',
    primaryCta: {
      label: 'Explore Festive Decor',
      href: '/shop?category=Festive%20Decor',
    },
    secondaryCta: { label: 'View All', href: '/shop' },
    image:
      'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=1400&q=90',
    alt: 'Warm Indian festive decor and florals (placeholder imagery)',
  },
];

export default function HeroSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % heroSlides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const current = heroSlides[index];

  const prevSlide = () =>
    setIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  const nextSlide = () => setIndex((prev) => (prev + 1) % heroSlides.length);

  return (
    <section
      className="relative border-b border-border bg-canvas overflow-hidden"
      aria-label="Featured showcase"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left: Editorial Copy */}
        <div className="lg:col-span-6 px-4 sm:px-8 lg:px-12 py-14 sm:py-20 lg:py-28 flex flex-col justify-center items-start relative z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.eyebrow}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            >
              <p className="text-[11px] tracking-[0.22em] uppercase font-semibold text-terracotta mb-5">
                {current.eyebrow}
              </p>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] leading-[1.08] tracking-tight text-cocoa max-w-xl">
                {current.headingPrefix}
                <em className="italic font-normal text-terracotta">
                  {current.headingEmphasis}
                </em>
              </h1>

              <p className="mt-6 text-base sm:text-[17px] leading-relaxed text-charcoal/80 max-w-md">
                {current.description}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4 sm:gap-6">
                <Link
                  href={current.primaryCta.href}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-cocoa text-canvas text-xs tracking-[0.14em] uppercase hover:bg-terracotta transition-colors"
                >
                  <span>{current.primaryCta.label}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href={current.secondaryCta.href}
                  className="inline-flex items-center px-6 py-3.5 border border-cocoa/35 text-cocoa text-xs tracking-[0.14em] uppercase hover:border-cocoa hover:bg-linen/60 transition-colors"
                >
                  {current.secondaryCta.label}
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slide controls */}
          <div className="mt-12 flex items-center gap-4">
            <div className="flex items-center gap-2">
              {heroSlides.map((slide, i) => (
                <button
                  key={slide.eyebrow}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  className={`h-1.5 transition-all ${
                    i === index ? 'w-8 bg-cocoa' : 'w-2.5 bg-border hover:bg-blush'
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-1.5 ml-2">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous slide"
                className="p-1.5 border border-border text-cocoa hover:border-cocoa transition-colors"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next slide"
                className="p-1.5 border border-border text-cocoa hover:border-cocoa transition-colors"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Right: Full-bleed Editorial Photography */}
        <div className="lg:col-span-6 relative min-h-[380px] sm:min-h-[480px] lg:min-h-[620px] bg-linen overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.image}
              initial={{ opacity: 0.4, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.4 }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
              className="absolute inset-0"
            >
              <Image
                src={current.image}
                alt={current.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
          <div
            className="absolute inset-0 bg-gradient-to-t from-cocoa/20 via-transparent to-transparent pointer-events-none"
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}
