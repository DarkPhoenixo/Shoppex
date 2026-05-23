export default function Badge({ children, variant = 'default', className = '' }) {
  const styles = {
    default: 'bg-surface-100 text-surface-900/80',
    success: 'bg-emerald-100 text-emerald-800',
    warning: 'bg-amber-100 text-amber-800',
    danger: 'bg-red-100 text-red-800',
    featured: 'bg-brand-100 text-brand-800',
    category: 'bg-white/90 text-brand-800 border border-brand-100',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${styles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
