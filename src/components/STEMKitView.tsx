import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Star, StarHalf, Truck, ShieldCheck, RefreshCw, ZoomIn, 
  Plus, Minus, ShoppingBag, Leaf, Droplets, Check, ChevronRight, ShoppingCart 
} from 'lucide-react';
import { Product } from '../types';
import { products } from '../products';

interface STEMKitViewProps {
  key?: string;
  product?: Product;
  addToCart: (product: Product, quantity: number, configuration: string) => void;
  onProductClick?: (product: Product) => void;
}

export default function STEMKitView({ product: propProduct, addToCart, onProductClick }: STEMKitViewProps) {
  // Fall back to first product (Eco-Sentinel) if none is selected
  const product = propProduct || products[0];

  const [selectedImage, setSelectedImage] = useState(0);
  const [configuration, setConfiguration] = useState<'standard' | 'advanced'>('standard');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'specs' | 'curriculum' | 'reviews' | 'shipping'>('specs');
  const [zoomOpen, setZoomOpen] = useState(false);
  const [checkoutSimulated, setCheckoutSimulated] = useState(false);

  // Reset local state when product changes
  useEffect(() => {
    setSelectedImage(0);
    setQuantity(1);
    setConfiguration('standard');
  }, [product.id]);

  // Gallery images with dynamic fallback to product primary image
  const images = product.gallery && product.gallery.length > 0 
    ? product.gallery 
    : [product.image];

  // Dynamic pricing calculations based on upgraded config
  const configMultiplier = configuration === 'standard' ? 1.0 : 1.25;
  const currentPrice = product.price * configMultiplier;
  const originalPrice = (product.originalPrice || (product.price * 1.2)) * configMultiplier;
  const savingsPercent = Math.round(((originalPrice - currentPrice) / originalPrice) * 100) || 20;

  const handleQuantityChange = (type: 'inc' | 'dec') => {
    if (type === 'inc') {
      setQuantity(prev => prev + 1);
    } else if (quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };

  const handleAddToCart = () => {
    const configLabel = configuration === 'standard' 
      ? (product.category === 'Educational Unit' ? 'Standard Core' : 'Standard License')
      : (product.category === 'Educational Unit' ? 'Advanced AI' : 'Enterprise Expansion');
    
    addToCart(product, quantity, configLabel);
    alert(`Success: Added ${quantity} x ${product.name} (${configLabel}) to your cart!`);
  };

  // Generate dynamic specifications
  const specs = product.specs || {
    'Category': product.category,
    'Material Origin': product.materials?.join(', ') || 'Recycled Materials',
    'Pricing Standard': 'Professional grade tier',
    'Rating': `${product.rating || 5.0} Stars`,
    'Status': product.status || 'Ready to Ship'
  };

  // Dynamic products list from the same category or overall catalog
  const relatedProducts = products
    .filter(p => p.id !== product.id)
    .sort((a, b) => (a.category === product.category ? -1 : 1))
    .slice(0, 4);

  return (
    <div id="stem-kit-view" className="bg-brand-bg text-brand-dark min-h-screen pt-20 pb-24">
      
      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 pt-10">
        
        {/* Breadcrumbs */}
        <nav className="mb-8 flex items-center gap-2 text-brand-muted font-sans text-xs md:text-sm">
          <a href="#" className="hover:text-primary transition-colors">Products</a>
          <ChevronRight className="w-4 h-4 text-slate-700" />
          <span className="text-slate-400">{product.category}</span>
          <ChevronRight className="w-4 h-4 text-slate-700" />
          <span className="text-primary font-bold">{product.name}</span>
        </nav>

        {/* Product Details Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* LEFT: Photo Gallery Column */}
          <div className="lg:col-span-7 grid grid-cols-12 gap-4 lg:sticky lg:top-28">
            
            {/* Gallery Thumbnails List */}
            <div className="col-span-2 flex flex-col gap-3">
              {images.map((imgSrc, index) => (
                <button
                  key={index}
                  id={`thumb-btn-${index}`}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square rounded-xl overflow-hidden bg-slate-900 border-2 transition-all cursor-pointer ${
                    selectedImage === index 
                      ? 'border-primary shadow-xs scale-102' 
                      : 'border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <img src={imgSrc} alt={`View ${index + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Main Stage Image */}
            <div className="col-span-10 relative group">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 shadow-xs relative">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={selectedImage}
                    src={images[selectedImage]}
                    alt={product.name}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
                
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 bg-slate-900/90 backdrop-blur-md rounded-full shadow-xs text-[10px] font-bold text-primary uppercase tracking-wider border border-slate-800">
                  <Leaf className="w-3.5 h-3.5 text-primary" />
                  100% Recycled
                </span>
              </div>
              <button
                id="gallery-zoom-trigger"
                onClick={() => setZoomOpen(true)}
                className="absolute bottom-4 right-4 bg-slate-900/90 backdrop-blur-md p-3 rounded-full shadow-md hover:bg-slate-800 transition-all cursor-pointer border border-slate-800"
              >
                <ZoomIn className="w-5 h-5 text-primary" />
              </button>
            </div>
          </div>

          {/* RIGHT: Product Info Controls */}
          <div className="lg:col-span-5 flex flex-col gap-6" id="product-actions-column">
            
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="bg-emerald-950/60 text-emerald-400 border border-emerald-800/50 px-3 py-1 rounded-full font-sans text-[10px] font-bold uppercase tracking-wider">
                  {product.tag || 'Eco-Certified'}
                </span>
                <span className="text-primary font-display text-xs font-semibold flex items-center gap-1">
                  {product.category}
                </span>
              </div>

              <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-extrabold text-white leading-tight">
                {product.name}
              </h1>

              {/* Rating Section */}
              <div className="flex items-center gap-3">
                <div className="flex text-amber-500">
                  <Star className="w-4 h-4 fill-amber-500" />
                  <Star className="w-4 h-4 fill-amber-500" />
                  <Star className="w-4 h-4 fill-amber-500" />
                  <Star className="w-4 h-4 fill-amber-500" />
                  {product.rating && product.rating % 1 !== 0 ? (
                    <StarHalf className="w-4 h-4 fill-amber-500" />
                  ) : (
                    <Star className="w-4 h-4 fill-amber-500" />
                  )}
                </div>
                <span className="text-brand-muted font-sans text-xs md:text-sm font-medium">
                  {product.rating || '4.8'} ({product.reviewsCount || '45'} reviews)
                </span>
              </div>
            </div>

            {/* Price Box */}
            <div className="flex items-end gap-3 py-1 border-b border-slate-800">
              <span className="font-display text-3xl font-extrabold text-primary">
                ${currentPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
              <span className="font-sans text-base text-brand-muted line-through mb-1">
                ${originalPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
              <span className="text-emerald-400 bg-emerald-950/60 border border-emerald-800/50 px-2 py-0.5 rounded-lg text-xs font-bold mb-1">
                Save {savingsPercent}%
              </span>
            </div>

            <p className="font-sans text-sm md:text-base text-brand-muted leading-relaxed">
              {product.description}
            </p>

            {/* Configuration Selectors */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <span className="font-sans text-xs font-bold uppercase tracking-wider text-white">
                  Select Configuration Upgrade
                </span>
                <button className="text-primary hover:underline text-xs font-semibold">
                  Compare Specs
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  id="config-standard"
                  onClick={() => setConfiguration('standard')}
                  className={`p-4 rounded-xl text-left border-2 transition-all cursor-pointer flex flex-col justify-between ${
                    configuration === 'standard'
                      ? 'border-primary bg-primary/10 shadow-xs'
                      : 'border-slate-800 bg-slate-900/40 hover:border-slate-700'
                  }`}
                >
                  <div>
                    <span className={`font-sans text-xs font-bold block ${configuration === 'standard' ? 'text-primary' : 'text-white'}`}>
                      {product.category === 'Educational Unit' ? 'Standard Core' : 'Standard License'}
                    </span>
                    <span className="text-[11px] text-brand-muted block mt-1 leading-normal">
                      {product.category === 'Educational Unit' ? 'Arduino Uno Compatible' : 'Single User Deployment'}
                    </span>
                  </div>
                  {configuration === 'standard' && <span className="text-[10px] text-primary font-bold mt-2 animate-pulse">Included</span>}
                </button>

                <button
                  id="config-advanced"
                  onClick={() => setConfiguration('advanced')}
                  className={`p-4 rounded-xl text-left border-2 transition-all cursor-pointer flex flex-col justify-between ${
                    configuration === 'advanced'
                      ? 'border-primary bg-primary/10 shadow-xs'
                      : 'border-slate-800 bg-slate-900/40 hover:border-slate-700'
                  }`}
                >
                  <div>
                    <span className={`font-sans text-xs font-bold block ${configuration === 'advanced' ? 'text-primary' : 'text-white'}`}>
                      {product.category === 'Educational Unit' ? 'Advanced AI Core' : 'Enterprise Scale'}
                    </span>
                    <span className="text-[11px] text-brand-muted block mt-1 leading-normal">
                      {product.category === 'Educational Unit' ? 'NVIDIA Jetson Nano Ready' : 'Multi-Node Synchronization'}
                    </span>
                  </div>
                  <span className="text-[10px] text-secondary font-bold mt-2">
                    +${(product.price * 0.25).toLocaleString(undefined, { maximumFractionDigits: 0 })} Upgrade
                  </span>
                </button>
              </div>
            </div>

            {/* Quantity Selector + Add to Cart Button */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <div className="flex items-center justify-between border border-slate-800 rounded-full h-14 px-4 bg-slate-900/60 sm:w-36">
                <button 
                  onClick={() => handleQuantityChange('dec')}
                  className="p-1 text-slate-400 hover:text-primary transition-colors cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center font-display font-extrabold text-white">
                  {quantity}
                </span>
                <button 
                  onClick={() => handleQuantityChange('inc')}
                  className="p-1 text-slate-400 hover:text-primary transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                id="add-to-cart-btn-main"
                onClick={handleAddToCart}
                className="flex-1 bg-gradient-to-r from-primary to-secondary text-white rounded-full h-14 font-display text-sm font-bold shadow-lg shadow-primary/2 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer animate-pulse-glow"
              >
                <ShoppingBag className="w-4.5 h-4.5" />
                Add to Cart
              </button>
            </div>

            {/* Cash on Delivery Notice */}
            <div className="w-full bg-emerald-50 border border-emerald-200/60 rounded-2xl p-4 flex gap-3 text-left">
              <Truck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div className="text-xs">
                <p className="font-bold text-slate-900">Payment After Delivery</p>
                <p className="text-slate-600 mt-1 leading-relaxed">
                  No advance payment or credit card is required. You will pay the shipping company agent in cash after delivery.
                </p>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-2 pt-6 border-t border-slate-800">
              <div className="text-center space-y-1 p-2">
                <Truck className="w-7 h-7 text-primary mx-auto animate-bounce" />
                <div className="font-display text-[10px] font-bold text-white uppercase tracking-wider">
                  Free Shipping
                </div>
              </div>
              <div className="text-center space-y-1 p-2">
                <ShieldCheck className="w-7 h-7 text-primary mx-auto" />
                <div className="font-display text-[10px] font-bold text-white uppercase tracking-wider">
                  2-Year Warranty
                </div>
              </div>
              <div className="text-center space-y-1 p-2">
                <RefreshCw className="w-7 h-7 text-primary mx-auto animate-spin-slow" />
                <div className="font-display text-[10px] font-bold text-white uppercase tracking-wider">
                  Circular Design
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* DETAILS TABS / ENVIRONMENTAL IMPACT SECTION */}
        <section className="mt-20 border-t border-slate-800 pt-12">
          {/* Tabs bar */}
          <div className="flex gap-8 border-b border-slate-800 mb-8 overflow-x-auto no-scrollbar pb-1">
            {[
              { id: 'specs', label: 'Technical Specifications' },
              { id: 'curriculum', label: product.category === 'Educational Unit' ? 'Educational Curriculum' : 'Performance Metrics' },
              { id: 'reviews', label: `Reviews (${product.reviewsCount || '45'})` },
              { id: 'shipping', label: 'Shipping & Returns' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`pb-4 font-display text-sm font-bold border-b-2 transition-all whitespace-nowrap cursor-pointer ${
                  activeTab === tab.id
                    ? 'border-primary text-primary'
                    : 'border-transparent text-brand-muted hover:text-primary'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            
            {/* Left: Tab Dynamic Content */}
            <div className="min-h-[300px]">
              {activeTab === 'specs' && (
                <div className="animate-fade-in" id="specs-tab">
                  <h3 className="font-display text-lg font-bold text-white mb-6">
                    Technical Specifications
                  </h3>
                  <dl className="space-y-4">
                    {Object.entries(specs).map(([key, value]) => (
                      <div key={key} className="flex justify-between py-3 border-b border-slate-800">
                        <dt className="text-brand-muted text-sm font-medium">{key}</dt>
                        <dd className="font-sans text-sm text-white font-semibold text-right">
                          {value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {activeTab === 'curriculum' && product.category === 'Educational Unit' && (
                <div className="animate-fade-in space-y-4" id="curriculum-tab">
                  <h3 className="font-display text-lg font-bold text-white mb-4">
                    Comprehensive STEM Learning Modules
                  </h3>
                  <p className="font-sans text-sm text-brand-muted leading-relaxed">
                    Our workbook is structured into 5 cohesive chapters to facilitate progressive learning. Complete teacher answer sheets and guide sheets are included.
                  </p>
                  <ul className="space-y-3 pt-2">
                    <li className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-primary/20 text-primary font-bold flex items-center justify-center text-xs mt-0.5">1</span>
                      <div>
                        <h4 className="font-display text-sm font-bold text-white">Module 1: Principles of Sustainable Robotics</h4>
                        <p className="font-sans text-xs text-brand-muted mt-1">Understanding ecological lifecycles, material origins, and circular design mechanics.</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-primary/20 text-primary font-bold flex items-center justify-center text-xs mt-0.5">2</span>
                      <div>
                        <h4 className="font-display text-sm font-bold text-white">Module 2: Circuitry and Board Design</h4>
                        <p className="font-sans text-xs text-brand-muted mt-1">Solderless layout and signal routing using our custom EcoCore boards.</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-primary/20 text-primary font-bold flex items-center justify-center text-xs mt-0.5">3</span>
                      <div>
                        <h4 className="font-display text-sm font-bold text-white">Module 3: Python Programming Foundations</h4>
                        <p className="font-sans text-xs text-brand-muted mt-1">Coding loop controls, path tracing, and environmental sensing tasks.</p>
                      </div>
                    </li>
                  </ul>
                </div>
              )}

              {activeTab === 'curriculum' && product.category !== 'Educational Unit' && (
                <div className="animate-fade-in space-y-4" id="performance-tab">
                  <h3 className="font-display text-lg font-bold text-white mb-4">
                    Performance Metrics & Quality Certifications
                  </h3>
                  <p className="font-sans text-sm text-brand-muted leading-relaxed">
                    This professional system is certified for continuous industrial workloads. All components are stress-tested and eco-audited prior to shipment.
                  </p>
                  <ul className="space-y-3 pt-2">
                    <li className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-primary/20 text-primary font-bold flex items-center justify-center text-xs mt-0.5">1</span>
                      <div>
                        <h4 className="font-display text-sm font-bold text-white">99.8% Material Purity</h4>
                        <p className="font-sans text-xs text-brand-muted mt-1">Guaranteed purity levels for extracted silicon, copper, and precious metals.</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-primary/20 text-primary font-bold flex items-center justify-center text-xs mt-0.5">2</span>
                      <div>
                        <h4 className="font-display text-sm font-bold text-white">Continuous Duty Ready</h4>
                        <p className="font-sans text-xs text-brand-muted mt-1">Rated for 24/7/365 continuous operation with automated thermal shut-off protection.</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-primary/20 text-primary font-bold flex items-center justify-center text-xs mt-0.5">3</span>
                      <div>
                        <h4 className="font-display text-sm font-bold text-white">Zero Toxic Off-Gassing</h4>
                        <p className="font-sans text-xs text-brand-muted mt-1">Integrated multi-stage submicron filtration exceeds all OSHA and EU industrial environmental standards.</p>
                      </div>
                    </li>
                  </ul>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="animate-fade-in space-y-4" id="reviews-tab">
                  <h3 className="font-display text-lg font-bold text-white mb-4">
                    Customer Experience Reviews
                  </h3>
                  <div className="space-y-4">
                    <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/40">
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-display text-xs font-bold text-white">Dr. Sarah Thompson (STEM Director)</span>
                        <div className="flex text-amber-500"><Star className="w-3.5 h-3.5 fill-amber-500" /><Star className="w-3.5 h-3.5 fill-amber-500" /><Star className="w-3.5 h-3.5 fill-amber-500" /><Star className="w-3.5 h-3.5 fill-amber-500" /><Star className="w-3.5 h-3.5 fill-amber-500" /></div>
                      </div>
                      <p className="font-sans text-xs text-brand-muted leading-relaxed">
                        "The sustainable theme is extremely timely. Students love that the robot was assembled from discarded high-grade tech components. It opens up double educational avenues!"
                      </p>
                    </div>
                    <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/40">
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-display text-xs font-bold text-white">Mark Reynolds (High School Teacher)</span>
                        <div className="flex text-amber-500"><Star className="w-3.5 h-3.5 fill-amber-500" /><Star className="w-3.5 h-3.5 fill-amber-500" /><Star className="w-3.5 h-3.5 fill-amber-500" /><Star className="w-3.5 h-3.5 fill-amber-500" /><Star className="w-3.5 h-3.5 fill-amber-500" /></div>
                      </div>
                      <p className="font-sans text-xs text-brand-muted leading-relaxed">
                        "Excellent C++ documentation. Python block builders are perfect for our intermediate students. Very sturdy build quality!"
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'shipping' && (
                <div className="animate-fade-in space-y-3" id="shipping-tab">
                  <h3 className="font-display text-lg font-bold text-white mb-4">
                    Shipping & Returns Policies
                  </h3>
                  <p className="font-sans text-sm text-brand-muted leading-relaxed">
                    We process and package orders within 24 business hours using 100% recyclable paper wraps and bio-degradable starch pillows.
                  </p>
                  <ul className="list-disc list-inside font-sans text-xs text-brand-muted space-y-1 leading-normal pt-2">
                    <li>Standard Free Shipping: Arrives in 3-5 business days.</li>
                    <li>Express Carbon-Offset Shipping: Arrives in 1-2 business days.</li>
                    <li>Easy Returns: 30-day money-back guarantee, zero packaging restocking fees.</li>
                  </ul>
                </div>
              )}
            </div>

            {/* Right: Environmental Impact card */}
            <div className="bg-slate-900/60 rounded-2xl p-8 border border-slate-800 relative overflow-hidden" id="environmental-impact-card">
              <h3 className="font-display text-lg font-extrabold text-white mb-6">
                Environmental Impact
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center shrink-0 border border-primary/30 animate-pulse">
                    <Leaf className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-display text-sm font-extrabold text-white">
                      CO2 Savings
                    </h4>
                    <p className="font-sans text-xs sm:text-sm text-brand-muted mt-1 leading-relaxed">
                      Prevents average 4.2kg of carbon emissions per unit compared to standard virgin raw material processing.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center shrink-0 border border-primary/30">
                    <Droplets className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-display text-sm font-extrabold text-white">
                      Water Preservation
                    </h4>
                    <p className="font-sans text-xs sm:text-sm text-brand-muted mt-1 leading-relaxed">
                      Our closed-loop manufacturing saves up to 150 liters of water during high-precision aluminum and circuitry fabrication.
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* RELATED PRODUCTS SECTION */}
        <section className="mt-24 pt-12 border-t border-slate-800">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-white">
                Complete the Ecosystem
              </h2>
              <p className="text-brand-muted font-sans text-xs md:text-sm mt-1">
                Recommended products and expansion modules to complete your workflow.
              </p>
            </div>
            <button className="text-primary hover:text-secondary font-display text-xs md:text-sm font-semibold flex items-center gap-1">
              View All Products
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Related Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="related-products-grid">
            {relatedProducts.map((p) => (
              <motion.div 
                key={p.id}
                id={`related-card-${p.id}`}
                whileHover={{ y: -6 }}
                className="bg-slate-900/80 rounded-2xl p-5 border border-slate-800 hover:border-slate-700/80 transition-all group relative flex flex-col justify-between cursor-pointer"
                onClick={() => {
                  onProductClick?.(p);
                }}
              >
                <div>
                  <div className="aspect-video rounded-xl overflow-hidden mb-5 bg-slate-950 relative border border-slate-800">
                    <img 
                      src={p.image} 
                      alt={p.name} 
                      className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-500"
                    />
                  </div>
                  
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-sans text-[10px] font-bold text-primary uppercase tracking-wider">
                      {p.category}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                      p.tag === 'In Stock' 
                        ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-800/50' 
                        : p.tag === 'Featured'
                        ? 'bg-blue-950/60 text-blue-400 border border-blue-800/50'
                        : 'bg-rose-950/60 text-rose-400 border border-rose-800/50'
                    }`}>
                      {p.tag}
                    </span>
                  </div>

                  <h4 className="font-sans text-xs md:text-sm font-bold text-white group-hover:text-primary transition-colors line-clamp-1 leading-snug">
                    {p.name}
                  </h4>
                  <p className="text-brand-muted font-sans text-[11px] leading-relaxed line-clamp-2 mt-1.5 mb-4">
                    {p.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-800 mt-auto">
                  <div className="text-primary font-display text-sm font-extrabold">
                    ${p.price.toLocaleString()}
                  </div>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(p, 1, 'Standard Core');
                      alert(`${p.name} added to cart!`);
                    }}
                    className="p-2.5 bg-slate-950 border border-slate-800 text-primary hover:bg-primary hover:text-white rounded-xl transition-all cursor-pointer z-10"
                  >
                    <ShoppingCart className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

      </div>

      {/* ZOOM LIGHTBOX DIALOG */}
      {zoomOpen && (
        <div id="zoom-lightbox" className="fixed inset-0 z-100 bg-slate-950/95 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setZoomOpen(false)}>
          <div className="max-w-4xl max-h-[90vh] overflow-hidden rounded-2xl relative shadow-2xl animate-scale-up">
            <img src={images[selectedImage]} alt="Zoomed view" className="max-w-full max-h-[80vh] object-contain mx-auto border border-slate-800 rounded-lg" />
            <div className="text-center p-4 text-white font-sans text-xs bg-black/40 backdrop-blur-md absolute bottom-0 left-0 right-0">
              Click anywhere to close zoom overlay.
            </div>
          </div>
        </div>
      )}

      {/* CHECKOUT FLOW MODAL DIALOG */}
      {checkoutSimulated && (
        <div id="checkout-modal" className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="bg-slate-900 rounded-3xl max-w-md w-full p-6 border border-slate-800 shadow-2xl text-slate-200">
            <h3 className="font-display text-xl font-extrabold text-white mb-2">
              Secure Checkout via Shop Pay
            </h3>
            <p className="font-sans text-xs text-brand-muted mb-6 leading-relaxed">
              Your circular economy investment is protected. This is a secure checkout simulation.
            </p>

            <div className="space-y-3 mb-6 bg-slate-950/60 p-4 rounded-xl border border-slate-800">
              <div className="flex justify-between font-sans text-xs font-bold text-white">
                <span>{product.name}</span>
                <span>${currentPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-sans text-xs text-brand-muted border-t border-slate-800 pt-2">
                <span>Shipping</span>
                <span className="text-primary font-bold">FREE</span>
              </div>
              <div className="flex justify-between font-sans text-xs text-brand-muted">
                <span>Est. Taxes</span>
                <span>$15.12</span>
              </div>
              <div className="flex justify-between font-display text-sm font-extrabold text-white border-t border-slate-800 pt-2">
                <span>Total Due</span>
                <span>${(currentPrice + 15.12).toFixed(2)}</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button 
                onClick={() => setCheckoutSimulated(false)}
                className="flex-1 py-3 bg-slate-800 text-slate-300 font-sans text-xs font-semibold rounded-xl hover:bg-slate-700 transition-colors cursor-pointer"
              >
                Back to Product
              </button>
              <button 
                onClick={() => {
                  alert('Thank you! This purchase is successfully logged as a sample transaction.');
                  setCheckoutSimulated(false);
                }}
                className="flex-1 py-3 bg-primary text-white font-sans text-xs font-semibold rounded-xl hover:bg-primary-dark transition-colors cursor-pointer"
              >
                Confirm Mock Pay
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
