import Image from 'next/image';
import { Instagram } from 'lucide-react';
import { instagramGalleryItems, siteConfig } from '@/lib/site-config';

export default function InstagramGallery() {
  return (
    <section className="py-20 sm:py-24 bg-canvas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] tracking-[0.22em] uppercase font-semibold text-terracotta mb-3">
              Follow Our Studio
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-cocoa">
              A little more{' '}
              <em className="italic font-normal">Craftidious.</em>
            </h2>
          </div>

          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs tracking-[0.14em] uppercase text-cocoa border-b border-blush pb-1 hover:text-terracotta hover:border-terracotta transition-colors self-start sm:self-auto"
          >
            <Instagram className="w-4 h-4" />
            <span>{siteConfig.instagramHandle}</span>
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {instagramGalleryItems.map((item) => (
            <a
              key={item.id}
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit Craftidious on Instagram: ${item.alt}`}
              className="group relative aspect-square bg-linen overflow-hidden block"
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </a>
          ))}
        </div>

        <p className="mt-6 text-xs text-charcoal/60">
          Sample gallery tiles shown as placeholders &mdash; visit{' '}
          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-terracotta"
          >
            {siteConfig.instagramHandle}
          </a>{' '}
          for our latest creations.
        </p>
      </div>
    </section>
  );
}
