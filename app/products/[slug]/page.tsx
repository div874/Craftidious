'use client';

import Image from 'next/image';
import { notFound, useParams } from 'next/navigation';
import { products } from '@/lib/products';
import { siteConfig } from '@/lib/site-config';
import { useCart } from '@/components/cart-context';

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = products.find((p) => p.slug === slug);
  const { add } = useCart();

  if (!product) return notFound();

  return (
    <main className="wrap detail-layout">
      <div className="detail-image">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width:800px) 100vw, 50vw"
        />
      </div>
      <div className="detail-copy">
        <p className="eyebrow">{product.category}</p>
        <h1>{product.name}</h1>
        <p className="detail-price">
          ₹{product.price.toLocaleString('en-IN')}
          {product.originalPrice && (
            <span className="ml-3 text-sm line-through text-charcoal/50">
              ₹{product.originalPrice.toLocaleString('en-IN')}
            </span>
          )}
        </p>
        <p className="muted">{product.description}</p>
        <p className="detail-small">
          Demonstration item. Handcrafted products may have slight variations,
          making every piece unique. Confirm customisation and availability
          before ordering.
        </p>
        <button
          type="button"
          className="button button-dark full-button"
          onClick={() => add(product)}
        >
          Add to bag
        </button>
        <a
          className="text-link"
          href={siteConfig.whatsappUrl(
            `Hi Craftidious, I am interested in ${product.name}. Please share details.`
          )}
          target="_blank"
          rel="noopener noreferrer"
        >
          Need a custom version? Enquire on WhatsApp
        </a>
      </div>
    </main>
  );
}
