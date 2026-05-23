import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../ui/Button';
import { STORE } from '../../utils/constants';
import { buildGeneralWhatsAppUrl, defaultOrderMessage } from '../../utils/whatsapp';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-hero-gradient px-6 py-14 shadow-soft sm:px-10 sm:py-20">
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-300/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-amber-300/30 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-brand-700 shadow-sm">
            <Sparkles className="h-3.5 w-3.5" aria-hidden />
            Fresh • Local • Trusted
          </span>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-surface-900 sm:text-5xl lg:text-6xl">
            {STORE.name}
          </h1>
          <p className="mt-4 max-w-xl text-lg text-surface-900/75">
            Your neighbourhood mini supermarket — grains, dal, masala, dairy, snacks & daily
            essentials at fair prices. Order on WhatsApp in seconds.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/products">
              <Button>
                Shop Now
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Button>
            </Link>
            <Button
              as="a"
              variant="whatsapp"
              href={buildGeneralWhatsAppUrl(defaultOrderMessage)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              WhatsApp Order
            </Button>
          </div>
        </motion.div>

        <motion.div
          className="glass-panel relative rounded-2xl p-6 sm:p-8"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">
            Store Highlights
          </p>
          <ul className="mt-4 space-y-3 text-surface-900/80">
            <li className="flex gap-2">
              <span className="text-brand-600">✓</span> 100+ daily grocery items in stock
            </li>
            <li className="flex gap-2">
              <span className="text-brand-600">✓</span> Premium basmati, fresh dairy & branded snacks
            </li>
            <li className="flex gap-2">
              <span className="text-brand-600">✓</span> Home delivery via WhatsApp on request
            </li>
            <li className="flex gap-2">
              <span className="text-brand-600">✓</span> Open 7 days — morning to night
            </li>
          </ul>
          <div className="mt-6 grid grid-cols-3 gap-3 text-center">
            {[
              { label: 'Products', value: '100+' },
              { label: 'Categories', value: '7' },
              { label: 'Service', value: '★★★★★' },
            ].map((item) => (
              <div key={item.label} className="rounded-xl bg-brand-50/80 px-2 py-3">
                <p className="text-lg font-bold text-brand-700">{item.value}</p>
                <p className="text-xs text-surface-900/60">{item.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
