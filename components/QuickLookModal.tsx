'use client';

import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ShoppingBag, X } from 'lucide-react';
import type { Product } from '@/lib/products';
import { siteConfig } from '@/lib/site-config';
import { useCart } from './cart-context';

export default function QuickLookModal({
  product,
  onClose,
}: {
  product: Product | null;
  onClose: () => void;
}) {
  const { add } = useCart();

  return (
    <AnimatePresence>
      {product && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-charcoal/50"
            aria-hidden="true"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
            role="dialog"
            aria-modal="true"
            aria-label={`Quick look: ${product.name}`}
          >
            <div className="bg-canvas border border-border max-w-3xl w-full grid grid-cols-1 md:grid-cols-2 overflow-hidden pointer-events-auto relative">
              <button
                type="button"
                onClick={onClose}
                aria-label="Close quick look"
                className="absolute top-3 right-3 z-10 p-2 bg-canvas/90 text-cocoa hover:text-terracotta border border-border transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative aspect-square md:aspect-auto md:min-h-[380px] bg-linen">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 380px"
                  className="object-cover"
                />
              </div>

              <div className="p-6 sm:p-8 flex flex-col justify-center">
                <p className="text-[10px] tracking-[0.2em] uppercase text-terracotta font-semibold">
                  {product.category}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl text-cocoa mt-2">
                  {product.name}
                </h3>

                <div className="flex items-center gap-3 mt-3">
                  <span className="text-lg font-medium text-cocoa">
                    ₹{product.price.toLocaleString('en-IN')}
                  </span>
                  {product.originalPrice && (
                    <span className="text-sm line-through text-charcoal/45">
                      ₹{product.originalPrice.toLocaleString('en-IN')}
                    </span>
                  )}
                </div>

                <p className="mt-4 text-sm text-charcoal/80 leading-relaxed">
                  {product.description}
                </p>

                <p className="mt-3 text-[11px] text-charcoal/60">
                  Demonstration product. Custom colours, quantities, and
                  personalization are available on request.
                </p>

                <div className="mt-6 space-y-3">
                  <button
                    type="button"
                    onClick={() => {
                      add(product);
                      onClose();
                    }}
                    className="w-full py-3.5 bg-cocoa text-canvas text-xs tracking-[0.14em] uppercase hover:bg-terracotta transition-colors inline-flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Bag</span>
                  </button>

                  <div className="flex items-center justify-between pt-1 text-xs">
                    <Link
                      href={`/products/${product.slug}`}
                      onClick={onClose}
                      className="text-cocoa underline hover:text-terracotta transition-colors"
                    >
                      View Full Details
                    </Link>
                    <a
                      href={siteConfig.whatsappUrl(
                        `Hi Craftidious, I'd like to enquire about ${product.name}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-terracotta underline hover:text-cocoa transition-colors"
                    >
                      Customise via WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
