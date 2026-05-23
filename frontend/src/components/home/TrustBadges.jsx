import { motion } from 'framer-motion';
import { ShieldCheck, Truck, Wallet, HeartHandshake } from 'lucide-react';
import { TRUST_BADGES } from '../../utils/constants';

const icons = [ShieldCheck, Truck, Wallet, HeartHandshake];

export default function TrustBadges() {
  return (
    <section className="mt-16">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {TRUST_BADGES.map((badge, index) => {
          const Icon = icons[index % icons.length];
          return (
            <motion.div
              key={badge.title}
              className="glass-panel rounded-2xl p-5 text-center sm:text-left"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
            >
              <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-100 text-brand-700 sm:mx-0">
                <Icon className="h-5 w-5" aria-hidden />
              </div>
              <h3 className="font-bold text-surface-900">{badge.title}</h3>
              <p className="mt-1 text-sm text-surface-900/65">{badge.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
