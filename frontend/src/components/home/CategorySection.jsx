import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CATEGORIES, CATEGORY_ICONS } from '../../utils/constants';

export default function CategorySection() {
  return (
    <section className="mt-16">
      <div className="mb-8 text-center">
        <h2 className="section-title">Shop by Category</h2>
        <p className="section-subtitle mx-auto">
          Everything your kitchen and home needs — organised for quick browsing.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {CATEGORIES.map((category, index) => (
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
          >
            <Link
              to={`/products?category=${encodeURIComponent(category)}`}
              className="group flex items-center gap-4 rounded-2xl border border-brand-100 bg-white p-4 shadow-soft transition hover:border-brand-300 hover:shadow-glow"
            >
              <span
                className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-50 text-2xl transition group-hover:scale-110"
                role="img"
                aria-hidden
              >
                {CATEGORY_ICONS[category]}
              </span>
              <span className="text-sm font-semibold text-surface-900 group-hover:text-brand-700">
                {category}
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
