import { ProductList } from '../features/product/ProductList.js';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input.js';
import { ArrowRight } from 'lucide-react';

const HomePage = () => {
  return (
    <div className="animate-in fade-in duration-700">
      
      {/* 1. Hero Section (The "Hook") */}
      <section className="relative overflow-hidden bg-white py-24 sm:py-32">
        {/* Decorative background elements */}
        <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-emerald-50/50 blur-3xl"></div>
        <div className="absolute -left-20 -bottom-20 h-96 w-96 rounded-full bg-slate-50 blur-3xl"></div>

        <div className="container relative mx-auto px-4 text-center sm:px-6">
          <h1 className="mx-auto max-w-4xl text-5xl font-bold tracking-tight text-slate-900 sm:text-7xl">
            Everything you love, <br />  
            <span className="text-emerald-700">delivered to your door.</span>
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-slate-500">
            Discover a curated collection of world-class gadgets and premium 
            essentials designed for the modern creator.
          </p>
          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" className="h-12 rounded-md bg-emerald-700 px-10 text-base font-semibold transition-all hover:bg-emerald-800 shadow-sm">
              Shop Now
            </Button>
            <Button size="lg" variant="outline" className="h-12 rounded-md border-slate-200 px-8 text-base font-semibold text-slate-700 hover:bg-slate-50 gap-2">
              View Catalog <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* 2. Product Catalog Section */}
      <section className="container mx-auto px-4 py-20 sm:px-6">
        <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Featured Collections</h2>
            <p className="mt-2 text-slate-500 text-lg">Hand-picked by our experts for your digital workflow.</p>
          </div>
          <Button variant="link" className="px-0 text-emerald-700 font-bold text-base hover:no-underline hover:text-emerald-800">
            Browse all categories →
          </Button>
        </div>

        {/* Feature Component */}
        <ProductList />
      </section>

      {/* 3. Simple Newsletter Section */}
      <section className="border-y border-slate-100 bg-slate-50/30 py-20">
        <div className="container mx-auto px-4 text-center sm:px-6">
          <h3 className="text-3xl font-bold tracking-tight text-slate-900">Never miss a drop.</h3>
          <p className="mt-4 text-slate-500">Join 50k+ tech enthusiasts and get notified about exclusive sales.</p>
          <div className="mx-auto mt-8 flex max-w-md gap-3">
            <Input placeholder="Enter your email" className="h-12 rounded-md border-slate-200 bg-white shadow-sm focus-visible:ring-emerald-700" />
            <Button className="h-12 rounded-md bg-emerald-950 px-8 font-semibold transition-colors hover:bg-emerald-900">Join</Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;