export function ProductCardSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-surface-100 bg-white p-4 shadow-soft">
      <div className="mb-4 h-36 rounded-xl bg-surface-100" />
      <div className="mb-2 h-4 w-3/4 rounded bg-surface-100" />
      <div className="mb-4 h-3 w-1/2 rounded bg-surface-100" />
      <div className="h-10 rounded-xl bg-surface-100" />
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}
