import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  SlidersHorizontal, Star, ShoppingCart, ArrowRight, Check, 
  ChevronLeft, ChevronRight, FileSpreadsheet, ShieldAlert, BadgeInfo 
} from 'lucide-react';
import { Product } from '../types';
import { products } from '../products';

interface CatalogViewProps {
  addToCart: (product: Product, quantity: number, configuration: string) => void;
  onProductClick?: (product: Product) => void;
  searchQuery?: string;
  setSearchQuery?: (query: string) => void;
  preselectedCategory?: string;
  setPreselectedCategory?: (category: string) => void;
}

export default function CatalogView({ 
  addToCart, 
  onProductClick,
  searchQuery = '',
  setSearchQuery,
  preselectedCategory = '',
  setPreselectedCategory
}: CatalogViewProps) {
  // Filters State
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(45000);
  const [selectedMaterial, setSelectedMaterial] = useState<string>('');
  const [readyToShipOnly, setReadyToShipOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<string>('Premium First');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [reportModalOpen, setReportModalOpen] = useState<boolean>(false);

  // Synchronize category selection clicked from the Home page
  useEffect(() => {
    if (preselectedCategory) {
      setSelectedCategories([preselectedCategory]);
      // clear in parent to allow subsequent custom selections
      setPreselectedCategory?.('');
    }
  }, [preselectedCategory, setPreselectedCategory]);

  // Core database of products from products.ts
  const initialProducts: Product[] = products;

  // Handler for category selection checkboxes
  const handleCategoryChange = (categoryName: string) => {
    setSelectedCategories(prev => {
      if (prev.includes(categoryName)) {
        return prev.filter(c => c !== categoryName);
      } else {
        return [...prev, categoryName];
      }
    });
  };

  // Perform filtering using useMemo
  const filteredProducts = useMemo(() => {
    let result = [...initialProducts];

    // Search Query Filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.materials?.some(m => m.toLowerCase().includes(q)) ||
        Object.entries(p.specs || {}).some(([key, val]) => 
          key.toLowerCase().includes(q) || val.toLowerCase().includes(q)
        )
      );
    }

    // Category Filter
    if (selectedCategories.length > 0) {
      result = result.filter(p => selectedCategories.includes(p.category));
    }

    // Material Filter
    if (selectedMaterial) {
      result = result.filter(p => p.materials?.includes(selectedMaterial));
    }

    // Price Filter
    result = result.filter(p => p.price <= maxPrice);

    // Status Filter (Ready to ship)
    if (readyToShipOnly) {
      result = result.filter(p => p.status === 'Ready to Ship');
    }

    // Sort operations
    if (sortBy === 'Premium First') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'Price: Low to High') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'Top Rated') {
      result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }

    return result;
  }, [selectedCategories, selectedMaterial, maxPrice, readyToShipOnly, sortBy, searchQuery]);

  const handleAddToCart = (product: Product) => {
    addToCart(product, 1, 'Default Industrial Pack');
    alert(`Success: ${product.name} added to cart!`);
  };

  return (
    <div id="catalog-view" className="bg-brand-bg text-brand-dark min-h-screen pt-20 flex flex-col md:flex-row relative">
      
      {/* SIDEBAR: Persistent Filter Drawer */}
      <aside id="catalog-sidebar" className="w-full md:w-72 bg-brand-card border-r border-brand-border p-6 space-y-8 shrink-0 md:sticky md:top-20 h-auto md:h-[calc(100vh-80px)] overflow-y-auto">
        <div id="sidebar-header" className="mb-4">
          <h2 className="font-display text-xl font-extrabold text-primary flex items-center gap-2">
            <SlidersHorizontal className="w-5 h-5 text-primary animate-pulse" />
            Filters
          </h2>
          <p className="text-brand-muted font-sans text-xs mt-1 leading-relaxed">
            Precision search for technical eco-machinery.
          </p>
        </div>

        {/* Filter Block: Categories */}
        <div id="filter-block-category" className="space-y-3">
          <h3 className="font-display text-xs font-bold uppercase tracking-wider text-brand-dark mb-2">
            Category
          </h3>
          <div className="space-y-2">
            {[
              'Industrial Series',
              'Educational Unit',
              'Precision'
            ].map(cat => (
              <label key={cat} className="flex items-center gap-3 cursor-pointer group text-xs sm:text-sm font-sans">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(cat)}
                  onChange={() => handleCategoryChange(cat)}
                  className="w-4 h-4 rounded border-brand-border bg-brand-bg text-primary focus:ring-primary focus:ring-offset-0"
                />
                <span className={`transition-colors font-medium ${selectedCategories.includes(cat) ? 'text-primary font-bold' : 'text-brand-muted group-hover:text-primary'}`}>
                  {cat}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Filter Block: Price Range */}
        <div id="filter-block-price" className="space-y-3">
          <h3 className="font-display text-xs font-bold uppercase tracking-wider text-brand-dark mb-2">
            Max Investment
          </h3>
          <input
            type="range"
            min="1000"
            max="40000"
            step="1000"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full h-1.5 bg-brand-border rounded-lg appearance-none cursor-pointer accent-primary"
          />
          <div className="flex justify-between font-sans text-xs text-brand-muted">
            <span>$1,000</span>
            <span className="text-primary font-bold">${maxPrice.toLocaleString()}</span>
            <span>$40,000+</span>
          </div>
        </div>

        {/* Filter Block: Core Materials */}
        <div id="filter-block-materials" className="space-y-3">
          <h3 className="font-display text-xs font-bold uppercase tracking-wider text-brand-dark mb-2">
            Core Materials
          </h3>
          <div className="flex flex-wrap gap-2">
            {['Gold', 'Copper', 'Silicon', 'Cobalt'].map(mat => (
              <button
                key={mat}
                id={`mat-btn-${mat}`}
                onClick={() => setSelectedMaterial(selectedMaterial === mat ? '' : mat)}
                className={`px-3 py-1.5 rounded-full font-sans text-xs font-semibold border transition-all cursor-pointer ${
                  selectedMaterial === mat
                    ? 'bg-emerald-950/60 text-emerald-400 border-primary shadow-xs'
                    : 'bg-brand-bg text-brand-muted border-brand-border hover:border-primary/40'
                }`}
              >
                {mat}
              </button>
            ))}
          </div>
        </div>

        {/* Filter Block: Shipping Status */}
        <div id="filter-block-status" className="space-y-3 pt-4 border-t border-brand-border">
          <button
            id="status-ship-trigger"
            onClick={() => setReadyToShipOnly(!readyToShipOnly)}
            className={`flex items-center justify-between w-full p-3 rounded-xl border transition-all cursor-pointer ${
              readyToShipOnly 
                ? 'bg-primary/10 border-primary text-primary' 
                : 'bg-brand-bg border-brand-border text-brand-muted hover:border-primary/40'
            }`}
          >
            <div className="flex items-center gap-2">
              <span className={`w-2.5 h-2.5 rounded-full ${readyToShipOnly ? 'bg-primary animate-pulse' : 'bg-brand-border'}`} />
              <span className="font-display text-xs font-bold">Ready to Ship</span>
            </div>
            {readyToShipOnly && <Check className="w-4 h-4 text-primary" />}
          </button>
        </div>

        {/* Report Trigger Button */}
        <button
          id="generate-audit-report-btn"
          onClick={() => setReportModalOpen(true)}
          className="w-full mt-6 bg-primary text-white font-display text-xs font-bold py-3.5 rounded-xl hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/10 transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <FileSpreadsheet className="w-4 h-4 animate-bounce" />
          Generate Report
        </button>
      </aside>

      {/* MAIN LAYOUT: Catalog Grid Panel */}
      <main className="flex-1 p-6 md:p-10 space-y-8" id="catalog-main">
        
        {/* Breadcrumbs & Header Section */}
        <header id="catalog-header" className="space-y-4">
          <nav className="flex items-center gap-2 text-brand-muted font-sans text-xs">
            <a href="#" className="hover:text-primary">EcoCycle</a>
            <ChevronRight className="w-3.5 h-3.5 text-brand-muted" />
            <a href="#" className="hover:text-primary">Industrial Machinery</a>
            <ChevronRight className="w-3.5 h-3.5 text-brand-muted" />
            <span className="text-primary font-bold">Browsing</span>
          </nav>

          <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6">
            <div>
              <h1 className="font-display text-3xl md:text-4xl font-extrabold text-brand-dark tracking-tight">
                Industrial Catalog
              </h1>
              <p className="font-sans text-brand-muted text-sm md:text-base max-w-xl mt-1.5 leading-relaxed">
                Deploy state-of-the-art e-waste processing technology designed for maximum material recovery and zero-carbon footprint.
              </p>
            </div>

            {/* Sorting Dropdown */}
            <div className="flex items-center gap-2.5 self-start xl:self-auto" id="sorting-section">
              <span className="font-sans text-xs font-bold uppercase text-brand-muted whitespace-nowrap">
                Sort by:
              </span>
              <select
                id="catalog-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-brand-bg border border-brand-border rounded-lg px-3.5 py-1.5 font-sans text-xs font-semibold text-brand-dark focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              >
                <option>Premium First</option>
                <option>Price: Low to High</option>
                <option>Top Rated</option>
              </select>
            </div>
          </div>
        </header>

        {/* Filter Feedback Tags */}
        <div className="flex flex-wrap items-center gap-2" id="filter-feedback-row">
          <span className="font-sans text-xs text-brand-muted font-semibold">Active Criteria:</span>
          {selectedCategories.map(cat => (
            <span key={cat} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/20 text-[11px] font-bold text-[#059669] border border-brand-border">
              {cat}
            </span>
          ))}
          {selectedMaterial && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-950/20 text-[11px] font-bold text-blue-500 border border-brand-border">
              Material: {selectedMaterial}
            </span>
          )}
          {readyToShipOnly && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-950/20 text-[11px] font-bold text-indigo-500 border border-brand-border">
              Ready to Ship
            </span>
          )}
          {searchQuery && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-950/20 text-[11px] font-bold text-amber-500 border border-brand-border">
              Search: "{searchQuery}"
              <button onClick={() => setSearchQuery?.('')} className="hover:text-rose-500 font-sans ml-1 text-sm font-black cursor-pointer">×</button>
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-card text-[11px] font-bold text-brand-dark border border-brand-border">
            Max Price: ${maxPrice.toLocaleString()}
          </span>
        </div>

        {/* Grid of Products */}
        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center space-y-3" id="no-products-alert">
            <ShieldAlert className="w-12 h-12 text-rose-500 mx-auto" />
            <h3 className="font-display text-lg font-bold text-brand-dark">No Products Match Filters</h3>
            <p className="font-sans text-sm text-brand-muted max-w-sm mx-auto">
              Try adjusting your price range, core materials selection, search criteria, or category filters to discover systems.
            </p>
            <button
              onClick={() => {
                setSelectedCategories([]);
                setSelectedMaterial('');
                setMaxPrice(45000);
                setReadyToShipOnly(false);
                setSearchQuery?.('');
              }}
              className="mt-4 px-6 py-2 bg-primary text-white font-sans text-xs font-semibold rounded-lg hover:bg-primary-dark transition-all cursor-pointer"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6" id="catalog-products-grid">
            <AnimatePresence>
              {filteredProducts.map((p) => (
                <motion.div
                  key={p.id}
                  id={`product-card-${p.id}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  onClick={() => onProductClick?.(p)}
                  className="bg-brand-card rounded-2xl border border-brand-border shadow-2xs overflow-hidden hover:border-primary/40 group transition-all flex flex-col justify-between cursor-pointer"
                >
                  <div className="relative h-56 bg-brand-bg overflow-hidden shrink-0 border-b border-brand-border">
                    <img 
                      src={p.image} 
                      alt={p.name} 
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500 animate-fade-in"
                    />
                    {p.tag && (
                      <span className="absolute top-4 left-4 inline-flex px-3 py-1 bg-[#059669]/10 text-[#059669] text-[10px] font-bold rounded-full uppercase tracking-wider border border-[#059669]/30 shadow-xs">
                        {p.tag}
                      </span>
                    )}
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-sans text-[10px] font-bold text-primary uppercase tracking-wider">
                          {p.category}
                        </span>
                        <div className="flex items-center text-amber-500 text-xs font-bold gap-1">
                          <Star className="w-3.5 h-3.5 fill-amber-500" />
                          <span>{p.rating}</span>
                        </div>
                      </div>

                      <h3 className="font-display text-base font-bold text-brand-dark mb-1 group-hover:text-primary transition-colors">
                        {p.name}
                      </h3>
                      <p className="font-sans text-xs text-brand-muted line-clamp-2 leading-relaxed mb-6">
                        {p.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-brand-border">
                      <div className="flex flex-col">
                        <span className="text-[9px] text-brand-muted uppercase font-bold tracking-wider">
                          Estimated Cost
                        </span>
                        <span className="font-display text-lg font-extrabold text-primary">
                          ${p.price.toLocaleString()}
                        </span>
                      </div>
                      <button
                        id={`add-to-cart-btn-${p.id}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAddToCart(p);
                        }}
                        className="bg-primary text-white hover:bg-secondary-dark p-2.5 rounded-xl transition-all shadow-xs flex items-center justify-center cursor-pointer hover:scale-102 z-10"
                      >
                        <ShoppingCart className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Pagination Controls */}
        <div className="pt-12 flex justify-center" id="catalog-pagination">
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="w-10 h-10 flex items-center justify-center rounded-lg border border-brand-border bg-brand-card text-brand-muted hover:bg-primary/10 hover:text-primary transition-all disabled:opacity-50 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary text-white font-bold text-sm shadow-md">
              1
            </button>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-brand-border bg-brand-card text-brand-muted hover:bg-primary/10 hover:text-primary transition-all font-semibold text-sm cursor-pointer">
              2
            </button>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-brand-border bg-brand-card text-brand-muted hover:bg-primary/10 hover:text-primary transition-all font-semibold text-sm cursor-pointer">
              3
            </button>
            <span className="px-1 text-brand-muted font-sans text-sm">...</span>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-brand-border bg-brand-card text-brand-muted hover:bg-primary/10 hover:text-primary transition-all font-semibold text-sm cursor-pointer">
              12
            </button>
            <button
              onClick={() => setCurrentPage(prev => prev + 1)}
              className="w-10 h-10 flex items-center justify-center rounded-lg border border-brand-border bg-brand-card text-brand-muted hover:bg-primary/10 hover:text-primary transition-all cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

      </main>

      {/* AUDIT REPORT MODAL DIALOG */}
      {reportModalOpen && (
        <div id="report-modal" className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-black/60 dark:bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="bg-brand-card rounded-3xl max-w-lg w-full p-6 border border-brand-border shadow-2xl text-brand-dark">
            <div className="flex items-center gap-2 text-primary font-display text-lg font-bold mb-3">
              <FileSpreadsheet className="w-5 h-5" />
              <h3>Circular Economy Technical Audit</h3>
            </div>
            <p className="font-sans text-xs text-brand-muted mb-6 leading-relaxed">
              This system report aggregates estimated yield statistics for e-waste processors in the selected categories.
            </p>

            <div className="space-y-3 mb-6 bg-brand-bg p-4 rounded-xl border border-brand-border text-xs font-sans">
              <div className="flex justify-between text-brand-muted">
                <span>Filter Group</span>
                <span className="font-bold text-brand-dark">Precious Metals / Silicon</span>
              </div>
              <div className="flex justify-between text-brand-muted">
                <span>Identified Systems</span>
                <span className="font-bold text-brand-dark">{filteredProducts.length} Machines</span>
              </div>
              <div className="flex justify-between text-brand-muted">
                <span>Estimated Gold Purity</span>
                <span className="font-bold text-[#059669]">99.98% bio-extraction</span>
              </div>
              <div className="flex justify-between text-brand-muted">
                <span>Projected Daily Revenue</span>
                <span className="font-bold text-primary">$18,450.00 / system avg</span>
              </div>
              <div className="flex justify-between text-brand-muted">
                <span>Discharge Standard</span>
                <span className="font-bold text-[#059669]">ISO 14001 Compliant</span>
              </div>
            </div>

            <div className="flex items-start gap-2.5 bg-blue-950/10 dark:bg-blue-950/30 border border-blue-500/20 p-3 rounded-xl mb-6 text-[11px] text-blue-600 dark:text-blue-300 leading-normal">
              <BadgeInfo className="w-4.5 h-4.5 shrink-0 mt-0.5 text-blue-500" />
              <span>Yield ratings are estimated based on 22 hours daily high-throughput operation cycles. Actual performance may vary.</span>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setReportModalOpen(false)}
                className="flex-1 py-3 bg-brand-bg text-brand-muted hover:text-brand-dark font-sans text-xs font-semibold rounded-xl border border-brand-border hover:bg-brand-card transition-colors cursor-pointer"
              >
                Close Report
              </button>
              <button
                onClick={() => {
                  alert('Excel spreadsheet audit report has been compiled and saved to local system storage.');
                  setReportModalOpen(false);
                }}
                className="flex-1 py-3 bg-primary text-white font-sans text-xs font-semibold rounded-xl hover:bg-primary-dark transition-colors cursor-pointer"
              >
                Download Excel Sheet
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
