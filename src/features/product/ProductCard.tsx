import { Link } from 'react-router-dom';
import { ShoppingCart, Eye } from 'lucide-react';
import type { Product } from '../../types/product.types.js';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter } from '@/components/ui/card.js';

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <Card className="group relative overflow-hidden border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-100/60">
      
      {/* 1. Product Image Section */}
      <div className="relative aspect-square overflow-hidden bg-slate-50">
        <Link to={`/products/${product.id}`}>
          <img
            src={product.product_img}
            alt={product.title}
            className="h-full w-full object-contain p-6 transition-transform duration-500 group-hover:scale-105"
          />
        </Link>
        
        {/* Quick View Overlay (Appears on Hover) */}
        <div className="absolute inset-0 flex items-center justify-center gap-2 bg-emerald-900/10 backdrop-blur-[1px] opacity-0 transition-all duration-300 group-hover:opacity-100">
          <Link to={`/products/${product.id}`}>
            <Button
              size="icon"
              variant="secondary"
              className="rounded-full bg-white shadow-lg hover:bg-emerald-50"
            >
              <Eye className="h-4 w-4 text-emerald-700" />
            </Button>
          </Link>
        </div>

        {/* Optional: "New" or "Hot" Badge */}
        <Badge className="absolute left-3 top-3 bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm">
          New Arrival
        </Badge>
      </div>

      {/* 2. Product Info Section */}
      <CardContent className="p-4">
        <Link to={`/products/${product.id}`}>
          <h3 className="mb-1 truncate text-lg font-bold text-slate-900 transition-colors hover:text-emerald-600">
            {product.title}
          </h3>
        </Link>
        
        <p className="line-clamp-2 min-h-10 text-sm text-slate-500">
          {product.description}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-2xl font-black text-slate-900">
            ₹{product.price.toLocaleString()}
          </span>
          <span className="text-xs font-medium text-emerald-600">
            Free Shipping
          </span>
        </div>
      </CardContent>

      {/* 3. Action Section */}
      <CardFooter className="p-4 pt-0">
        <Button 
          className="w-full gap-2 bg-emerald-900 py-6 text-base font-semibold transition-colors hover:bg-emerald-800"
        >
          <ShoppingCart className="h-5 w-5" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
};