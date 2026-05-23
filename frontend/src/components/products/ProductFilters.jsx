import { Search, SlidersHorizontal } from 'lucide-react';
import { CATEGORIES, SORT_OPTIONS } from '../../utils/constants';

export default function ProductFilters({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  sort,
  onSortChange,
  inStockOnly,
  onInStockChange,
  total = 0,
}) {
  return (
    <div className="glass-panel rounded-2xl p-4 sm:p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-medium text-surface-900/70">
          <SlidersHorizontal className="h-4 w-4 text-brand-600" aria-hidden />
          <span>{total} products found</span>
        </div>
        <label className="flex cursor-pointer items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => onInStockChange(e.target.checked)}
            className="h-4 w-4 rounded border-brand-300 text-brand-600 focus:ring-brand-500"
          />
          In stock only
        </label>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <div className="relative lg:col-span-5">
          <label htmlFor="product-search" className="sr-only">
            Search products
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-surface-900/40"
            aria-hidden
          />
          <input
            id="product-search"
            type="search"
            placeholder="Search rice, dal, masala, soap..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full rounded-xl border border-brand-100 bg-white py-3 pl-10 pr-4 text-sm shadow-sm focus:border-brand-400 focus:ring-2 focus:ring-brand-200"
          />
        </div>

        <div className="lg:col-span-4">
          <label htmlFor="category-filter" className="sr-only">
            Filter by category
          </label>
          <select
            id="category-filter"
            value={category}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="w-full rounded-xl border border-brand-100 bg-white px-4 py-3 text-sm shadow-sm focus:border-brand-400 focus:ring-2 focus:ring-brand-200"
          >
            <option value="all">All Categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-3">
          <label htmlFor="sort-filter" className="sr-only">
            Sort products
          </label>
          <select
            id="sort-filter"
            value={sort}
            onChange={(e) => onSortChange(e.target.value)}
            className="w-full rounded-xl border border-brand-100 bg-white px-4 py-3 text-sm shadow-sm focus:border-brand-400 focus:ring-2 focus:ring-brand-200"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
