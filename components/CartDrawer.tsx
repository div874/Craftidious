'use client';

import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from './cart-context';

export default function CartDrawer() {
  const { items, count, subtotal, isDrawerOpen, closeDrawer, remove, setQty } =
    useCart();

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
            className="fixed inset-0 z-40 bg-charcoal/40"
            aria-hidden="true"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.28, ease: 'easeOut' }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-canvas border-l border-border flex flex-col"
            aria-label="Shopping bag"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-border">
              <div>
                <p className="text-[10px] tracking-[0.2em] uppercase text-terracotta font-semibold">
                  Your Selection
                </p>
                <h2 className="font-serif text-xl text-cocoa mt-0.5">
                  Shopping Bag ({count})
                </h2>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close shopping bag"
                className="p-2 text-cocoa hover:text-terracotta transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <ShoppingBag className="w-8 h-8 text-blush mb-4 stroke-[1.5]" />
                  <p className="font-serif text-lg text-cocoa mb-2">
                    Your bag is currently empty
                  </p>
                  <p className="text-sm text-charcoal/70 max-w-xs mb-6">
                    Explore our handcrafted gifting collections and add pieces to
                    your selection.
                  </p>
                  <Link
                    href="/shop"
                    onClick={closeDrawer}
                    className="px-6 py-3 bg-cocoa text-canvas text-xs tracking-[0.14em] uppercase hover:bg-terracotta transition-colors"
                  >
                    Explore Shop
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-border">
                  {items.map(({ product, quantity }) => (
                    <li key={product.id} className="py-5 flex gap-4">
                      <Link
                        href={`/products/${product.slug}`}
                        onClick={closeDrawer}
                        className="relative w-20 h-24 bg-linen flex-shrink-0 overflow-hidden"
                      >
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </Link>
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <p className="text-[10px] tracking-[0.16em] uppercase text-terracotta">
                            {product.category}
                          </p>
                          <Link
                            href={`/products/${product.slug}`}
                            onClick={closeDrawer}
                            className="font-serif text-base text-cocoa hover:text-terracotta transition-colors block truncate"
                          >
                            {product.name}
                          </Link>
                          <p className="text-xs text-charcoal/80 mt-1">
                            ₹{product.price.toLocaleString('en-IN')}
                          </p>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center border border-border">
                            <button
                              type="button"
                              onClick={() => setQty(product.id, quantity - 1)}
                              aria-label={`Decrease quantity of ${product.name}`}
                              className="p-1.5 text-cocoa hover:bg-linen transition-colors"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-3 text-xs font-medium text-charcoal">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => setQty(product.id, quantity + 1)}
                              aria-label={`Increase quantity of ${product.name}`}
                              className="p-1.5 text-cocoa hover:bg-linen transition-colors"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => remove(product.id)}
                            aria-label={`Remove ${product.name}`}
                            className="text-charcoal/50 hover:text-terracotta transition-colors p-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-border bg-linen/60 px-6 py-5 space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-charcoal/80">Estimated Subtotal</span>
                  <span className="font-serif text-lg text-cocoa">
                    ₹{subtotal.toLocaleString('en-IN')}
                  </span>
                </div>
                <p className="text-[11px] text-charcoal/65 leading-relaxed">
                  Sample storefront prototype. Customisation and final pricing
                  are confirmed directly with Craftidious.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <Link
                    href="/cart"
                    onClick={closeDrawer}
                    className="py-3 text-center border border-cocoa text-cocoa text-xs tracking-[0.12em] uppercase hover:bg-cocoa hover:text-canvas transition-colors"
                  >
                    View Bag
                  </Link>
                  <Link
                    href="/checkout"
                    onClick={closeDrawer}
                    className="py-3 text-center bg-cocoa text-canvas text-xs tracking-[0.12em] uppercase hover:bg-terracotta transition-colors"
                  >
                    Enquire / Checkout
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
