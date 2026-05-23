import { motion } from 'framer-motion';
import { MessageCircle, Star } from 'lucide-react';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import { CATEGORY_ICONS } from '../../utils/constants';
import { formatPrice } from '../../utils/format';
import { buildProductWhatsAppUrl } from '../../utils/whatsapp';

export default function ProductCard({ product, index = 0 }) {
  const icon = CATEGORY_ICONS[product.category] || '🛒';
  const whatsappUrl = buildProductWhatsAppUrl(product);

  return (
    <motion.article
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/60 bg-card-gradient shadow-soft transition hover:-translate-y-1 hover:shadow-glow"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.04, 0.4) }}
      whileHover={{ y: -4 }}
    >
      <div className="relative flex h-36 items-center justify-center bg-gradient-to-br from-brand-50 to-amber-50">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        ) : (
          <span className="text-5xl" role="img" aria-label={product.category}>
            {icon}
          </span>
        )}
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {product.featured && (
            <Badge variant="featured">
              <Star className="mr-0.5 inline h-3 w-3" aria-hidden />
              Featured
            </Badge>
          )}
          <Badge variant={product.inStock ? 'success' : 'danger'}>
            {product.inStock ? 'In Stock' : 'Out of Stock'}
          </Badge>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <Badge variant="category" className="mb-2 w-fit">
          {product.category}
        </Badge>
        <h3 className="line-clamp-2 text-base font-bold text-surface-900">{product.name}</h3>
        <p className="mt-1 text-sm text-surface-900/60">{product.unit}</p>
        <p className="mt-3 text-xl font-bold text-brand-700">{formatPrice(product.price)}</p>
        {product.quantityAvailable > 0 && product.inStock && (
          <p className="mt-1 text-xs text-surface-900/50">
            ~{product.quantityAvailable} units available
          </p>
        )}

        <div className="mt-auto flex flex-col gap-2 pt-4 sm:flex-row">
          <Button
            as="a"
            variant="whatsapp"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 text-center"
            aria-label={`Order ${product.name} on WhatsApp`}
          >
            <MessageCircle className="h-4 w-4" aria-hidden />
            WhatsApp
          </Button>
        </div>
      </div>
    </motion.article>
  );
}
