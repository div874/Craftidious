/**
 * Centralized site configuration, brand metadata, contact placeholders,
 * and temporary placeholder imagery for Craftidious.
 *
 * NOTE: Replace placeholder WhatsApp number, email, and temporary Unsplash
 * image URLs with approved Craftidious business data and local assets in
 * `public/images/` once provided.
 */

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '910000000000'; // Placeholder until approved business number is supplied

export const siteConfig = {
  brandName: 'Craftidious',
  tagline: 'Thoughtful gifts for life’s special celebrations.',
  founders: ['Priyanshi', 'Pooja'],
  instagramUrl: 'https://www.instagram.com/craftidious_1521/',
  instagramHandle: '@craftidious_1521',
  whatsappNumber: WHATSAPP_NUMBER,
  whatsappUrl: (message = "Hi Craftidious, I'd love to enquire about a custom order.") =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
  emailPlaceholder: 'hello@craftidious.in',
  announcementText: "Thoughtfully crafted gifts for life's special celebrations.",
};

export interface CollectionItem {
  id: string;
  title: string;
  categoryParam: string;
  description: string;
  /** Temporary placeholder image until real Craftidious product photography is supplied */
  image: string;
  alt: string;
}

export const collections: CollectionItem[] = [
  {
    id: 'wedding-trousseau',
    title: 'Wedding & Trousseau',
    categoryParam: 'Trousseau Packing',
    description: 'Bespoke trays, saree wraps, and keepsake boxes',
    image:
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=85',
    alt: 'Handcrafted wedding trousseau gifting arrangement (placeholder imagery)',
  },
  {
    id: 'return-gifts-favours',
    title: 'Return Gifts & Favours',
    categoryParam: 'Return Gifts',
    description: 'Curated favours for weddings, engagements & baby showers',
    image:
      'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=900&q=85',
    alt: 'Wrapped return gift boxes with ribbon detailing (placeholder imagery)',
  },
  {
    id: 'festive-decorations',
    title: 'Festive Decorations',
    categoryParam: 'Festive Decor',
    description: 'Handmade torans, doorway hangings & festive accents',
    image:
      'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=900&q=85',
    alt: 'Warm Indian festive decor and floral accents (placeholder imagery)',
  },
  {
    id: 'personalized-gifts',
    title: 'Personalized Gifts',
    categoryParam: 'Wedding Favours',
    description: 'Custom-crafted hampers, shagun envelopes & keepsakes',
    image:
      'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=900&q=85',
    alt: 'Thoughtfully personalized gift packaging with florals (placeholder imagery)',
  },
];

/**
 * Temporary placeholder imagery for editorial homepage sections.
 * Replace with local `/images/...` assets from Craftidious when available.
 */
export const editorialImages = {
  hero: {
    src: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=90',
    alt: 'Warm editorial Indian wedding gifting and floral arrangement (placeholder imagery)',
  },
  brandStory: {
    src: 'https://images.unsplash.com/photo-1455390582262-044c3255e7f9?auto=format&fit=crop&w=1100&q=85',
    alt: 'Artisan hands crafting delicate gift details and stationery (placeholder imagery)',
  },
};

export interface CraftsmanshipPillar {
  id: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
}

export const craftsmanshipPillars: CraftsmanshipPillar[] = [
  {
    id: 'handmade-details',
    title: 'Handmade Details',
    caption: 'Delicate floral work, hand-tied tassels, and thoughtful finishing.',
    image:
      'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=800&q=85',
    alt: 'Close-up of handcrafted decorative details (placeholder imagery)',
  },
  {
    id: 'product-packaging',
    title: 'Thoughtful Packaging',
    caption: 'Layered fabrics, ribbons, and keepsake boxes crafted to be treasured.',
    image:
      'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=85',
    alt: 'Elegant handcrafted gift packaging (placeholder imagery)',
  },
  {
    id: 'traditional-elements',
    title: 'Traditional Elements',
    caption: 'Rooted in Indian celebration motifs with a refined, modern eye.',
    image:
      'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=800&q=85',
    alt: 'Traditional Indian festive decorative elements (placeholder imagery)',
  },
  {
    id: 'customization',
    title: 'Bespoke Customization',
    caption: 'Tailored palettes, monograms, and curated assortments for your occasion.',
    image:
      'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=800&q=85',
    alt: 'Customized celebration gift presentation (placeholder imagery)',
  },
];

export const instagramGalleryItems = [
  {
    id: 'ig-1',
    image:
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=700&q=85',
    alt: 'Trousseau tray inspiration (sample gallery image)',
  },
  {
    id: 'ig-2',
    image:
      'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=700&q=85',
    alt: 'Festive decor inspiration (sample gallery image)',
  },
  {
    id: 'ig-3',
    image:
      'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=700&q=85',
    alt: 'Curated return gift box (sample gallery image)',
  },
  {
    id: 'ig-4',
    image:
      'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=700&q=85',
    alt: 'Handcrafted hanging accent (sample gallery image)',
  },
  {
    id: 'ig-5',
    image:
      'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=700&q=85',
    alt: 'Personalized celebration gift (sample gallery image)',
  },
  {
    id: 'ig-6',
    image:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=700&q=85',
    alt: 'Wedding favour styling (sample gallery image)',
  },
];
