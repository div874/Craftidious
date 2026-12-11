import Link from 'next/link';
import { Instagram, MessageCircle } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';

export default function Footer() {
  return (
    <footer id="contact" className="bg-cocoa text-canvas pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-canvas/15">
          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-block">
              <span className="font-serif text-3xl text-canvas tracking-tight">
                {siteConfig.brandName}
              </span>
            </Link>
            <p className="mt-3 text-xs tracking-[0.14em] uppercase text-blush">
              {siteConfig.tagline}
            </p>
            <p className="mt-4 text-sm text-canvas/75 leading-relaxed max-w-xs">
              Founded by {siteConfig.founders.join(' & ')}. Handcrafted Indian
              gifting, wedding trousseau packing, torans, and celebration decor.
            </p>
          </div>

          {/* Shop links */}
          <div>
            <h3 className="font-sans text-xs tracking-[0.18em] uppercase text-blush font-semibold mb-4">
              Shop
            </h3>
            <ul className="space-y-2.5 text-sm text-canvas/80">
              <li>
                <Link
                  href="/shop?category=Trousseau%20Packing"
                  className="hover:text-white transition-colors"
                >
                  Wedding &amp; Trousseau
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=Return%20Gifts"
                  className="hover:text-white transition-colors"
                >
                  Return Gifts &amp; Favours
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=Festive%20Decor"
                  className="hover:text-white transition-colors"
                >
                  Festive Decorations
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=Toran%20%26%20Hangings"
                  className="hover:text-white transition-colors"
                >
                  Torans &amp; Hangings
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-white transition-colors">
                  All Creations
                </Link>
              </li>
            </ul>
          </div>

          {/* About & Policies */}
          <div>
            <h3 className="font-sans text-xs tracking-[0.18em] uppercase text-blush font-semibold mb-4">
              About &amp; Care
            </h3>
            <ul className="space-y-2.5 text-sm text-canvas/80">
              <li>
                <Link
                  href="/#story"
                  className="hover:text-white transition-colors"
                >
                  Our Story
                </Link>
              </li>
              <li>
                <Link
                  href="/#craftsmanship"
                  className="hover:text-white transition-colors"
                >
                  Craftsmanship
                </Link>
              </li>
              <li>
                <Link
                  href="/#custom-orders"
                  className="hover:text-white transition-colors"
                >
                  Custom Orders
                </Link>
              </li>
              <li>
                <Link
                  href="/#privacy"
                  className="hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/#terms"
                  className="hover:text-white transition-colors"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h3 className="font-sans text-xs tracking-[0.18em] uppercase text-blush font-semibold mb-4">
              Connect
            </h3>
            <ul className="space-y-3 text-sm text-canvas/80">
              <li>
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Instagram className="w-4 h-4 text-blush" />
                  <span>Instagram ({siteConfig.instagramHandle})</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-blush" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.emailPlaceholder}`}
                  className="hover:text-white transition-colors"
                >
                  {siteConfig.emailPlaceholder}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-canvas/60">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.brandName}. All rights
            reserved.
          </p>
          <p className="text-[11px]">
            Demonstration storefront &middot; Sample products &amp; placeholder
            imagery
          </p>
        </div>
      </div>
    </footer>
  );
}
