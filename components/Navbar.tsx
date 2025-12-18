
import React from 'react';
import { ShoppingCart, Dumbbell, User, Search } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onSearch: (query: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ cartCount, onOpenCart, onSearch }) => {
  return (
    <nav className="sticky top-0 z-50 glass-effect border-b border-white/10 px-4 md:px-8 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Dumbbell className="text-red-500 w-8 h-8" />
          <span className="text-2xl font-black tracking-tighter uppercase italic">IronPeak</span>
        </div>

        <div className="hidden md:flex flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Search equipment, supplements..." 
              className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-red-500/50 transition-all"
              onChange={(e) => onSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="flex items-center space-x-6">
          <button className="hidden sm:block text-gray-300 hover:text-white transition-colors">Shop</button>
          <button className="hidden sm:block text-gray-300 hover:text-white transition-colors">Trainers</button>
          <div className="relative cursor-pointer group" onClick={onOpenCart}>
            <ShoppingCart className="w-6 h-6 text-gray-300 group-hover:text-red-500 transition-colors" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                {cartCount}
              </span>
            )}
          </div>
          <button className="p-1.5 bg-red-600 rounded-full hover:bg-red-700 transition-colors">
            <User className="w-5 h-5" />
          </button>
        </div>
      </div>
    </nav>
  );
};
