import { useParams, useNavigate } from 'react-router-dom';
import { useProductDetails } from './product.hooks.js';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, ArrowLeft, ShieldCheck, Truck } from 'lucide-react';

export const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: product, isLoading, isError } = useProductDetails(id || '');

  if (isLoading) return <div className="py-20 text-center font-medium animate-pulse text-slate-500">Loading Product Details...</div>;
  if (isError || !product) return <div className="py-20 text-center text-red-500 font-bold">Product Not Found.</div>;

  return (
    <div className="container mx-auto px-4 py-12">
      {/* 1. Back Button */}
      <Button 
        variant="ghost" 
        onClick={() => navigate(-1)} 
        className="mb-8 gap-2 hover:bg-emerald-50 hover:text-emerald-700"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Catalog
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        
        {/* 2. Left Column: Image Showcase */}
        <div className="bg-gradient-to-b from-slate-50 to-emerald-50/40 rounded-3xl p-12 flex items-center justify-center sticky top-24 border border-slate-100 shadow-sm">
          <img 
            src={product.product_img} 
            alt={product.title} 
            className="max-h-125 w-full object-contain drop-shadow-xl hover:scale-105 transition-transform duration-500" 
          />
        </div>

        {/* 3. Right Column: Product Content */}
        <div className="flex flex-col">
          <Badge className="w-fit mb-4 bg-emerald-100 text-emerald-700 hover:bg-emerald-100 border-none px-4 py-1 text-sm font-bold">
            IN STOCK
          </Badge>
          
          <h1 className="text-5xl font-black text-slate-900 leading-tight">
            {product.title}
          </h1>
          
          <div className="mt-6 flex items-baseline gap-4">
            <span className="text-4xl font-black text-emerald-600">
              ₹{product.price.toLocaleString()}
            </span>
            <span className="text-slate-400 line-through text-xl">
              ₹{(product.price * 1.2).toFixed(2)}
            </span>
          </div>

          <p className="mt-8 text-lg text-slate-600 leading-relaxed border-l-4 border-emerald-200 pl-6 italic">
            {product.description}
          </p>

          {/* Trust Badges */}
          <div className="mt-10 grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-4 rounded-xl bg-white border border-slate-100 shadow-sm">
              <Truck className="text-emerald-600 h-6 w-6" />
              <span className="text-sm font-semibold text-slate-700">Free Fast Delivery</span>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-xl bg-white border border-slate-100 shadow-sm">
              <ShieldCheck className="text-emerald-600 h-6 w-6" />
              <span className="text-sm font-semibold text-slate-700">2-Year Warranty</span>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-12 flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="flex-1 bg-emerald-900 py-8 text-lg font-bold hover:bg-emerald-800 transition-colors shadow-lg shadow-emerald-200">
              Buy Now
            </Button>
            <Button size="lg" variant="outline" className="flex-1 py-8 text-lg font-bold border-2 gap-3 hover:bg-emerald-50 hover:border-emerald-300">
              <ShoppingCart className="h-6 w-6" />
              Add to Cart
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};