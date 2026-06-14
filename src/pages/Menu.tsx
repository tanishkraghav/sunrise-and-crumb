import { useMemo, useState } from 'react';
import Section from '../components/Section';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';
import { categories, Product, ProductCategory, products } from '../data/products';

export default function Menu() {
  const [filter, setFilter] = useState<ProductCategory | 'All'>('All');
  const [active, setActive] = useState<Product | null>(null);

  const filtered = useMemo(
    () => (filter === 'All' ? products : products.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <Section eyebrow="Today on the shelf" title="Our menu">
      <div className="flex flex-wrap gap-2 mb-8">
        {(['All', ...categories] as const).map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`px-4 py-2 rounded-full text-sm border transition ${
              filter === c
                ? 'bg-cocoa text-cream border-cocoa'
                : 'border-cocoa/20 text-cocoa hover:bg-cocoa/5'
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} onOpen={setActive} compact />
        ))}
      </div>
      <ProductModal product={active} onClose={() => setActive(null)} />
    </Section>
  );
}
