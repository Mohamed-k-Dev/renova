import { motion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight, ShoppingCart, Leaf, Award, Globe, ShieldCheck } from 'lucide-react';
import { useState, FormEvent } from 'react';
import { ActiveTab, Product } from '../types';
import { products } from '../products';

interface HomeViewProps {
  setActiveTab: (tab: ActiveTab) => void;
  addToCart: (product: Product, quantity: number, configuration: string) => void;
  onProductClick?: (product: Product) => void;
  onCategoryClick?: (category: string) => void;
}

export default function HomeView({ setActiveTab, addToCart, onProductClick, onCategoryClick }: HomeViewProps) {
  const [newsEmail, setNewsEmail] = useState('');
  const [subscribed, setSubsubscribed] = useState(false);
  const [isImpactOpen, setIsImpactOpen] = useState(false);
  
  // Products list from the "Ready-to-Deploy Systems" section
  const readyProducts: Product[] = products.filter(p => p.id === 'p-nano' || p.id === 'p-flux8' || p.id === 'p-titan');

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (newsEmail.trim()) {
      setSubsubscribed(true);
      setTimeout(() => setSubsubscribed(false), 5000);
      setNewsEmail('');
    }
  };

  return (
    <div id="home-view" className="bg-brand-bg text-brand-dark overflow-x-hidden pt-20">
      
      {/* Hero Section */}
      <section id="hero-section" className="relative h-[850px] overflow-hidden flex items-center">
        {/* Background Image */}
        <div id="hero-bg" className="absolute inset-0 z-0">
          <div 
            id="hero-bg-img"
            className="w-full h-full bg-cover bg-center transition-transform duration-1000 scale-102" 
            style={{ 
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBTQ0hSxQPAp_FHleUW_Jjky6kVW8nqvTY9KshB18nKPXVeHgOYTtegTyooPQE8tSDgEFFKErbVt98LMvbRvRbBx6-R8Pq6FpOwB5_rLYi4nBintKTF9FULSEXopRpZEsjm5UGNRyap-c3AkFzatdc69DK-TlJZdHBGAedMEo22YRsavzeEDAWMDkG-ZXhIzDYaf27FzacjEE1VdRz1OPD_kykOWQwWOqu9qhCKkEFNOlNu0af1BNuPy0_Fy1m4Q_7mVYlw08X6Yw')` 
            }}
          />
          <div id="hero-gradient" className="absolute inset-0 bg-gradient-to-t from-brand-bg via-brand-bg/85 to-brand-bg/20" />
        </div>

        {/* Content Container */}
        <div id="hero-content" className="relative z-10 px-6 md:px-10 max-w-7xl mx-auto w-full">
          <div className="max-w-2xl">
            <motion.span 
              id="hero-badge"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full bg-brand-card/80 border border-primary/20 text-primary font-display text-xs font-semibold"
            >
              <Award className="w-4.5 h-4.5" />
              2024 Innovation Leader
            </motion.span>

            <motion.h1 
              id="hero-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-brand-dark mb-6 leading-[1.1]"
            >
              Reclaiming the Future <br /> 
              <span className="text-primary bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">
                One Microchip at a Time.
              </span>
            </motion.h1>

            <motion.p 
              id="hero-desc"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-sans text-base sm:text-lg text-brand-muted mb-10 leading-relaxed max-w-xl"
            >
              Precision engineering meets environmental responsibility. We design advanced modular machines that transform electronic waste into premium industrial resources.
            </motion.p>

            <motion.div 
              id="hero-cta-group"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
            >
              <button 
                id="hero-cta-industrial"
                onClick={() => setActiveTab('catalog')}
                className="px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-display text-sm font-bold shadow-lg shadow-primary/20 hover:scale-[1.03] active:scale-[0.98] transition-all cursor-pointer text-center"
              >
                View Industrial Range
              </button>
              <button 
                id="hero-cta-report"
                onClick={() => setIsImpactOpen(true)}
                className="px-8 py-4 bg-slate-900/80 text-primary border border-primary/20 rounded-xl font-display text-sm font-bold hover:bg-slate-800 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                Our Impact Report
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats-section" className="py-20 bg-brand-card border-y border-brand-border">
        <div className="px-6 md:px-10 max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
            <motion.div 
              id="stat-1"
              whileInView={{ opacity: 1, scale: 1 }}
              initial={{ opacity: 0, scale: 0.9 }}
              viewport={{ once: true }}
              className="text-center p-4 border-r last:border-0 border-brand-border"
            >
              <div className="text-primary font-display text-4xl md:text-5xl font-extrabold mb-2 animate-pulse-glow">
                756
              </div>
              <div className="font-sans text-xs font-semibold text-brand-muted uppercase tracking-wider">
                Tons CO2 Saved
              </div>
            </motion.div>

            <motion.div 
              id="stat-2"
              whileInView={{ opacity: 1, scale: 1 }}
              initial={{ opacity: 0, scale: 0.9 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center p-4 md:border-r border-brand-border"
            >
              <div className="text-primary font-display text-4xl md:text-5xl font-extrabold mb-2 animate-pulse-glow">
                51%
              </div>
              <div className="font-sans text-xs font-semibold text-brand-muted uppercase tracking-wider">
                Recovery Rate
              </div>
            </motion.div>

            <motion.div 
              id="stat-3"
              whileInView={{ opacity: 1, scale: 1 }}
              initial={{ opacity: 0, scale: 0.9 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center p-4 border-r border-brand-border"
            >
              <div className="text-primary font-display text-4xl md:text-5xl font-extrabold mb-2 animate-pulse-glow">
                7k
              </div>
              <div className="font-sans text-xs font-semibold text-brand-muted uppercase tracking-wider">
                Machines Deployed
              </div>
            </motion.div>

            <motion.div 
              id="stat-4"
              whileInView={{ opacity: 1, scale: 1 }}
              initial={{ opacity: 0, scale: 0.9 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-center p-4"
            >
              <div className="text-primary font-display text-4xl md:text-5xl font-extrabold mb-2 animate-pulse-glow">
                25+
              </div>
              <div className="font-sans text-xs font-semibold text-brand-muted uppercase tracking-wider">
                Global Partners
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Category Bento Grid */}
      <section id="bento-section" className="py-24">
        <div className="px-6 md:px-10 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
            <div>
              <h2 className="font-display text-3xl font-extrabold text-white mb-4">
                Precision Engineering Segments
              </h2>
              <p className="font-sans text-brand-muted max-w-xl">
                Specialized machinery tailored for diverse reclamation scales, from educational workshops to heavy-duty industrial processing hubs.
              </p>
            </div>
            <button 
              id="bento-explore-all"
              onClick={() => setActiveTab('catalog')}
              className="text-primary font-display text-sm font-semibold flex items-center gap-1 group cursor-pointer hover:text-secondary transition-colors"
            >
              Explore Full Catalog 
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto md:h-[600px]">
            {/* Large Feature Card */}
            <div 
              id="bento-large-card"
              onClick={() => {
                onCategoryClick?.('Industrial Series');
              }}
              className="md:col-span-8 md:row-span-2 relative rounded-3xl overflow-hidden group cursor-pointer shadow-xs border border-slate-800/80 bg-slate-900/40 min-h-[350px] md:min-h-full"
            >
              <div 
                id="bento-large-img"
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" 
                style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAIndPKId-VqAu4cWemNU2UasNC0uhO0ZhtnldznIKuvyolq8TvvNDkPDdpiX2bal1f0NAREpqHNpgQAsWlw3jcOUtinwJzpZnIgvrmk-AC_m3vxom2q8FzjkyC0l06Xzj7PQEdEHN8G8w7o8SpmYyHTVK_154XckXv0iZHTR7AnYWujxRh6lR5UHpFR_csLMHLf6Pf8ShJfoj6wFZgxfoWqGj4WdiLTjiWSS8yZOXjCHk25RV3qnk0CApHsZSOYf8gvjc-ur_peQ')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 md:p-10 text-white">
                <span className="inline-block px-3 py-1 bg-primary text-white rounded-full font-sans text-[10px] font-bold uppercase tracking-wider mb-4 animate-pulse">
                  Industrial Series
                </span>
                <h3 className="font-display text-2xl md:text-3xl font-extrabold mb-2 text-white">
                  Industrial Series X1
                </h3>
                <p className="text-gray-200 font-sans text-sm md:text-base max-w-md leading-relaxed">
                  Our flagship high-throughput system capable of processing up to 2 tons of mixed electronic waste per hour with 99% component integrity.
                </p>
              </div>
            </div>

            {/* Top Small Card */}
            <div 
              id="bento-top-small-card"
              onClick={() => {
                onCategoryClick?.('Educational Unit');
              }}
              className="md:col-span-4 relative rounded-3xl overflow-hidden group cursor-pointer shadow-xs border border-slate-800/80 bg-slate-900/40 min-h-[250px] md:min-h-full"
            >
              <div 
                id="bento-top-small-img"
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" 
                style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuC4Asq6fTY0P_L6ZeGYViFpEyejXciSQZgPV-iNcqtRs3TgnqnbTSGNPRp3VOWAfmc9dA6O_gliFkpN-Db_PbNVd0g04YPC1fzYhJLDfhZySBSjQWC_qUyHI1B7vifzqfP_eZPp5IoqH1EnTr0XvRo5JcGtSqX5tMu4dOelZSiLHKkspqI2nsQrHP7sZIDbkvP9qRTfZmATrtgNaRa1hssY59sQ1sdN-rj-zz0_AN7kdZ88UQgyUP5cdIm7b5h4nzOPVyNWB2_DrA')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6 md:p-8 text-white">
                <span className="inline-block px-3 py-1 bg-blue-600 text-white rounded-full font-sans text-[10px] font-bold uppercase tracking-wider mb-3">
                  Educational Unit
                </span>
                <h3 className="font-display text-xl md:text-2xl font-extrabold text-white mb-1">
                  Educational Units
                </h3>
                <p className="text-gray-200 font-sans text-xs md:text-sm leading-relaxed">
                  Modular kits for the next generation of engineers.
                </p>
              </div>
            </div>

            {/* Bottom Small Card */}
            <div 
              id="bento-bottom-small-card"
              onClick={() => {
                onCategoryClick?.('Precision');
              }}
              className="md:col-span-4 relative rounded-3xl overflow-hidden group cursor-pointer shadow-xs border border-slate-800/80 bg-slate-900/40 min-h-[250px] md:min-h-full"
            >
              <div 
                id="bento-bottom-small-img"
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" 
                style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBnDcXPGnVyb50bCj8jDtkrdBpbYIMM95VUkB18G914qCXKHGpjlIrefBPRuF4pbvJlLPfPY6Chb7P78zgKjIMS9K57H22RZw_d90tZHA02936-qyUNP_QpymDYN2N3O-Lv04RZG7H2CMhRuVtWCPAlJgbM4aJqGYRgU5M0Nku0X5CwSFgUiUhkkelxYVM4pzHe0Y6HrUXbtdQXVTrE6MRRBqKQvjbOK2X-AvkfhAs1w5JuICXalvw8dcyABcKvtGCLBvQteOUFVg')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6 md:p-8 text-white">
                <span className="inline-block px-3 py-1 bg-secondary text-white rounded-full font-sans text-[10px] font-bold uppercase tracking-wider mb-3">
                  Precision
                </span>
                <h3 className="font-display text-xl md:text-2xl font-extrabold text-white mb-1">
                  Precision Systems
                </h3>
                <p className="text-gray-200 font-sans text-xs md:text-sm leading-relaxed">
                  AI-driven sorting components for custom integration.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ready-to-Deploy Systems Section */}
      <section id="products-section" className="py-24 bg-brand-card/30 border-y border-brand-border">
        <div className="px-6 md:px-10 max-w-7xl mx-auto">
          <div className="flex flex-row justify-between items-center mb-12">
            <div>
              <h2 className="font-display text-3xl font-extrabold text-brand-dark">
                Ready-to-Deploy Systems
              </h2>
              <p className="font-sans text-xs md:text-sm text-brand-muted mt-1.5">
                Premium high-precision reclamation stations.
              </p>
            </div>
            <div className="flex gap-2" id="products-carousel-controls">
              <button className="p-3 rounded-full border border-brand-border bg-brand-card hover:bg-brand-bg hover:text-white dark:hover:text-white transition-colors cursor-pointer text-brand-muted">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button className="p-3 rounded-full border border-brand-border bg-brand-card hover:bg-brand-bg hover:text-white dark:hover:text-white transition-colors cursor-pointer text-brand-muted">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Product Cards Container */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8" id="products-grid">
            {readyProducts.map((product) => (
              <motion.div 
                key={product.id}
                id={`ready-card-${product.id}`}
                whileHover={{ y: -6 }}
                onClick={() => onProductClick?.(product)}
                className="bg-brand-card rounded-2xl p-6 border border-brand-border hover:border-primary/40 transition-all group relative flex flex-col justify-between cursor-pointer shadow-xs"
              >
                <div>
                  <div className="aspect-video rounded-xl overflow-hidden mb-6 bg-brand-bg relative border border-brand-border">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-500"
                    />
                  </div>
                  
                  <div className="flex justify-between items-start mb-3">
                    <span className="font-sans text-[11px] font-bold text-primary uppercase tracking-wider">
                      {product.category}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      product.tag === 'In Stock' 
                        ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-800/50' 
                        : product.tag === 'Featured'
                        ? 'bg-blue-950/60 text-blue-400 border border-blue-800/50'
                        : 'bg-rose-950/60 text-rose-400 border border-rose-800/50'
                    }`}>
                      {product.tag}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-brand-dark mb-2 group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-brand-muted font-sans text-xs sm:text-sm leading-relaxed mb-6">
                    {product.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-brand-border mt-auto">
                  <div className="text-primary font-display text-xl font-extrabold">
                    ${product.price.toLocaleString()}
                  </div>
                  <button 
                    id={`add-to-cart-btn-${product.id}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(product, 1, 'Standard Core');
                      alert(`${product.name} added to cart!`);
                    }}
                    className="p-3 bg-brand-bg border border-brand-border text-primary hover:bg-primary hover:text-white dark:hover:text-white rounded-xl transition-all cursor-pointer z-10"
                  >
                    <ShoppingCart className="w-4.5 h-4.5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Newsletter Section */}
      <section id="newsletter-section" className="py-24 relative overflow-hidden">
        <div className="px-6 md:px-10 max-w-7xl mx-auto text-center relative z-10">
          <div className="bg-brand-card border border-brand-border p-10 md:p-16 rounded-[40px] max-w-4xl mx-auto shadow-2xl relative">
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-brand-dark mb-4">
              Stay Ahead of the Cycle
            </h2>
            <p className="text-brand-muted font-sans text-base md:text-lg mb-8 max-w-xl mx-auto">
              Receive technical deep-dives into reclamation breakthroughs and early access to new machine launches.
            </p>
            
            {subscribed ? (
              <motion.div 
                id="subscription-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-emerald-950/60 text-emerald-400 p-4 rounded-xl font-sans text-sm font-semibold max-w-md mx-auto border border-emerald-800/50"
              >
                🎉 Thank you for subscribing! You are now joined with 15,000+ circular economy innovators.
              </motion.div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto" id="newsletter-form">
                <input 
                  type="email"
                  required
                  placeholder="Engineering Email Address"
                  value={newsEmail}
                  onChange={(e) => setNewsEmail(e.target.value)}
                  className="flex-1 px-5 py-3.5 rounded-xl border border-brand-border transition-all focus:border-primary bg-brand-bg text-brand-dark text-xs md:text-sm focus:outline-none"
                />
                <button 
                  type="submit"
                  className="px-6 py-3.5 bg-primary text-white rounded-xl font-display text-xs md:text-sm font-bold hover:bg-primary-dark transition-all whitespace-nowrap cursor-pointer shadow-md"
                >
                  Join Innovation Lab
                </button>
              </form>
            )}
            
            <p className="mt-5 text-[11px] text-brand-muted opacity-70 italic">
              Join 15,000+ engineers building a circular economy.
            </p>
          </div>
        </div>
      </section>

      {/* Impact Report Modal Dialog */}
      {isImpactOpen && (
        <div id="impact-modal" className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="bg-brand-card rounded-3xl max-w-2xl w-full p-8 border border-brand-border shadow-2xl relative text-brand-dark">
            <h3 className="font-display text-2xl font-extrabold text-brand-dark mb-4">
              2024 EcoCycle Impact Report
            </h3>
            <p className="font-sans text-sm text-brand-muted mb-6 leading-relaxed">
              Our high-precision machinery and closed-loop processes set the standard for environmental responsibility in modern metallurgy and polymer reclamation.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-800/40">
                <div className="flex items-center gap-2 mb-2 text-emerald-400">
                  <Leaf className="w-5 h-5" />
                  <span className="font-display text-sm font-bold">CO2 Mitigation</span>
                </div>
                <p className="font-sans text-xs text-emerald-300 leading-relaxed">
                  Prevented over 756 tons of atmospheric carbon discharge since Q1 2024.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-blue-950/30 border border-blue-800/40">
                <div className="flex items-center gap-2 mb-2 text-blue-400">
                  <Globe className="w-5 h-5" />
                  <span className="font-display text-sm font-bold">Materials Saved</span>
                </div>
                <p className="font-sans text-xs text-blue-300 leading-relaxed">
                  Sourced over 120,000 metric tons of pure silicon, copper, and gold back to the supply chain.
                </p>
              </div>
            </div>

            <p className="font-sans text-xs text-brand-muted mb-6 leading-relaxed">
              Our audited workflows ensure 99% extraction accuracy with absolutely zero toxic byproduct venting, making EcoCycle the trusted choice for green electronics manufacturers worldwide.
            </p>

            <div className="flex justify-end gap-3">
              <button 
                onClick={() => setIsImpactOpen(false)}
                className="px-6 py-2.5 bg-brand-bg text-brand-dark font-sans text-xs font-semibold rounded-lg hover:bg-brand-border transition-colors cursor-pointer border border-brand-border"
              >
                Close Report
              </button>
              <button 
                onClick={() => {
                  alert('Thank you for your interest! The PDF download will begin shortly.');
                  setIsImpactOpen(false);
                }}
                className="px-6 py-2.5 bg-primary text-white font-sans text-xs font-semibold rounded-lg hover:bg-primary-dark transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <ShieldCheck className="w-4 h-4" />
                Download PDF Audit
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
