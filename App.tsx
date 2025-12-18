
import React, { useState, useMemo } from 'react';
import { Navbar } from './components/Navbar';
import { ProductCard } from './components/ProductCard';
import { Cart } from './components/Cart';
import { ChatBot } from './components/ChatBot';
import { PRODUCTS } from './constants';
import { Product, CartItem } from './types';
import { ArrowRight, Zap, Shield, Truck, Instagram, Twitter, Youtube, User, Dumbbell } from 'lucide-react';

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           p.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const categories = ['All', 'Equipment', 'Supplements', 'Apparel'];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Navbar 
        cartCount={cart.reduce((sum, i) => sum + i.quantity, 0)} 
        onOpenCart={() => setIsCartOpen(true)}
        onSearch={setSearchQuery}
      />

      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
            alt="Gym Background" 
            className="w-full h-full object-cover opacity-40 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center space-x-2 bg-red-600/20 border border-red-500/50 rounded-full px-4 py-1.5 text-red-500 text-xs font-bold uppercase tracking-widest animate-bounce">
            <Zap className="w-3 h-3" />
            <span>Limited Time: 20% Off All Equipment</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black italic uppercase leading-tight tracking-tighter">
            Ascend Your <br /><span className="text-red-600 underline decoration-4 underline-offset-8">Limits</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 font-light max-w-2xl mx-auto">
            Elite-grade performance gear and science-backed supplements engineered for those who refuse to be average.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button className="w-full sm:w-auto px-10 py-4 bg-red-600 text-white font-bold rounded-full hover:bg-red-700 transition-all flex items-center justify-center space-x-2 group">
              <span>Explore Gear</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button className="w-full sm:w-auto px-10 py-4 glass-effect border border-white/20 text-white font-bold rounded-full hover:bg-white/10 transition-all">
              Our Story
            </button>
          </div>
        </div>
      </section>

      {/* Stats/Trust Bar */}
      <div className="glass-effect border-y border-white/5 py-10 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="flex items-center space-x-4">
            <Truck className="w-8 h-8 text-red-500" />
            <div>
              <h4 className="font-bold text-sm uppercase">Fast Delivery</h4>
              <p className="text-xs text-gray-400">2-3 Business Days</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Shield className="w-8 h-8 text-red-500" />
            <div>
              <h4 className="font-bold text-sm uppercase">Elite Quality</h4>
              <p className="text-xs text-gray-400">Premium Materials Only</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <User className="w-8 h-8 text-red-500" />
            <div>
              <h4 className="font-bold text-sm uppercase">24/7 Expert AI</h4>
              <p className="text-xs text-gray-400">Personalized Coaching</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Zap className="w-8 h-8 text-red-500" />
            <div>
              <h4 className="font-bold text-sm uppercase">Secured Billing</h4>
              <p className="text-xs text-gray-400">100% Encrypted</p>
            </div>
          </div>
        </div>
      </div>

      {/* Store Front */}
      <main className="max-w-7xl mx-auto px-4 py-20">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 space-y-6 md:space-y-0">
          <div>
            <h2 className="text-4xl font-black uppercase italic tracking-tighter">The Vault</h2>
            <p className="text-gray-400 text-sm mt-1">Performance tools for every discipline.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-xs font-bold transition-all uppercase tracking-widest ${
                  activeCategory === cat 
                  ? 'bg-red-600 text-white shadow-lg shadow-red-900/40' 
                  : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 opacity-50">
            <p className="text-xl">No products matched your search.</p>
            <button onClick={() => setSearchQuery('')} className="mt-4 text-red-500 underline uppercase text-sm font-bold">Clear Filters</button>
          </div>
        )}
      </main>

      {/* Social Banner */}
      <section className="bg-red-600 py-16 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between text-center md:text-left space-y-8 md:space-y-0">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-5xl font-black uppercase italic tracking-tighter">Join The IronPeak Community</h2>
            <p className="text-red-100 mt-2 text-lg">Tag us in your PRs for a chance to be featured on our official channel.</p>
          </div>
          <div className="flex space-x-6">
            <Instagram className="w-10 h-10 cursor-pointer hover:scale-110 transition-transform" />
            <Twitter className="w-10 h-10 cursor-pointer hover:scale-110 transition-transform" />
            <Youtube className="w-10 h-10 cursor-pointer hover:scale-110 transition-transform" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-20 px-4 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12">
          <div className="col-span-2 md:col-span-1 space-y-6">
            <div className="flex items-center space-x-2">
              <Dumbbell className="text-red-500 w-8 h-8" />
              <span className="text-2xl font-black uppercase tracking-tighter italic">IronPeak</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              We aren't just selling equipment. We're building the infrastructure for your success. IronPeak is committed to excellence in every rep.
            </p>
          </div>
          <div>
            <h4 className="font-bold uppercase text-xs mb-6 tracking-widest text-red-500">Shop</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="hover:text-white cursor-pointer transition-colors">All Equipment</li>
              <li className="hover:text-white cursor-pointer transition-colors">Supplements</li>
              <li className="hover:text-white cursor-pointer transition-colors">Performance Apparel</li>
              <li className="hover:text-white cursor-pointer transition-colors">Gift Cards</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold uppercase text-xs mb-6 tracking-widest text-red-500">Support</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="hover:text-white cursor-pointer transition-colors">Order Tracking</li>
              <li className="hover:text-white cursor-pointer transition-colors">Returns & Refunds</li>
              <li className="hover:text-white cursor-pointer transition-colors">Shipping Info</li>
              <li className="hover:text-white cursor-pointer transition-colors">Contact Us</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold uppercase text-xs mb-6 tracking-widest text-red-500">Legal</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="hover:text-white cursor-pointer transition-colors">Privacy Policy</li>
              <li className="hover:text-white cursor-pointer transition-colors">Terms of Service</li>
              <li className="hover:text-white cursor-pointer transition-colors">Affiliate Program</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600 space-y-4 md:space-y-0">
          <p>© 2024 IRONPEAK FITNESS LTD. ALL RIGHTS RESERVED.</p>
          <div className="flex space-x-6">
            <span className="hover:text-white cursor-pointer">Privacy</span>
            <span className="hover:text-white cursor-pointer">Cookies</span>
            <span className="hover:text-white cursor-pointer">Accessibility</span>
          </div>
        </div>
      </footer>

      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cart} 
        onUpdateQuantity={updateQuantity} 
        onRemove={removeFromCart} 
      />

      <ChatBot />
    </div>
  );
};

export default App;
