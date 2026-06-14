import { AnimatePresence, motion } from 'framer-motion';
import { Product } from '../data/products';

interface Props {
  product: Product | null;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: Props) {
  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-cocoa/40 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 20 }}
            transition={{ type: 'spring', stiffness: 220, damping: 24 }}
            className="bg-cream rounded-3xl shadow-xl max-w-3xl w-full grid md:grid-cols-2 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-72 md:h-full bg-cream overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-8 flex flex-col">
              <p className="uppercase tracking-widest text-xs text-crust">{product.category}</p>
              <h3 className={`font-display text-2xl mt-1 ${product.accent}`}>{product.name}</h3>
              <p className="text-cocoa/70 mt-3 leading-relaxed">{product.description}</p>
              <div className="mt-auto pt-6 flex items-center justify-between">
                <span className="text-2xl font-semibold text-cocoa">${product.price.toFixed(2)}</span>
                <button
                  onClick={onClose}
                  className="px-4 py-2 rounded-full bg-cocoa text-cream text-sm hover:bg-crust transition"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
