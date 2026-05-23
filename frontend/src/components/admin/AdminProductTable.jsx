import { Edit2, Trash2, Star, Package } from 'lucide-react';
import Badge from '../ui/Badge';
import { formatPrice } from '../../utils/format';

export default function AdminProductTable({
  products,
  onEdit,
  onDelete,
  onToggleStock,
  onToggleFeatured,
}) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-brand-100 bg-white shadow-soft">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-brand-50/80 text-xs uppercase tracking-wide text-surface-900/70">
          <tr>
            <th className="px-4 py-3">Product</th>
            <th className="px-4 py-3 hidden md:table-cell">Category</th>
            <th className="px-4 py-3">Price</th>
            <th className="px-4 py-3 hidden sm:table-cell">Stock</th>
            <th className="px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-brand-50">
          {products.map((product) => (
            <tr key={product._id} className="hover:bg-brand-50/30">
              <td className="px-4 py-3">
                <p className="font-semibold text-surface-900">{product.name}</p>
                <p className="text-xs text-surface-900/50 md:hidden">{product.category}</p>
                {product.featured && (
                  <Badge variant="featured" className="mt-1">
                    Featured
                  </Badge>
                )}
              </td>
              <td className="px-4 py-3 hidden md:table-cell text-surface-900/70">
                {product.category}
              </td>
              <td className="px-4 py-3 font-medium text-brand-700">
                {formatPrice(product.price)}
                <span className="block text-xs font-normal text-surface-900/50">
                  {product.unit}
                </span>
              </td>
              <td className="px-4 py-3 hidden sm:table-cell">
                <button
                  type="button"
                  onClick={() => onToggleStock(product)}
                  className="inline-flex items-center gap-1"
                  aria-label={`Toggle stock for ${product.name}`}
                >
                  <Badge variant={product.inStock ? 'success' : 'danger'}>
                    <Package className="mr-1 inline h-3 w-3" />
                    {product.inStock ? 'In Stock' : 'Out'}
                  </Badge>
                </button>
              </td>
              <td className="px-4 py-3">
                <div className="flex justify-end gap-1">
                  <button
                    type="button"
                    onClick={() => onToggleFeatured(product)}
                    className="rounded-lg p-2 text-amber-600 hover:bg-amber-50"
                    title="Toggle featured"
                    aria-label={`Toggle featured for ${product.name}`}
                  >
                    <Star
                      className={`h-4 w-4 ${product.featured ? 'fill-current' : ''}`}
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => onEdit(product)}
                    className="rounded-lg p-2 text-brand-600 hover:bg-brand-50"
                    aria-label={`Edit ${product.name}`}
                  >
                    <Edit2 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(product)}
                    className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                    aria-label={`Delete ${product.name}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
