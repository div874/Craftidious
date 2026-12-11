'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Check, Eye, ShoppingBag } from 'lucide-react';
import { useState } from 'react';
import type { Product } from '@/lib/products';
import { useCart } from './cart-context';
import QuickLookModal from './QuickLookModal';

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const [quickLookOpen, setQuickLookOpen] = useState(false);

  const handleAdd = () => {
    add(product);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  };

  const hasSecondImage = Boolean(product.hoverImage);

  return (
    <>
      <article className="group flex flex-col">
        <div
          className={`relative aspect-square bg-linen rounded-2xl overflow-hidden hover-images ${
            hasSecondImage ? 'hover-images--two' : ''
          }`}
        >
          <Link
            href={`/products/${product.slug}`}
            className="block w-full h-full relative"
            aria-label={`View ${product.name}`}
          >
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover image-one"
            />
            {product.hoverImage && (
              <Image
                src={product.hoverImage}
                alt={`${product.name} alternate view`}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover image-two"
              />
            )}
          </Link>

          {product.originalPrice && (
            <span className="absolute top-3 left-3 z-10 bg-canvas/95 text-terracotta border border-border px-2.5 py-1 text-[10px] tracking-[0.14em] uppercase font-medium rounded-sm">
              Sale
            </span>
          )}

          {/* Quick Look & Add-to-Bag bar on hover */}
          <div
            className="
              absolute inset-x-3 bottom-3 z-10 flex items-center gap-2
              opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0
              focus-within:opacity-100 focus-within:translate-y-0
              transition-all duration-200
            "
          >
            <button
              type="button"
              onClick={() => setQuickLookOpen(true)}
              className="
                flex-1 py-2.5 bg-canvas/95 text-cocoa border border-border
                text-[11px] tracking-[0.14em] uppercase font-medium
                inline-flex items-center justify-center gap-1.5
                hover:bg-cocoa hover:text-canvas hover:border-cocoa transition-colors
              "
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Quick Look</span>
            </button>

            <button
              type="button"
              onClick={handleAdd}
              aria-label={`Add ${product.name} to bag`}
              className="
                w-10 h-10 bg-canvas/95 text-cocoa border border-border
                hover:bg-cocoa hover:text-canvas hover:border-cocoa
                transition-colors flex items-center justify-center flex-shrink-0
              "
            >
              {added ? (
                <Check className="w-4 h-4" />
              ) : (
                <ShoppingBag className="w-4 h-4 stroke-[1.75]" />
              )}
            </button>
          </div>
        </div>

        {/* Centered title and price matching reference card */}
        <div className="pt-3.5 text-center px-2">
          <Link href={`/products/${product.slug}`}>
            <h3 className="font-serif text-base sm:text-lg text-cocoa group-hover:text-terracotta transition-colors leading-snug">
              {product.name}
            </h3>
          </Link>
          <p className="text-[11px] tracking-[0.14em] uppercase text-terracotta mt-0.5">
            {product.category}
          </p>

          <div className="flex items-center justify-center gap-2 mt-1.5 text-sm">
            <span className="text-charcoal font-medium">
              ₹ {product.price.toLocaleString('en-IN')}
            </span>
            {product.originalPrice && (
              <span className="text-charcoal/45 line-through text-xs">
                ₹ {product.originalPrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>
        </div>
      </article>

      <QuickLookModal
        product={quickLookOpen ? product : null}
        onClose={() => setQuickLookOpen(false)}
      />
    </>
  );
}
