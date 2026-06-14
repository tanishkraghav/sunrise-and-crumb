export type ProductCategory = 'Breads' | 'Pastries' | 'Cakes' | 'Seasonal';
export type ModelKind = 'croissant' | 'loaf' | 'cupcake' | 'donut' | 'tart' | 'cake' | 'eclair' | 'scone';

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: ProductCategory;
  model: ModelKind;
  image: string;
  accent: string; // tailwind text color class for accent
}

export const products: Product[] = [
  {
    id: 'croissant',
    name: 'Golden Butter Croissant',
    price: 4.5,
    description: 'Flaky, 27-layer laminated dough, baked daily with French-style butter.',
    category: 'Pastries',
    model: 'croissant',
    image: '/images/croissant.jpg',
    accent: 'text-honey',
  },
  {
    id: 'sourdough',
    name: 'Sourdough Boule',
    price: 8.0,
    description: 'Naturally leavened with a 24-hour cold ferment for a deep, tangy crumb.',
    category: 'Breads',
    model: 'loaf',
    image: '/images/sourdough.jpg',
    accent: 'text-crust',
  },
  {
    id: 'cinnamon-bun',
    name: 'Cinnamon Swirl Bun',
    price: 5.25,
    description: 'Brown sugar, Saigon cinnamon, and a tangy cream cheese glaze.',
    category: 'Pastries',
    model: 'cupcake',
    image: '/images/cinnamon-bun.jpg',
    accent: 'text-berry',
  },
  {
    id: 'matcha-eclair',
    name: 'Matcha Eclair',
    price: 6.0,
    description: 'Ceremonial-grade matcha cream piped into airy choux, finished with a soft glaze.',
    category: 'Pastries',
    model: 'eclair',
    image: '/images/matcha-eclair.jpg',
    accent: 'text-emerald-600',
  },
  {
    id: 'chocolate-tart',
    name: 'Chocolate Hazelnut Tart',
    price: 7.5,
    description: 'Dark chocolate ganache poured over a buttery shell, topped with toasted hazelnuts.',
    category: 'Pastries',
    model: 'tart',
    image: '/images/chocolate-tart.jpg',
    accent: 'text-cocoa',
  },
  {
    id: 'strawberry-shortcake',
    name: 'Strawberry Shortcake',
    price: 9.0,
    description: 'Vanilla bean sponge layered with whipped cream and fresh local strawberries.',
    category: 'Cakes',
    model: 'cake',
    image: '/images/strawberry-shortcake.jpg',
    accent: 'text-berry',
  },
  {
    id: 'honey-lavender',
    name: 'Honey Lavender Cake (slice)',
    price: 8.5,
    description: 'Local wildflower honey and culinary lavender folded into a tender crumb.',
    category: 'Cakes',
    model: 'cake',
    image: '/images/honey-lavender.jpg',
    accent: 'text-honey',
  },
  {
    id: 'pumpkin-scone',
    name: 'Pumpkin Spice Scone',
    price: 4.75,
    description: 'Seasonal favorite — glazed pumpkin scone with toasted pecans.',
    category: 'Seasonal',
    model: 'scone',
    image: '/images/pumpkin-scone.jpg',
    accent: 'text-orange-500',
  },
];

export const categories: ProductCategory[] = ['Breads', 'Pastries', 'Cakes', 'Seasonal'];
