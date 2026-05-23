import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock } from 'lucide-react';
import { STORE } from '../../utils/constants';
import { buildGeneralWhatsAppUrl, defaultOrderMessage } from '../../utils/whatsapp';
import Button from '../ui/Button';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-brand-100 bg-surface-900 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div>
          <h3 className="text-lg font-bold">{STORE.name}</h3>
          <p className="mt-3 text-sm text-white/70">
            Your trusted local mini supermarket for daily groceries, staples, snacks, and household
            essentials — with friendly service and fair prices.
          </p>
          <div className="mt-4">
            <Button
              as="a"
              variant="whatsapp"
              href={buildGeneralWhatsAppUrl(defaultOrderMessage)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat on WhatsApp
            </Button>
          </div>
        </div>

        <div>
          <h4 className="font-semibold">Quick Links</h4>
          <ul className="mt-3 space-y-2 text-sm text-white/70">
            <li>
              <Link to="/products" className="hover:text-brand-300">
                Browse Products
              </Link>
            </li>
            <li>
              <Link
                to={`/products?category=${encodeURIComponent('Grains, Flours & Staples')}`}
                className="hover:text-brand-300"
              >
                Grains & Staples
              </Link>
            </li>
            <li>
              <Link to="/admin" className="hover:text-brand-300">
                Admin Dashboard
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-3 text-sm text-white/70">
          <h4 className="font-semibold text-white">Contact</h4>
          <p className="flex gap-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" aria-hidden />
            {STORE.address}
          </p>
          <p className="flex gap-2">
            <Phone className="h-4 w-4 shrink-0 text-brand-400" aria-hidden />
            {STORE.phone}
          </p>
          <p className="flex gap-2">
            <Clock className="h-4 w-4 shrink-0 text-brand-400" aria-hidden />
            {STORE.hours}
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/50">
        © {year} {STORE.name}. All rights reserved.
      </div>
    </footer>
  );
}
