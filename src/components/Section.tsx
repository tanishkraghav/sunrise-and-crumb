import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface Props {
  id?: string;
  title?: string;
  eyebrow?: string;
  children: ReactNode;
  className?: string;
}

export default function Section({ id, title, eyebrow, children, className = '' }: Props) {
  return (
    <section id={id} className={`max-w-6xl mx-auto px-6 py-16 sm:py-24 ${className}`}>
      {(title || eyebrow) && (
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-10"
        >
          {eyebrow && <p className="uppercase tracking-[0.2em] text-xs text-crust mb-2">{eyebrow}</p>}
          {title && <h2 className="text-3xl sm:text-4xl font-bold text-cocoa">{title}</h2>}
        </motion.header>
      )}
      {children}
    </section>
  );
}
