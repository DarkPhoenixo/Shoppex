import { CATEGORIES } from '../../utils/constants';

const emptyForm = {
  name: '',
  category: CATEGORIES[0],
  unit: 'per kg',
  price: '',
  description: '',
  inStock: true,
  quantityAvailable: 0,
  featured: false,
  image: '',
  tags: '',
};

export const getEmptyProductForm = () => ({ ...emptyForm });

export default function ProductForm({ form, errors, onChange, onSubmit, onReset, submitLabel }) {
  const fieldError = (field) => errors?.find((e) => e.field === field)?.message;

  return (
    <form onSubmit={onSubmit} className="glass-panel rounded-2xl p-5 sm:p-6">
      <h3 className="mb-4 text-lg font-bold text-surface-900">
        {submitLabel.includes('Update') ? 'Edit Product' : 'Add New Product'}
      </h3>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="name" className="mb-1 block text-sm font-medium">
            Product Name *
          </label>
          <input
            id="name"
            name="name"
            value={form.name}
            onChange={onChange}
            required
            className="w-full rounded-xl border border-brand-100 px-4 py-2.5 text-sm focus:border-brand-400 focus:ring-2 focus:ring-brand-200"
          />
          {fieldError('name') && <p className="mt-1 text-xs text-red-600">{fieldError('name')}</p>}
        </div>

        <div>
          <label htmlFor="category" className="mb-1 block text-sm font-medium">
            Category *
          </label>
          <select
            id="category"
            name="category"
            value={form.category}
            onChange={onChange}
            className="w-full rounded-xl border border-brand-100 px-4 py-2.5 text-sm"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="unit" className="mb-1 block text-sm font-medium">
            Unit *
          </label>
          <input
            id="unit"
            name="unit"
            value={form.unit}
            onChange={onChange}
            placeholder="per kg, per packet..."
            required
            className="w-full rounded-xl border border-brand-100 px-4 py-2.5 text-sm"
          />
        </div>

        <div>
          <label htmlFor="price" className="mb-1 block text-sm font-medium">
            Price (₹) *
          </label>
          <input
            id="price"
            name="price"
            type="number"
            min="0"
            step="1"
            value={form.price}
            onChange={onChange}
            required
            className="w-full rounded-xl border border-brand-100 px-4 py-2.5 text-sm"
          />
        </div>

        <div>
          <label htmlFor="quantityAvailable" className="mb-1 block text-sm font-medium">
            Quantity Available
          </label>
          <input
            id="quantityAvailable"
            name="quantityAvailable"
            type="number"
            min="0"
            value={form.quantityAvailable}
            onChange={onChange}
            className="w-full rounded-xl border border-brand-100 px-4 py-2.5 text-sm"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="description" className="mb-1 block text-sm font-medium">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            rows={3}
            value={form.description}
            onChange={onChange}
            className="w-full rounded-xl border border-brand-100 px-4 py-2.5 text-sm"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="image" className="mb-1 block text-sm font-medium">
            Image URL (optional)
          </label>
          <input
            id="image"
            name="image"
            type="url"
            value={form.image}
            onChange={onChange}
            placeholder="https://..."
            className="w-full rounded-xl border border-brand-100 px-4 py-2.5 text-sm"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="tags" className="mb-1 block text-sm font-medium">
            Tags (comma separated)
          </label>
          <input
            id="tags"
            name="tags"
            value={form.tags}
            onChange={onChange}
            placeholder="dal, organic, bestseller"
            className="w-full rounded-xl border border-brand-100 px-4 py-2.5 text-sm"
          />
        </div>

        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            name="inStock"
            checked={form.inStock}
            onChange={onChange}
            className="h-4 w-4 rounded text-brand-600"
          />
          In Stock
        </label>

        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            name="featured"
            checked={form.featured}
            onChange={onChange}
            className="h-4 w-4 rounded text-brand-600"
          />
          Featured Product
        </label>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <button type="submit" className="btn-primary">
          {submitLabel}
        </button>
        <button type="button" className="btn-secondary" onClick={onReset}>
          Reset Form
        </button>
      </div>
    </form>
  );
}
