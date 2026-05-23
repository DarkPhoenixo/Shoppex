import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, ShoppingBag, X, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { STORE } from '../../utils/constants';

const navLinkClass = ({ isActive }) =>
  `rounded-lg px-3 py-2 text-sm font-medium transition ${
    isActive ? 'bg-brand-100 text-brand-800' : 'text-surface-900/80 hover:bg-brand-50'
  }`;

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/40 bg-white/80 backdrop-blur-lg">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2" aria-label={`${STORE.name} home`}>
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-lg font-bold text-white shadow-glow">
            CS
          </span>
          <div className="hidden sm:block">
            <p className="text-sm font-bold leading-tight text-surface-900">{STORE.name}</p>
            <p className="text-xs text-surface-900/60">Neighbourhood Mini Supermarket</p>
          </div>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          <NavLink to="/" className={navLinkClass} end>
            Home
          </NavLink>
          <NavLink to="/products" className={navLinkClass}>
            <ShoppingBag className="mr-1 inline h-4 w-4" aria-hidden />
            Products
          </NavLink>
          <NavLink to="/#location" className={navLinkClass}>
            Location
          </NavLink>
          <NavLink to="/admin" className={navLinkClass}>
            <Shield className="mr-1 inline h-4 w-4" aria-hidden />
            Admin
          </NavLink>
        </div>

        <button
          type="button"
          className="rounded-xl p-2 text-surface-900 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="border-t border-brand-100 bg-white px-4 py-3 md:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            <div className="flex flex-col gap-1" onClick={() => setOpen(false)}>
              <NavLink to="/" className={navLinkClass} end>
                Home
              </NavLink>
              <NavLink to="/products" className={navLinkClass}>
                Products
              </NavLink>
              <NavLink to="/#location" className={navLinkClass}>
                Location
              </NavLink>
              <NavLink to="/admin" className={navLinkClass}>
                Admin
              </NavLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
