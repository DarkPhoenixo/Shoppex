import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import HeroSection from '../components/home/HeroSection';
import CategorySection from '../components/home/CategorySection';
import TrustBadges from '../components/home/TrustBadges';
import WhatsAppCTA from '../components/home/WhatsAppCTA';
import StoreMap from '../components/map/StoreMap';
import ProductCard from '../components/products/ProductCard';
import { ProductGridSkeleton } from '../components/ui/Skeleton';
import Button from '../components/ui/Button';
import { useFeaturedProducts } from '../hooks/useProducts';

export default function HomePage() {
  const { products, loading } = useFeaturedProducts(8);

  return (
    <>
      <HeroSection />
      <TrustBadges />
      <CategorySection />

      <section className="mt-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="section-title">Featured Products</h2>
            <p className="section-subtitle">Customer favourites — fresh picks from our shelves.</p>
          </div>
          <Link to="/products">
            <Button variant="secondary">
              View All
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Button>
          </Link>
        </div>

        {loading ? (
          <ProductGridSkeleton count={8} />
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product, index) => (
              <ProductCard key={product._id} product={product} index={index} />
            ))}
          </div>
        )}
      </section>

      <WhatsAppCTA />
      <div className="mt-16">
        <StoreMap />
      </div>
    </>
  );
}
