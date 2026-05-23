import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/products/ProductCard';
import ProductFilters from '../components/products/ProductFilters';
import EmptyState from '../components/ui/EmptyState';
import { ProductGridSkeleton } from '../components/ui/Skeleton';
import { useProducts } from '../hooks/useProducts';
import { useDebounce } from '../hooks/useDebounce';

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('q') || '');
  const debouncedSearch = useDebounce(search);

  const category = searchParams.get('category') || 'all';
  const sort = searchParams.get('sort') || 'name-asc';
  const inStockOnly = searchParams.get('inStock') === 'true';

  const queryParams = useMemo(
    () => ({
      q: debouncedSearch || undefined,
      category: category !== 'all' ? category : undefined,
      sort,
      inStock: inStockOnly ? 'true' : undefined,
      limit: 100,
    }),
    [debouncedSearch, category, sort, inStockOnly]
  );

  const { products, loading, error, meta } = useProducts(queryParams);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'all') next.delete(key);
    else next.set(key, value);
    setSearchParams(next, { replace: true });
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="section-title">Our Products</h1>
        <p className="section-subtitle">
          Browse our full inventory of 100 grocery items — search, filter, and order on WhatsApp.
        </p>
      </div>

      <ProductFilters
        search={search}
        onSearchChange={setSearch}
        category={category}
        onCategoryChange={(v) => updateParam('category', v)}
        sort={sort}
        onSortChange={(v) => updateParam('sort', v)}
        inStockOnly={inStockOnly}
        onInStockChange={(v) => updateParam('inStock', v ? 'true' : '')}
        total={meta.total}
      />

      {error && (
        <div className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}. Make sure the backend is running and seeded.
        </div>
      )}

      <div className="mt-8">
        {loading ? (
          <ProductGridSkeleton count={12} />
        ) : products.length === 0 ? (
          <EmptyState
            title="No matching products"
            description="Try a different search term or category filter."
            actionLabel="View all products"
            actionTo="/products"
          />
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product, index) => (
              <ProductCard key={product._id} product={product} index={index} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
