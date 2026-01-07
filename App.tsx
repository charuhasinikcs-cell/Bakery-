
import React, { useState, useCallback, useMemo } from 'react';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import Cart from './components/Cart';
import { PRODUCTS, REVIEWS } from './constants';
import { Product, CartItem, Category } from './types';

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<Category | 'all'>('all');

  const filteredProducts = useMemo(() => {
    return activeCategory === 'all' 
      ? PRODUCTS 
      : PRODUCTS.filter(p => p.category === activeCategory);
  }, [activeCategory]);

  const handleAddToCart = useCallback((product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  }, []);

  const handleUpdateQuantity = useCallback((id: string, delta: number) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.id === id) {
          const newQty = Math.max(0, item.quantity + delta);
          return { ...item, quantity: newQty };
        }
        return item;
      }).filter(item => item.quantity > 0);
    });
  }, []);

  const handleCheckout = () => {
    const message = encodeURIComponent(
      `Hi Sweet Crumbs! I'd like to place an order:\n\n` +
      cart.map(item => `${item.quantity}x ${item.name} ($${(item.price * item.quantity).toFixed(2)})`).join('\n') +
      `\n\nTotal: $${cart.reduce((s, i) => s + i.price * i.quantity, 0).toFixed(2)}`
    );
    window.open(`https://wa.me/1234567890?text=${message}`, '_blank');
  };

  const categories: (Category | 'all')[] = ['all', 'cakes', 'pastries', 'cupcakes', 'breads'];

  return (
    <div className="min-h-screen text-[#5D4037]">
      <Navbar 
        onCartClick={() => setIsCartOpen(true)} 
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)} 
      />

      {/* Hero Section */}
      <header className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#FDEFEF]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 relative z-10">
          <div className="flex-1 space-y-8 text-center md:text-left">
            <h1 className="text-6xl md:text-8xl font-black serif text-[#5D4037] leading-tight">
              Baking <span className="text-[#FFAB91] italic">Happiness</span> Into Every Bite.
            </h1>
            <p className="text-xl text-[#8D6E63] max-w-xl">
              Freshly handcrafted artisanal treats made with premium organic ingredients and a whole lot of love.
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <a href="#menu" className="bg-[#A1887F] text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-[#8D6E63] transition-all transform hover:scale-105">
                Explore Menu
              </a>
              <button className="bg-white border-2 border-[#F5E1D2] text-[#8D6E63] px-8 py-4 rounded-full font-bold text-lg hover:bg-[#FFF9F5] transition-all">
                Custom Orders
              </button>
            </div>
          </div>
          <div className="flex-1 relative">
            <div className="animate-float">
              <img 
                src="https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&q=80&w=800" 
                alt="Signature Pastries" 
                className="rounded-[60px] shadow-2xl rotate-3"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-white p-6 rounded-3xl shadow-xl hidden lg:block border border-[#F5E1D2]">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#FFF9F5] rounded-full flex items-center justify-center text-2xl">🍯</div>
                <div>
                  <p className="font-bold text-lg">100% Organic</p>
                  <p className="text-[#8D6E63] text-sm">Finest local ingredients</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Decorative Blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#FFECB3]/40 rounded-full blur-3xl -z-0 -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#E1BEE7]/40 rounded-full blur-3xl -z-0 -ml-36 -mb-36" />
      </header>

      {/* Menu Section */}
      <section id="menu" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-5xl font-bold serif">Our Sweet Menu</h2>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-8 py-2 rounded-full font-bold transition-all border-2 capitalize ${
                  activeCategory === cat 
                    ? 'bg-[#A1887F] text-white border-[#A1887F] shadow-lg scale-110' 
                    : 'bg-white text-[#8D6E63] border-[#F5E1D2] hover:border-[#A1887F]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onAddToCart={handleAddToCart} 
            />
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-[#FFF9F5] border-y border-[#F5E1D2]">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1 grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=400" className="rounded-3xl shadow-md h-64 w-full object-cover mt-8" alt="Baking process" />
            <img src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=400" className="rounded-3xl shadow-md h-64 w-full object-cover" alt="Baking process" />
          </div>
          <div className="flex-1 space-y-6">
            <h2 className="text-5xl font-bold serif">Born from a Flour Dust Cloud.</h2>
            <p className="text-lg leading-relaxed text-[#8D6E63]">
              Sweet Crumbs began in a small home kitchen with just one rolling pin and a dream of creating the perfect croissant. 
              Founded by Maria in 2018, we have grown into a community hub where every loaf and cake is treated as a masterpiece.
            </p>
            <p className="text-lg leading-relaxed text-[#8D6E63]">
              We believe in patience—some of our doughs ferment for over 48 hours to ensure the depth of flavor that mass-produced bread simply can't touch.
            </p>
            <div className="pt-4 border-t border-[#F5E1D2] flex gap-8">
              <div>
                <p className="text-3xl font-bold text-[#A1887F]">12+</p>
                <p className="text-sm font-semibold uppercase tracking-wider text-[#8D6E63]">Daily Specials</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-[#A1887F]">100%</p>
                <p className="text-sm font-semibold uppercase tracking-wider text-[#8D6E63]">Handmade</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-24 px-4 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold serif text-center mb-16 italic text-[#8D6E63]">Loved by Locals</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS.map(review => (
              <div key={review.id} className="p-8 bg-[#FFF9F5] rounded-[40px] border border-[#F5E1D2] flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <img src={review.avatar} alt={review.user} className="w-14 h-14 rounded-full" />
                  <div>
                    <p className="font-bold text-[#5D4037]">{review.user}</p>
                    <div className="flex text-[#FFAB91] text-xs">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <svg key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-current' : 'text-gray-300'}`} viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="italic text-[#8D6E63]">"{review.comment}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-[#5D4037] text-white py-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2 space-y-6">
            <h2 className="text-3xl font-bold serif">Sweet Crumbs</h2>
            <p className="text-[#A1887F] max-w-md">
              Bringing the artisan touch to your doorstep. Join our newsletter for baking tips and secret recipes.
            </p>
            <div className="flex gap-4">
              <input 
                type="email" 
                placeholder="Your Email" 
                className="bg-white/10 border border-white/20 rounded-full px-6 py-3 flex-1 focus:outline-none focus:ring-2 focus:ring-[#FFAB91]" 
              />
              <button className="bg-[#FFAB91] text-[#5D4037] px-8 py-3 rounded-full font-bold">Join</button>
            </div>
          </div>
          <div className="space-y-4">
            <h4 className="font-bold uppercase tracking-widest text-sm text-[#A1887F]">Visit Us</h4>
            <p>123 Bakery Lane</p>
            <p>Flour District, CA 90210</p>
            <p>Mon - Sun: 7am - 6pm</p>
          </div>
          <div className="space-y-4">
            <h4 className="font-bold uppercase tracking-widest text-sm text-[#A1887F]">Contact</h4>
            <p>hello@sweetcrumbs.com</p>
            <p>(555) 123-4567</p>
            <div className="flex gap-4 pt-4">
              <a href="#" className="hover:text-[#FFAB91] transition-colors text-2xl">📸</a>
              <a href="#" className="hover:text-[#FFAB91] transition-colors text-2xl">📘</a>
              <a href="#" className="hover:text-[#FFAB91] transition-colors text-2xl">🐦</a>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-white/10 mt-20 pt-10 text-center text-[#A1887F] text-sm">
          <p>© 2024 Sweet Crumbs Bakery. Crafted with 🤎 and Sugar.</p>
        </div>
      </footer>

      {/* Floating Action Button for WhatsApp */}
      <a 
        href="https://wa.me/1234567890" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-[60] bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all group flex items-center gap-2"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.937 3.659 1.432 5.631 1.432h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 font-bold whitespace-nowrap">Chat with us</span>
      </a>

      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cart} 
        onUpdateQuantity={handleUpdateQuantity}
        onCheckout={handleCheckout}
      />
    </div>
  );
};

export default App;
