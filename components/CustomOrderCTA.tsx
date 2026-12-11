'use client';

import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';

export default function CustomOrderCTA() {
  return (
    <section
      id="custom-orders"
      className="py-20 sm:py-24 bg-linen border-b border-border"
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl mx-auto px-4 sm:px-6 text-center"
      >
        <p className="text-[11px] tracking-[0.22em] uppercase font-semibold text-terracotta mb-4">
          Bespoke &amp; Bulk Orders
        </p>

        <h2 className="font-serif text-3xl sm:text-5xl text-cocoa leading-tight">
          Let&rsquo;s make it <em className="italic font-normal">personal.</em>
        </h2>

        <p className="mt-5 text-sm sm:text-base text-charcoal/80 leading-relaxed max-w-xl mx-auto">
          From wedding favours to personalized celebration gifts, let&rsquo;s
          create something special for your occasion.
        </p>

        <div className="mt-9">
          <a
            href={siteConfig.whatsappUrl(
              "Hi Craftidious, I'd love to discuss a custom or bulk gifting order."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-cocoa text-canvas text-xs tracking-[0.16em] uppercase hover:bg-terracotta transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Enquire on WhatsApp</span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
