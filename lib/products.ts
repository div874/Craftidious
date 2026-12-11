export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  description: string;
  image: string;
  hoverImage?: string;
  tag?: string;
  featured?: boolean;
  isDemo?: boolean;
};

/**
 * DEMONSTRATION CATALOGUE
 * Sample products, placeholder photography, and illustrative prices only.
 * Replace with approved Craftidious product records and local images before launch.
 */
export const products: Product[] = [
  {
    id: 'p1',
    slug: 'floral-festive-toran',
    name: 'Floral Festive Toran',
    category: 'Toran & Hangings',
    price: 1499,
    originalPrice: 1799,
    description:
      'A handcrafted festive doorway toran with delicate floral accents and traditional detailing. Colours and sizing can be customized on request.',
    image:
      'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=900&q=85',
    hoverImage:
      'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=900&q=85',
    tag: 'Sample · Sale',
    featured: true,
    isDemo: true,
  },
  {
    id: 'p2',
    slug: 'traditional-wedding-gift-tray',
    name: 'Traditional Wedding Gift Tray',
    category: 'Trousseau Packing',
    price: 2499,
    description:
      'An elegant presentation tray designed for wedding trousseau packing, engagement gifts, and ceremonial offerings.',
    image:
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=85',
    hoverImage:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85',
    tag: 'Sample',
    featured: true,
    isDemo: true,
  },
  {
    id: 'p3',
    slug: 'handmade-decorative-hanging',
    name: 'Handmade Decorative Hanging',
    category: 'Toran & Hangings',
    price: 1199,
    description:
      'Hand-finished decorative hangings crafted for festive corners, pooja spaces, and celebration backdrops.',
    image:
      'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=900&q=85',
    hoverImage:
      'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=900&q=85',
    tag: 'Sample',
    featured: true,
    isDemo: true,
  },
  {
    id: 'p4',
    slug: 'personalized-return-gift-set',
    name: 'Personalized Return Gift Set',
    category: 'Return Gifts',
    price: 899,
    originalPrice: 1099,
    description:
      'Thoughtfully curated return gift box for weddings, baby showers, and milestone celebrations. Bulk customisation available.',
    image:
      'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=900&q=85',
    hoverImage:
      'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=900&q=85',
    tag: 'Sample · Sale',
    featured: true,
    isDemo: true,
  },
  {
    id: 'p5',
    slug: 'handcrafted-shagun-envelopes',
    name: 'Handcrafted Jute Shagun Set',
    category: 'Wedding Favours',
    price: 699,
    description:
      'Artisanal shagun envelopes finished with fabric trim and custom initials for weddings and festive gifting.',
    image:
      'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=900&q=85',
    hoverImage:
      'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=900&q=85',
    tag: 'Sample',
    featured: true,
    isDemo: true,
  },
  {
    id: 'p6',
    slug: 'festive-celebration-hamper',
    name: 'Festive Celebration Hamper',
    category: 'Festive Decor',
    price: 1899,
    description:
      'A warm festive assortment combining handcrafted accents and keepsake packaging for Diwali and housewarmings.',
    image:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85',
    hoverImage:
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=85',
    tag: 'Sample',
    featured: true,
    isDemo: true,
  },
];

export const categories = [
  'All',
  'Trousseau Packing',
  'Wedding Favours',
  'Return Gifts',
  'Festive Decor',
  'Toran & Hangings',
];
