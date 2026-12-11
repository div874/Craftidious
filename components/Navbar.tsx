'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { products } from '@/lib/products';
import { siteConfig } from '@/lib/site-config';
import { useCart } from './cart-context';
import AnnouncementBar from './AnnouncementBar';
import CartDrawer from './CartDrawer';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop' },
  { label: 'Collections', href: '/#collections' },
  { label: 'Our Story', href: '/#story' },
  { label: 'Contact', href: '/#contact' },
];

export default function Navbar() {
  const { count, openDrawer } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [query, setQuery] = useState('');

  const filteredProducts = query.trim()
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <>
      <header className="sticky top-0 z-30 bg-canvas/95 backdrop-blur-sm border-b border-border">
        <AnnouncementBar />

        <nav
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between"
          aria-label="Primary navigation"
        >
          {/* Left: Wordmark */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 -ml-2 text-cocoa hover:text-terracotta transition-colors"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <Link
              href="/"
              className="flex flex-col leading-none group"
              aria-label="Craftidious Home"
            >
              <span className="font-serif text-2xl sm:text-[26px] tracking-tight text-cocoa group-hover:text-terracotta transition-colors">
                {siteConfig.brandName}
              </span>
              <span className="text-[9px] tracking-[0.22em] uppercase text-terracotta mt-1">
                Handcrafted Gifting
              </span>
            </Link>
          </div>

          {/* Center: Desktop links */}
          <div className="hidden lg:flex items-center gap-9 text-[13px] tracking-[0.04em] text-charcoal">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="hover:text-terracotta transition-colors py-1"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right: Utility actions */}
          <div className="flex items-center gap-3 sm:gap-5 relative">
            <button
              type="button"
              onClick={() => {
                setSearchOpen((prev) => !prev);
                setAccountOpen(false);
              }}
              aria-label="Search products"
              className="p-2 text-cocoa hover:text-terracotta transition-colors"
            >
              <Search className="w-[19px] h-[19px] stroke-[1.75]" />
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setAccountOpen((prev) => !prev);
                  setSearchOpen(false);
                }}
                aria-label="Account"
                className="p-2 text-cocoa hover:text-terracotta transition-colors"
              >
                <User className="w-[19px] h-[19px] stroke-[1.75]" />
              </button>

              <AnimatePresence>
                {accountOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    className="absolute right-0 mt-2 w-64 bg-white border border-border p-4 z-40"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-[10px] tracking-[0.18em] uppercase text-terracotta font-semibold">
                        Guest Experience
                      </p>
                      <button
                        type="button"
                        onClick={() => setAccountOpen(false)}
                        aria-label="Close account menu"
                        className="text-charcoal/60 hover:text-cocoa"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-charcoal/80 leading-relaxed mb-3">
                      Your shopping bag is saved locally in this browser.
                      Customer accounts will be introduced in an upcoming
                      milestone.
                    </p>
                    <Link
                      href="/cart"
                      onClick={() => setAccountOpen(false)}
                      className="block w-full text-center py-2 bg-cocoa text-canvas text-xs tracking-[0.1em] uppercase hover:bg-terracotta transition-colors"
                    >
                      View Saved Bag ({count})
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Shopping bag with ${count} items`}
              className="flex items-center gap-2 p-2 text-cocoa hover:text-terracotta transition-colors"
            >
              <ShoppingBag className="w-[19px] h-[19px] stroke-[1.75]" />
              <span className="text-xs font-medium bg-linen text-cocoa px-2 py-0.5 rounded-full min-w-[22px] text-center">
                {count}
              </span>
            </button>
          </div>
        </nav>

        {/* Expandable Search Bar */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="border-t border-border bg-canvas overflow-hidden"
            >
              <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4">
                <div className="flex items-center gap-3 border-b border-cocoa/30 pb-2">
                  <Search className="w-4 h-4 text-terracotta flex-shrink-0" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search torans, trousseau trays, return gifts..."
                    autoFocus
                    className="w-full bg-transparent text-sm text-charcoal placeholder:text-charcoal/50 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      setQuery('');
                    }}
                    aria-label="Close search"
                    className="text-charcoal/60 hover:text-cocoa"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {query.trim() && (
                  <div className="mt-3 max-h-64 overflow-y-auto divide-y divide-border">
                    {filteredProducts.length === 0 ? (
                      <p className="py-3 text-xs text-charcoal/70">
                        No sample items matched &ldquo;{query}&rdquo;. Try{' '}
                        <Link
                          href="/shop"
                          onClick={() => setSearchOpen(false)}
                          className="underline text-terracotta"
                        >
                          browsing all collections
                        </Link>
                        .
                      </p>
                    ) : (
                      filteredProducts.map((p) => (
                        <Link
                          key={p.id}
                          href={`/products/${p.slug}`}
                          onClick={() => {
                            setSearchOpen(false);
                            setQuery('');
                          }}
                          className="flex items-center gap-3 py-2.5 hover:bg-linen/50 px-2 transition-colors"
                        >
                          <div className="relative w-10 h-12 bg-linen flex-shrink-0">
                            <Image
                              src={p.image}
                              alt={p.name}
                              fill
                              sizes="40px"
                              className="object-cover"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="font-serif text-sm text-cocoa truncate">
                              {p.name}
                            </p>
                            <p className="text-[11px] text-charcoal/65">
                              {p.category} · ₹{p.price.toLocaleString('en-IN')}
                            </p>
                          </div>
                        </Link>
                      ))
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-charcoal/40 lg:hidden"
              aria-hidden="true"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.28, ease: 'easeOut' }}
              className="fixed left-0 top-0 bottom-0 z-50 w-80 max-w-[85vw] bg-canvas border-r border-border flex flex-col justify-between p-6 lg:hidden"
              aria-label="Mobile navigation"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-border">
                  <span className="font-serif text-2xl text-cocoa">
                    {siteConfig.brandName}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="p-1.5 text-cocoa hover:text-terracotta"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <ul className="mt-6 space-y-1">
                  {navLinks.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className="block py-3 text-base font-serif text-cocoa hover:text-terracotta border-b border-border/60 transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 border-t border-border space-y-3">
                <a
                  href={siteConfig.whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center py-3 bg-cocoa text-canvas text-xs tracking-[0.14em] uppercase hover:bg-terracotta transition-colors"
                >
                  Enquire on WhatsApp
                </a>
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center py-2.5 border border-border text-cocoa text-xs tracking-[0.12em] uppercase hover:border-cocoa transition-colors"
                >
                  Instagram {siteConfig.instagramHandle}
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <CartDrawer />
    </>
  );
}
