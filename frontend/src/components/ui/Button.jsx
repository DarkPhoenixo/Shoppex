import { motion } from 'framer-motion';

const variants = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  ghost: 'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-surface-900/80 hover:bg-black/5',
  danger: 'inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700',
  whatsapp:
    'inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-[#1ebe57]',
};

export default function Button({
  children,
  variant = 'primary',
  className = '',
  as = 'button',
  ...props
}) {
  const Component = as === 'a' ? motion.a : motion.button;
  const base = variants[variant] || variants.primary;

  return (
    <Component
      className={`${base} ${className}`}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {children}
    </Component>
  );
}
