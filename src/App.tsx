import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Trash2, X, Plus, Minus, CreditCard, ExternalLink, Leaf } from 'lucide-react';

import Navbar from './components/Navbar';
import HomeView from './components/HomeView';
import STEMKitView from './components/STEMKitView';
import CatalogView from './components/CatalogView';
import DashboardView from './components/DashboardView';
import CheckoutView from './components/CheckoutView';

import { ActiveTab, CartItem, Product, Order } from './types';
import { products } from './products';

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  // Synchronize theme with the root html tag class
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
      root.classList.remove('dark');
    } else {
      root.classList.add('dark');
      root.classList.remove('light');
    }
  }, [theme]);
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product>(products[0]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [preselectedCategory, setPreselectedCategory] = useState('');

  // Orders state initialized with seed orders for display on Admin Dashboard
  const [orders, setOrders] = useState<Order[]>([
    {
      id: 'ECC-9231',
      fullName: 'Alice Schmidt',
      phone: '+1 (555) 123-4567',
      email: 'alice@example.com',
      address: '123 Circular Way',
      city: 'Berlin',
      notes: 'Deliver to front desk please',
      items: [
        {
          id: 'p-titan',
          name: 'EcoCycle Titan-X1000',
          price: 18500,
          quantity: 1,
          image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=600',
          configuration: 'Enterprise Smart Pack'
        }
      ],
      subtotal: 18500,
      status: 'Completed',
      date: 'Jan 12, 2024'
    },
    {
      id: 'ECC-9232',
      fullName: 'Julian Meier',
      phone: '+49 176 9876543',
      email: 'julian@example.com',
      address: 'Hauptstraße 45',
      city: 'Munich',
      notes: '',
      items: [
        {
          id: 'p-robot-sentinel',
          name: 'Sentinel-V3 Recycler',
          price: 12400,
          quantity: 1,
          image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=600',
          configuration: 'Dual-Sorting Extension'
        }
      ],
      subtotal: 12400,
      status: 'pending',
      date: 'Jan 12, 2024'
    },
    {
      id: 'ECC-9233',
      fullName: 'Karl Lager',
      phone: '+1 (555) 987-6543',
      email: 'karl@lager.io',
      address: '789 Industrial Blvd',
      city: 'Detroit',
      notes: 'Ring bell on arrival',
      items: [
        {
          id: 'ind-sorting',
          name: 'AeroSort Sorting Arm',
          price: 8900,
          quantity: 1,
          image: 'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&q=80&w=600',
          configuration: 'Default Industrial Pack'
        }
      ],
      subtotal: 8900,
      status: 'rejected',
      date: 'Jan 11, 2024'
    }
  ]);

  // Global Cart Actions
  const addToCart = (product: Product, quantity: number, configuration: string) => {
    setCart(prev => {
      const existingIndex = prev.findIndex(item => item.id === product.id && item.configuration === configuration);
      if (existingIndex > -1) {
        const nextCart = [...prev];
        nextCart[existingIndex].quantity += quantity;
        return nextCart;
      } else {
        return [...prev, {
          id: product.id,
          name: product.name,
          price: product.price,
          quantity,
          image: product.image,
          configuration
        }];
      }
    });
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setActiveTab('stem-kit');
  };

  const updateCartQuantity = (id: string, configuration: string, nextQty: number) => {
    if (nextQty <= 0) {
      setCart(prev => prev.filter(item => !(item.id === id && item.configuration === configuration)));
    } else {
      setCart(prev => prev.map(item => {
        if (item.id === id && item.configuration === configuration) {
          return { ...item, quantity: nextQty };
        }
        return item;
      }));
    }
  };

  const removeCartItem = (id: string, configuration: string) => {
    setCart(prev => prev.filter(item => !(item.id === id && item.configuration === configuration)));
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <div className={`bg-brand-bg text-brand-dark min-h-screen flex flex-col justify-between antialiased selection:bg-primary/20 ${theme}`} id="main-app-container">
      
      {/* Top Navbar Header */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        cartCount={cartCount} 
        onCartClick={() => setIsCartOpen(true)} 
        searchQuery={searchQuery}
        setSearchQuery={(query) => {
          setSearchQuery(query);
          if (query && activeTab !== 'catalog') {
            setActiveTab('catalog');
          }
        }}
        theme={theme}
        onToggleTheme={() => setTheme(prev => prev === 'light' ? 'dark' : 'light')}
      />

      {/* Main Routed Content Views */}
      <div className="flex-1">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <HomeView 
                setActiveTab={setActiveTab} 
                addToCart={addToCart} 
                onProductClick={handleProductClick} 
                onCategoryClick={(category) => {
                  setPreselectedCategory(category);
                  setActiveTab('catalog');
                }}
              />
            </motion.div>
          )}

          {activeTab === 'stem-kit' && (
            <motion.div
              key="stem-kit"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <STEMKitView key={selectedProduct.id} product={selectedProduct} addToCart={addToCart} onProductClick={handleProductClick} />
            </motion.div>
          )}

          {activeTab === 'catalog' && (
            <motion.div
              key="catalog"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <CatalogView 
                addToCart={addToCart} 
                onProductClick={handleProductClick} 
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                preselectedCategory={preselectedCategory}
                setPreselectedCategory={setPreselectedCategory}
              />
            </motion.div>
          )}

          {activeTab === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <DashboardView orders={orders} setOrders={setOrders} />
            </motion.div>
          )}

          {activeTab === 'checkout' && (
            <motion.div
              key="checkout"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <CheckoutView 
                cart={cart} 
                cartSubtotal={cartSubtotal} 
                onBackToCart={() => {
                  setIsCartOpen(true);
                  setActiveTab('catalog');
                }} 
                onPlaceOrder={(newOrder) => {
                  setOrders(prev => [newOrder, ...prev]);
                }}
                onOrderSuccess={() => {
                  setCart([]);
                  setActiveTab('home');
                }} 
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* FOOTER AREA (Shared except when in focused dashboard mode for clean layouts) */}
      {activeTab !== 'dashboard' && (
        <footer className="w-full pt-20 pb-10 bg-slate-900/60 border-t border-slate-800" id="shared-footer">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 px-6 md:px-10 max-w-7xl mx-auto">
            
            <div className="col-span-12 lg:col-span-4 space-y-6">
              <div className="font-display text-2xl font-extrabold text-primary">EcoCycle</div>
              <p className="font-sans text-xs sm:text-sm text-brand-muted max-w-sm leading-relaxed">
                Engineering a sustainable future through modular design and recycled high-performance materials. Our systems set the gold standard for bio-metallurgical reclamation.
              </p>
              <div className="flex gap-4">
                <a href="#link" className="w-9 h-9 rounded-full border border-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all text-slate-400"><ExternalLink className="w-4 h-4" /></a>
                <a href="#link" className="w-9 h-9 rounded-full border border-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all text-slate-400"><Leaf className="w-4 h-4" /></a>
              </div>
            </div>

            <div className="col-span-6 md:col-span-4 lg:col-span-2 space-y-4">
              <h5 className="font-display text-xs font-bold text-primary uppercase tracking-wider">Resources</h5>
              <ul className="space-y-3 font-sans text-xs sm:text-sm text-brand-muted">
                <li><a className="hover:text-primary transition-colors" href="#privacy">Privacy Policy</a></li>
                <li><a className="hover:text-primary transition-colors" href="#terms">Terms of Service</a></li>
                <li><a className="hover:text-primary transition-colors" href="#cookies">Cookie Settings</a></li>
              </ul>
            </div>

            <div className="col-span-6 md:col-span-4 lg:col-span-2 space-y-4">
              <h5 className="font-display text-xs font-bold text-primary uppercase tracking-wider">Company</h5>
              <ul className="space-y-3 font-sans text-xs sm:text-sm text-brand-muted">
                <li><a className="hover:text-primary transition-colors" href="#sitemap">Global Sitemap</a></li>
                <li><a className="hover:text-primary transition-colors" href="#sales">Corporate Sales</a></li>
                <li><a className="hover:text-primary transition-colors" href="#impact">Environmental Impact</a></li>
              </ul>
            </div>

            <div className="col-span-12 md:col-span-4 lg:col-span-4 space-y-4">
              <h5 className="font-display text-xs font-bold text-primary uppercase tracking-wider">Newsletter</h5>
              <p className="font-sans text-xs sm:text-sm text-brand-muted leading-relaxed">
                Stay updated on our circular engineering breakthroughs and exclusive partner offers.
              </p>
              <div className="flex gap-2" id="footer-newsletter">
                <input 
                  type="email" 
                  placeholder="email@example.com" 
                  className="bg-slate-950 border border-slate-800 rounded-full px-4 py-2 flex-1 focus:ring-2 focus:ring-primary/20 text-xs text-slate-200 placeholder-slate-500 focus:outline-none" 
                />
                <button className="bg-primary text-white hover:bg-primary-dark px-5 py-2 rounded-full font-display text-xs font-bold transition-all cursor-pointer">
                  Join
                </button>
              </div>
            </div>

            <div className="col-span-12 pt-10 border-t border-slate-800/50 text-center text-brand-muted font-sans text-xs">
              <p>© {new Date().getFullYear()} EcoCycle Machines. Engineering a sustainable future.</p>
            </div>

          </div>
        </footer>
      )}

      {/* SLIDE-OVER SHOPPING CART DRAWER PANEL */}
      <AnimatePresence>
        {isCartOpen && (
          <div id="cart-drawer-overlay" className="fixed inset-0 z-100 flex justify-end bg-slate-950/60 backdrop-blur-xs">
            <motion.div 
              id="cart-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="bg-slate-900 w-full max-w-md h-full shadow-2xl flex flex-col justify-between border-l border-slate-800 relative text-slate-200"
            >
              
              {/* Drawer Header */}
              <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-950/50">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-primary" />
                  <h3 className="font-display text-base font-extrabold text-white">
                    Your Circular Cart ({cartCount})
                  </h3>
                </div>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="p-1.5 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer text-slate-400"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Items List Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4 no-scrollbar">
                {cart.length === 0 ? (
                  <div className="text-center py-24 space-y-3" id="cart-empty-state">
                    <ShoppingBag className="w-12 h-12 text-slate-700 mx-auto" />
                    <p className="font-sans text-sm text-brand-muted">Your shopping cart is currently empty.</p>
                    <button 
                      onClick={() => {
                        setIsCartOpen(false);
                        setActiveTab('stem-kit');
                      }}
                      className="text-primary hover:underline text-xs font-bold"
                    >
                      Browse STEM Robot Kit
                    </button>
                  </div>
                ) : (
                  cart.map((item, idx) => (
                    <div 
                      key={`${item.id}-${item.configuration}-${idx}`}
                      className="flex gap-4 p-3 rounded-xl border border-slate-800 bg-slate-950/40 hover:bg-slate-800/30 transition-all text-xs"
                      id={`cart-item-${item.id}`}
                    >
                      <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover bg-slate-950 border border-slate-800" />
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <h4 className="font-sans font-bold text-white line-clamp-1">{item.name}</h4>
                          <span className="text-[10px] text-primary font-semibold block mt-0.5">{item.configuration}</span>
                        </div>
                        
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center border border-slate-800 rounded-lg bg-slate-950 h-7 px-2">
                            <button 
                              onClick={() => updateCartQuantity(item.id, item.configuration, item.quantity - 1)}
                              className="p-1 text-slate-400 hover:text-primary"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-6 text-center font-bold text-xs text-white">{item.quantity}</span>
                            <button 
                              onClick={() => updateCartQuantity(item.id, item.configuration, item.quantity + 1)}
                              className="p-1 text-slate-400 hover:text-primary"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="font-bold text-primary">${(item.price * item.quantity).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                            <button 
                              onClick={() => removeCartItem(item.id, item.configuration)}
                              className="text-slate-500 hover:text-rose-400 p-1 rounded-lg"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Drawer Footer Checkout actions */}
              <div className="p-6 border-t border-slate-800 bg-slate-950/50 space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-sans text-brand-muted font-semibold">Subtotal</span>
                  <span className="font-display text-lg font-extrabold text-primary">
                    ${cartSubtotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
                
                <p className="text-[10px] text-brand-muted leading-normal font-sans">
                  Free shipping is applied globally. Payment is Cash on Delivery (COD) with the shipping company upon arrival.
                </p>

                <div className="space-y-2">
                  <button
                    disabled={cart.length === 0}
                    onClick={() => {
                      setIsCartOpen(false);
                      setActiveTab('checkout');
                    }}
                    className="w-full h-12 bg-primary text-white rounded-xl font-display text-xs font-bold hover:bg-primary-dark hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <CreditCard className="w-4 h-4" />
                    Proceed to Checkout
                  </button>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="w-full py-2.5 text-brand-muted hover:text-primary font-sans text-xs font-semibold text-center cursor-pointer"
                  >
                    Continue Browsing
                  </button>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
