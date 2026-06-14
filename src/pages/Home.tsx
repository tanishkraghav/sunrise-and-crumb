import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Section from '../components/Section';
import ProductCard from '../components/ProductCard';
import TestimonialCard from '../components/TestimonialCard';
import { products } from '../data/products';
import { testimonials } from '../data/testimonials';
import { bakery } from '../data/bakery';

export default function Home() {
  const featured = products.slice(0, 3);
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 pt-12 pb-20 grid md:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <p className="uppercase tracking-[0.25em] text-xs text-crust mb-3">Artisan bakery · Denver</p>
            <h1 className="font-display text-5xl sm:text-6xl text-cocoa leading-tight">
              {bakery.name}
            </h1>
            <p className="mt-5 text-lg text-cocoa/70 max-w-md">{bakery.tagline}</p>
            <div className="mt-8 flex gap-3">
              <Link to="/menu" className="px-5 py-3 rounded-full bg-cocoa text-cream font-medium hover:bg-crust transition">Explore Our Menu</Link>
              <Link to="/contact" className="px-5 py-3 rounded-full border border-cocoa/20 text-cocoa hover:bg-cocoa/5 transition">Visit Us</Link>
            </div>
          </motion.div>
          <div className="h-72 sm:h-96 rounded-3xl overflow-hidden shadow-lg">
            <img
              src="/images/hero.jpg"
              alt="Fresh bakery treats"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <Section eyebrow="Today's favorites" title="Featured this morning">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </Section>

      <Section eyebrow="Our story" title="A neighborhood bakery, since 2019">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <p className="text-cocoa/80 leading-relaxed">
            We started with one stone-deck oven and a stubborn belief that bread should taste like the place it comes from. Today, our small team mills heritage grains, ferments slowly, and opens the doors at sunrise — every day except Mondays, when we sleep in just a little.
          </p>
          <div className="rounded-3xl overflow-hidden h-56">
            <img
              src="/images/gallery-1.jpg"
              alt="Inside the bakery"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </Section>

      <Section eyebrow="Kind words" title="What our regulars say">
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.name} t={t} i={i} />
          ))}
        </div>
      </Section>

      <Section>
        <div className="rounded-3xl bg-cocoa text-cream p-10 sm:p-14 text-center">
          <h2 className="font-display text-3xl sm:text-4xl">Come say hello.</h2>
          <p className="mt-3 text-cream/80 max-w-xl mx-auto">Walk-ins welcome. Whole cakes and special orders with 48 hours notice.</p>
          <Link to="/menu" className="inline-block mt-6 px-6 py-3 rounded-full bg-honey text-cocoa font-semibold hover:bg-cream transition">View Full Menu</Link>
        </div>
      </Section>
    </>
  );
}
