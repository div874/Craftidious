'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import { products, categories } from '@/lib/products';

function ShopContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category');
  const [category, setCategory] = useState<string>(
    initialCategory && categories.includes(initialCategory)
      ? initialCategory
      : 'All'
  );

  useEffect(() => {
    if (initialCategory && categories.includes(initialCategory)) {
      setCategory(initialCategory);
    }
  }, [initialCategory]);

  const shown =
    category === 'All'
      ? products
      : products.filter((p) => p.category === category);

  return (
    <main className="wrap page-space">
      <p className="eyebrow">THE CRAFTIDIOUS COLLECTION</p>
      <h1 className="page-title">
        Shop <em>thoughtfully.</em>
      </h1>
      <p className="muted">
        Sample handcrafted pieces for weddings, festivities, and meaningful
        celebrations.
      </p>

      <div className="filters">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            className={category === c ? 'filter active' : 'filter'}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="product-grid">
        {shown.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </main>
  );
}

export default function Shop() {
  return (
    <Suspense
      fallback={
        <main className="wrap page-space">
          <p className="muted">Loading collection...</p>
        </main>
      }
    >
      <ShopContent />
    </Suspense>
  );
}
