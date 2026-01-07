
import React from 'react';

interface NavbarProps {
  onCartClick: () => void;
  cartCount: number;
}

const Navbar: React.FC<NavbarProps> = ({ onCartClick, cartCount }) => {
  return (
    <nav className="sticky top-0 z-50 bg-[#FFF9F5]/90 backdrop-blur-md border-b border-[#F5E1D2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-[#8D6E63] serif tracking-tight">Sweet Crumbs</span>
            <div className="w-2 h-2 rounded-full bg-[#E1BEE7]"></div>
          </div>
          
          <div className="hidden md:flex space-x-8 text-[#5D4037] font-medium">
            <a href="#menu" className="hover:text-[#A1887F] transition-colors">Menu</a>
            <a href="#orders" className="hover:text-[#A1887F] transition-colors">Custom Orders</a>
            <a href="#about" className="hover:text-[#A1887F] transition-colors">About</a>
            <a href="#contact" className="hover:text-[#A1887F] transition-colors">Contact</a>
          </div>

          <button 
            onClick={onCartClick}
            className="relative p-2 text-[#5D4037] hover:bg-[#F5E1D2] rounded-full transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-[#FFAB91] rounded-full">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
