import { PackageOpen } from 'lucide-react';
import Button from './Button';
import { Link } from 'react-router-dom';

export default function EmptyState({
  title = 'No products found',
  description = 'Try adjusting your search or filters.',
  actionLabel,
  actionTo,
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-brand-200 bg-white/60 px-6 py-16 text-center">
      <PackageOpen className="mb-4 h-12 w-12 text-brand-400" aria-hidden />
      <h3 className="text-lg font-semibold text-surface-900">{title}</h3>
      <p className="mt-2 max-w-md text-sm text-surface-900/60">{description}</p>
      {actionLabel && actionTo && (
        <Link to={actionTo} className="mt-6">
          <Button variant="secondary">{actionLabel}</Button>
        </Link>
      )}
    </div>
  );
}
