import { useProducts } from './product.hooks.js';
import { ProductCard } from './ProductCard.js';

export const ProductList = () => {
  const { data: products, isLoading, isError, error } = useProducts();

  if (isLoading) return <div className="text-center py-20">Loading BuyBee items...</div>;
  
  if (isError) return <div className="text-red-500 text-center py-20">Error: {(error as any).message}</div>;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
      {products?.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};