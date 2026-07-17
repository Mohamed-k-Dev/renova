import { Search, ShoppingCart, User, Menu, X, Terminal, Sun, Moon } from 'lucide-react';
import { useState } from 'react';
import { ActiveTab } from '../types';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  cartCount: number;
  onCartClick: () => void;
  searchQuery?: string;
  setSearchQuery?: (query: string) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export default function Navbar({ 
  activeTab, 
  setActiveTab, 
  cartCount, 
  onCartClick, 
  searchQuery = '', 
  setSearchQuery,
  theme,
  onToggleTheme
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header id="app-header" className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800 shadow-xs transition-all duration-300">
      <nav id="app-nav" className="flex justify-between items-center h-20 px-6 md:px-10 max-w-7xl mx-auto">
        
        {/* Brand Logo */}
        <div 
          id="logo-container"
          onClick={() => {
            setActiveTab('home');
            setMobileMenuOpen(false);
          }}
          className="cursor-pointer flex items-center gap-2 group"
        >
          <span className="font-display text-2xl md:text-3xl font-extrabold text-primary tracking-tight transition-colors group-hover:text-white">
            EcoCycle
          </span>
        </div>

        {/* Navigation Links (Desktop) */}
        <div id="desktop-nav-links" className="hidden md:flex items-center gap-8">
          <button
            id="nav-home"
            onClick={() => setActiveTab('home')}
            className={`font-sans font-semibold text-xs uppercase tracking-wider transition-colors relative py-2 ${
              activeTab === 'home' 
                ? 'text-primary' 
                : 'text-slate-400 hover:text-white dark:hover:text-white'
            }`}
          >
            Home
            {activeTab === 'home' && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
            )}
          </button>

          <button
            id="nav-industrial"
            onClick={() => setActiveTab('catalog')}
            className={`font-sans font-semibold text-xs uppercase tracking-wider transition-colors relative py-2 ${
              activeTab === 'catalog' 
                ? 'text-primary' 
                : 'text-slate-400 hover:text-white dark:hover:text-white'
            }`}
          >
            Products Catalog
            {activeTab === 'catalog' && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
            )}
          </button>
        </div>

        {/* Actions / Buttons */}
        <div id="nav-actions" className="flex items-center gap-2 md:gap-4">
          <div className="relative hidden lg:block">
            <input
              id="global-search-input"
              type="text"
              placeholder="Search specifications..."
              value={searchQuery}
              onChange={(e) => setSearchQuery?.(e.target.value)}
              className="bg-slate-900 text-xs text-slate-200 rounded-full pl-4 pr-10 py-2 w-52 border border-slate-800 focus:outline-none focus:border-primary transition-all"
            />
            <Search className="w-4 h-4 absolute right-3.5 top-2.5 text-slate-500" />
          </div>

          <button
            id="search-mobile-btn"
            className="p-2 text-slate-400 hover:bg-slate-900 transition-all rounded-full lg:hidden"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Theme Toggle Button */}
          <button
            id="theme-toggle-btn"
            onClick={onToggleTheme}
            className="p-2 text-slate-400 hover:bg-slate-900 hover:text-primary transition-all rounded-full cursor-pointer"
            title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
          >
            {theme === 'light' ? (
              <Moon className="w-5 h-5 text-emerald-600" />
            ) : (
              <Sun className="w-5 h-5 text-amber-400" />
            )}
          </button>

          {/* Cart Toggle */}
          <button
            id="cart-toggle-btn"
            onClick={onCartClick}
            className="p-2 text-slate-400 hover:bg-slate-900 transition-all rounded-full relative"
          >
            <ShoppingCart className="w-5 h-5 text-slate-300" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-5 h-5 bg-primary text-[10px] text-white font-bold flex items-center justify-center rounded-full px-1.5 border border-slate-900 animate-bounce">
                {cartCount}
              </span>
            )}
          </button>

          {/* Admin Switch Quick Button */}
          <button
            id="admin-dashboard-btn"
            onClick={() => setActiveTab('dashboard')}
            className={`flex items-center gap-2 px-4 py-2 rounded-full font-sans text-xs font-bold transition-all shadow-xs cursor-pointer border ${
              activeTab === 'dashboard'
                ? 'bg-primary text-white border-primary hover:bg-primary-dark'
                : 'bg-slate-900 text-slate-200 border-slate-800 hover:bg-slate-800'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">
              {activeTab === 'dashboard' ? 'EcoAdmin Mode' : 'Admin Portal'}
            </span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            id="mobile-menu-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-400 hover:bg-slate-900 transition-all rounded-full md:hidden"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div id="mobile-drawer" className="md:hidden bg-slate-900 border-b border-slate-800 px-6 py-6 space-y-4 shadow-lg animate-fade-in">
          <div className="relative mb-4">
            <input
              id="mobile-search-input"
              type="text"
              placeholder="Search EcoCycle..."
              value={searchQuery}
              onChange={(e) => setSearchQuery?.(e.target.value)}
              className="bg-slate-950 text-slate-200 text-xs rounded-full pl-4 pr-10 py-2.5 w-full border border-slate-800"
            />
            <Search className="w-4 h-4 absolute right-3.5 top-3.5 text-slate-500" />
          </div>
          <div className="flex flex-col gap-3">
            <button
              id="mobile-nav-home"
              onClick={() => {
                setActiveTab('home');
                setMobileMenuOpen(false);
              }}
              className={`text-left px-4 py-2 rounded-lg font-sans font-semibold text-xs uppercase tracking-wider transition-all ${
                activeTab === 'home' ? 'bg-primary/10 text-primary' : 'text-slate-400'
              }`}
            >
              Home
            </button>
            <button
              id="mobile-nav-industrial"
              onClick={() => {
                setActiveTab('catalog');
                setMobileMenuOpen(false);
              }}
              className={`text-left px-4 py-2 rounded-lg font-sans font-semibold text-xs uppercase tracking-wider transition-all ${
                activeTab === 'catalog' ? 'bg-primary/10 text-primary' : 'text-slate-400'
              }`}
            >
              Products Catalog
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
