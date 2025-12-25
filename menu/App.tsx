
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { categories, menuItems, sideOptions } from './data';
import { MenuItem, CartItem } from './types';
import MenuCard from './components/MenuCard';

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>(categories[0].id);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  // Fixed type mismatch: using HTMLElement instead of HTMLDivElement for section refs
  const categoryRefs = useRef<{ [key: string]: HTMLElement | null }>({});

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, cartQuantity: i.cartQuantity + 1 } : i);
      }
      return [...prev, { ...item, cartQuantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === id);
      if (existing && existing.cartQuantity > 1) {
        return prev.map(i => i.id === id ? { ...i, cartQuantity: i.cartQuantity - 1 } : i);
      }
      return prev.filter(i => i.id !== id);
    });
  };

  const cartTotal = useMemo(() => cart.reduce((acc, item) => acc + (item.price * item.cartQuantity), 0), [cart]);

  const scrollToCategory = (id: string) => {
    setActiveCategory(id);
    const element = categoryRefs.current[id];
    if (element) {
      const offset = 140; // sticky header height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      let current = activeCategory;
      for (const cat of categories) {
        const element = categoryRefs.current[cat.id];
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 160) {
            current = cat.id;
          }
        }
      }
      setActiveCategory(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeCategory]);

  return (
    <div className="min-h-screen pb-24">
      {/* Top Branding & Info */}
      <header className="sticky top-0 z-40 bg-zinc-950/95 backdrop-blur-md border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="bg-yellow-500 text-black px-4 py-1.5 rounded-md">
              <h1 className="brand-font text-2xl font-black uppercase tracking-tighter italic leading-none">
                CHICKEN STR<span className="text-zinc-900 tracking-[-0.2em]">EE</span>T
              </h1>
              <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-900 mt-0.5">Naan & Fried Chicken</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 overflow-x-auto no-scrollbar py-1">
            <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-full shrink-0">
              <span className="text-lg">{sideOptions.icon}</span>
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-zinc-500 uppercase leading-none">{sideOptions.name}</span>
                <span className="text-yellow-500 font-bold leading-none">{sideOptions.price} DA</span>
              </div>
            </div>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="bg-zinc-800 hover:bg-zinc-700 p-2.5 rounded-full relative shrink-0"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-yellow-500 text-black text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-zinc-950">
                  {cart.reduce((a, b) => a + b.cartQuantity, 0)}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Categories Tab Bar */}
        <nav className="max-w-7xl mx-auto px-4 border-t border-zinc-900 overflow-x-auto no-scrollbar">
          <ul className="flex items-center gap-1 md:gap-4 h-14">
            {categories.map((cat) => (
              <li key={cat.id} className="shrink-0">
                <button
                  onClick={() => scrollToCategory(cat.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all brand-font text-sm uppercase tracking-wider font-bold ${
                    activeCategory === cat.id 
                      ? 'bg-yellow-500 text-black shadow-lg shadow-yellow-500/20' 
                      : 'text-zinc-500 hover:text-white'
                  }`}
                >
                  <span className="text-base">{cat.icon}</span>
                  {cat.name}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 mt-8">
        {categories.map((cat) => (
          <section 
            key={cat.id} 
            // Fixed ref callback to return void and use correct HTMLElement type for <section>
            ref={(el) => { categoryRefs.current[cat.id] = el; }}
            className="mb-12 scroll-mt-36"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="h-10 w-2 bg-yellow-500 rounded-full"></div>
              <h2 className="text-3xl font-black brand-font uppercase tracking-tight italic">
                {cat.name}
              </h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {menuItems
                .filter((item) => item.category === cat.id)
                .map((item) => (
                  <MenuCard key={item.id} item={item} onAdd={addToCart} />
                ))}
            </div>
          </section>
        ))}
      </main>

      {/* Cart Overlay / Modal */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-zinc-950/80 backdrop-blur-sm" onClick={() => setIsCartOpen(false)}></div>
          <div className="relative bg-zinc-900 w-full max-w-md rounded-2xl border border-zinc-800 shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
            <div className="p-4 border-b border-zinc-800 flex items-center justify-between">
              <h2 className="brand-font text-xl font-bold uppercase tracking-wider flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                Your Order
              </h2>
              <button onClick={() => setIsCartOpen(false)} className="p-1 hover:bg-zinc-800 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 no-scrollbar">
              {cart.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-zinc-500 italic">Your cart is empty</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div key={item.id} className="flex justify-between items-center bg-zinc-950 p-3 rounded-xl border border-zinc-800">
                      <div>
                        <h4 className="font-bold uppercase text-sm">{item.name}</h4>
                        <p className="text-yellow-500 font-bold text-xs">{item.price} DA</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <button onClick={() => removeFromCart(item.id)} className="w-8 h-8 flex items-center justify-center bg-zinc-800 rounded-lg text-lg">-</button>
                        <span className="font-bold text-sm min-w-[20px] text-center">{item.cartQuantity}</span>
                        <button onClick={() => addToCart(item)} className="w-8 h-8 flex items-center justify-center bg-yellow-500 text-black font-bold rounded-lg text-lg">+</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="p-4 border-t border-zinc-800 bg-zinc-900/50">
              <div className="flex justify-between items-center mb-4">
                <span className="text-zinc-400 font-bold uppercase text-sm">Total</span>
                <span className="text-2xl font-black brand-font text-yellow-500">{cartTotal} DA</span>
              </div>
              <button 
                disabled={cart.length === 0}
                className="w-full bg-yellow-500 disabled:opacity-50 disabled:cursor-not-allowed text-black py-3 rounded-xl brand-font font-black uppercase text-lg tracking-widest transition-transform active:scale-95"
              >
                Checkout Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Order Button (Mobile Only) */}
      {cart.length > 0 && !isCartOpen && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-full max-w-sm px-4">
          <button 
            onClick={() => setIsCartOpen(true)}
            className="w-full bg-yellow-500 text-black py-4 rounded-full brand-font font-black uppercase tracking-widest shadow-2xl shadow-yellow-500/30 flex items-center justify-center gap-3 active:scale-95 transition-all"
          >
            <span>View Order</span>
            <span className="bg-black text-yellow-500 w-6 h-6 rounded-full text-xs flex items-center justify-center">{cart.reduce((a, b) => a + b.cartQuantity, 0)}</span>
            <span className="border-l border-black/20 pl-3">{cartTotal} DA</span>
          </button>
        </div>
      )}

      {/* Footer Decoration */}
      <footer className="py-12 px-4 text-center border-t border-zinc-900 bg-zinc-950">
        <div className="flex flex-col items-center gap-4 opacity-30 grayscale pointer-events-none">
          <div className="brand-font text-5xl font-black uppercase italic tracking-tighter">
            CHICKEN STRE<span className="tracking-[-0.2em]">EE</span>T
          </div>
          <p className="text-xs uppercase tracking-widest font-bold">The original street food taste</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
