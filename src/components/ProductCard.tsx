import { motion } from 'framer-motion';
import { Product } from '../data/products';

interface Props {
  product: Product;
  onOpen?: (p: Product) => void;
  compact?: boolean;
}

export default function ProductCard({ product, onOpen, compact }: Props) {
  return (
    <motion.button
      type="button"
      onClick={() => onOpen?.(product)}
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className="group text-left bg-white/80 backdrop-blur rounded-2xl border border-cocoa/5 overflow-hidden shadow-sm hover:shadow-md transition"
    >
      <div className={`${compact ? 'h-40' : 'h-56'} overflow-hidden bg-cream`}>
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className={`font-display text-lg ${product.accent}`}>{product.name}</h3>
          <span className="text-sm font-semibold text-cocoa">${product.price.toFixed(2)}</span>
        </div>
        <p className="text-sm text-cocoa/70 mt-2 line-clamp-2">{product.description}</p>
        <p className="text-[11px] uppercase tracking-widest text-cocoa/40 mt-3">{product.category}</p>
      </div>
    </motion.button>
  );
}
