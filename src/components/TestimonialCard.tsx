import { motion } from 'framer-motion';
import { Testimonial } from '../data/testimonials';

export default function TestimonialCard({ t, i }: { t: Testimonial; i: number }) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: i * 0.1 }}
      className="bg-white/70 backdrop-blur rounded-2xl p-6 shadow-sm border border-cocoa/5"
    >
      <blockquote className="text-cocoa/90 italic leading-relaxed">“{t.quote}”</blockquote>
      <figcaption className="mt-4 text-sm">
        <span className="font-semibold text-cocoa">{t.name}</span>
        <span className="text-cocoa/60"> · {t.role}</span>
      </figcaption>
    </motion.figure>
  );
}
