import Section from '../components/Section';
import { products } from '../data/products';

export default function Gallery() {
  const tiles = [
    '/images/gallery-1.jpg',
    '/images/gallery-2.jpg',
    ...products.map((p) => p.image),
  ];

  return (
    <Section eyebrow="From the kitchen" title="Gallery">
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
        {tiles.map((src, i) => (
          <img
            key={i}
            src={src}
            alt="Bakery showcase"
            loading="lazy"
            className="w-full h-64 object-cover rounded-2xl shadow-sm"
          />
        ))}
      </div>
    </Section>
  );
}
