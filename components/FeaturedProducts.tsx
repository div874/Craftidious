import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { products } from '@/lib/products';
import ProductCard from './ProductCard';

export default function FeaturedProducts() {
  const featured = products.filter((p) => p.featured).slice(0, 8);

  return (
    <section className="py-20 sm:py-24 bg-canvas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-[11px] tracking-[0.22em] uppercase font-semibold text-terracotta mb-3">
              Featured Creations
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] leading-tight text-cocoa">
              Thoughtfully picked{' '}
              <em className="italic font-normal">for you.</em>
            </h2>
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-xs tracking-[0.14em] uppercase text-cocoa border-b border-blush pb-1 hover:text-terracotta hover:border-terracotta transition-colors self-start sm:self-auto"
          >
            <span>View All Creations</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-10 sm:gap-x-7 sm:gap-y-12">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <p className="mt-10 text-xs text-charcoal/60 border-t border-border pt-4">
          Note: Featured items, sample prices, and photographs shown above are
          demonstration content until approved Craftidious catalogue data is
          connected.
        </p>
      </div>
    </section>
  );
}
