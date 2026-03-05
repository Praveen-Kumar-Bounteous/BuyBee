import { Outlet, Link } from 'react-router-dom';
import { ShoppingCart, User, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const MainLayout = () => {
    return (
        <div className="flex min-h-screen flex-col bg-white">
            {/* 1. Global Header */}
            <header className="sticky top-0 z-50 w-full border-b border-emerald-50 bg-white/95 backdrop-blur-md">
                <div className="container mx-auto flex h-20 items-center justify-between px-4 sm:px-6">

                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 transition-opacity hover:opacity-90">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-600 text-white shadow-sm shadow-emerald-200">
                                <ShoppingBag className="h-5 w-5" />
                            </div>

                            <div className="flex flex-col leading-tight">
                                <span className="text-xl font-bold tracking-tight text-slate-800">
                                    BuyBee
                                </span>
                                <span className="text-xs text-slate-500 font-medium">
                                    Buzz Into Better Deals.
                                </span>
                            </div>
                        </div>
                    </Link>


                    {/* Navigation Actions */}
                    <div className="flex items-center gap-2 sm:gap-4">
                        <Link to="/cart">
                            <Button variant="ghost" size="icon" className="relative rounded-full hover:bg-emerald-50 hover:text-emerald-700">
                                <ShoppingCart className="h-5 w-5 text-slate-600" />
                                <Badge className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600 p-0 text-[10px] font-medium text-white">
                                    0
                                </Badge>
                            </Button>
                        </Link>

                        <Link to="/login">
                            <Button className="hidden rounded-md bg-emerald-900 px-6 font-medium transition-colors hover:bg-emerald-800 sm:flex">
                                Log In
                            </Button>
                            <Button variant="ghost" size="icon" className="flex rounded-full sm:hidden">
                                <User className="h-5 w-5 text-slate-600" />
                            </Button>
                        </Link>
                    </div>
                </div>
            </header>

            {/* 2. Main Content Area */}
            <main className="flex-1">
                <Outlet /> {/* This renders HomePage or ProductDetails */}
            </main>

            {/* 3. Corporate Footer */}
            <footer className="border-t border-slate-100 bg-slate-50/50">
                <div className="container mx-auto px-4 py-16 sm:px-6">
                    <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
                        <div className="col-span-1 md:col-span-2">
                            <span className="text-xl font-bold text-emerald-700">BuyBee</span>
                            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-600">
                                Curated products. Trusted quality. Fast delivery.
                                Everything you need, all in one place.
                            </p>
                        </div>
                        <div>
                            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-900">Shop</h4>
                            <ul className="mt-4 space-y-2 text-sm text-slate-600">
                                <li><Link to="/" className="transition-colors hover:text-emerald-600">All Products</Link></li>
                                <li><Link to="/" className="transition-colors hover:text-emerald-600">Featured Items</Link></li>
                                <li><Link to="/" className="transition-colors hover:text-emerald-600">New Arrivals</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-900">Support</h4>
                            <ul className="mt-4 space-y-2 text-sm text-slate-600">
                                <li><Link to="/" className="transition-colors hover:text-emerald-600">Order Status</Link></li>
                                <li><Link to="/" className="transition-colors hover:text-emerald-600">Shipping Policy</Link></li>
                                <li><Link to="/" className="transition-colors hover:text-emerald-600">Help Center</Link></li>
                            </ul>
                        </div>
                    </div>
                    <div className="mt-16 border-t border-slate-200/60 pt-8 text-center text-xs font-medium text-slate-400">
                        © 2026 BuyBee Inc. Buzz Into Better Deals.
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default MainLayout;