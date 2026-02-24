
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import { Product, Category } from '../types';
import { CATEGORIES } from '../constants';

interface HomeProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (id: string) => void;
  wishlistIds: string[];
  language: 'en' | 'bn';
  selectedCategory: Category | 'All';
  setSelectedCategory: (cat: Category | 'All') => void;
  sortOrder: string;
  setSortOrder: (order: string) => void;
}

const Home: React.FC<HomeProps> = ({ 
  products, 
  onAddToCart, 
  onToggleWishlist, 
  wishlistIds, 
  language, 
  selectedCategory, 
  setSelectedCategory,
  sortOrder,
  setSortOrder
}) => {
  return (
    <div className="pb-20 transition-colors duration-500">
      {/* Theme-Aware Hero */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-slate-50 dark:bg-slate-950 transition-colors duration-500">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(249,115,22,0.05),transparent)] dark:bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,235,0.1),transparent)]"></div>
          
          <div 
            className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] [--pattern-color:#000] dark:[--pattern-color:#fff]" 
            style={{ 
              backgroundImage: 'radial-gradient(var(--pattern-color) 1px, transparent 1px)', 
              backgroundSize: '40px 40px' 
            }}
          ></div>
          
          <motion.div 
            animate={{ 
              scale: [1, 1.05, 1],
              opacity: [0.05, 0.1, 0.05]
            }}
            transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center pointer-events-none grayscale dark:grayscale-0"
          />
        </div>
        
        <div className="container max-w-7xl mx-auto px-4 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-600/10 border border-orange-500/20 text-orange-600 dark:text-orange-500 font-bold text-[10px] uppercase tracking-[0.3em] futuristic-font backdrop-blur-md">
              <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse"></span>
              Modern Marketplace
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black italic futuristic-font text-slate-900 dark:text-white leading-[1.1] tracking-tighter pr-6">
              {language === 'en' ? 'SHOP THE' : 'কেনাকাটার'} <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-orange-600 to-red-600 inline-block pr-4 pb-2">
                {language === 'en' ? 'BEST' : 'সেরা সংগ্রহ'}
              </span>
            </h1>
            
            <p className="text-slate-500 dark:text-slate-400 text-lg md:text-xl max-w-lg leading-relaxed font-medium">
              {language === 'en' 
                ? 'Premium products curated for the modern life. Experience the fastest e-commerce in Bangladesh.' 
                : 'আধুনিক জীবনের জন্য নিখুঁত সংগ্রহ। বাংলাদেশের সবচেয়ে দ্রুততম ই-কমার্স অভিজ্ঞতার স্বাদ নিন।'}
            </p>
            
            <div className="flex flex-wrap gap-6 pt-4">
              <button onClick={() => window.scrollTo({ top: window.innerHeight * 0.8, behavior: 'smooth' })} className="px-10 py-5 bg-orange-600 text-white rounded-[2rem] font-black text-lg shadow-[0_20px_40px_rgba(234,88,12,0.3)] hover:shadow-orange-600/40 hover:-translate-y-1 transition-all">
                Shop Now
              </button>
              <button className="px-10 py-5 bg-slate-200 dark:bg-white/5 border border-slate-300 dark:border-white/10 text-slate-900 dark:text-white rounded-[2rem] font-bold text-lg hover:bg-slate-300 dark:hover:bg-white/10 transition-all backdrop-blur-xl">
                Trending Items
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="hidden lg:block relative"
          >
             <div className="relative glass dark:glass-dark rounded-[3.5rem] p-2 shadow-2xl overflow-hidden border border-slate-200 dark:border-white/10 bg-white/50 dark:bg-slate-900/50 backdrop-blur-2xl">
               <img 
                 src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=1200" 
                 alt="Featured Product" 
                 className="rounded-[3rem] w-full aspect-[4/5] object-cover opacity-90"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-slate-200 dark:from-slate-950 via-transparent to-transparent"></div>
               <div className="absolute bottom-12 left-12 right-12 space-y-4">
                 <h3 className="text-4xl font-black text-slate-900 dark:text-white italic futuristic-font">EXCLUSIVE DEALS</h3>
                 <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">Limited time offers on premium inventory.</p>
               </div>
             </div>
          </motion.div>
        </div>
      </section>

      {/* Main Inventory Display */}
      <div className="max-w-7xl mx-auto px-4 mt-24">
        <div className="flex flex-col md:flex-row gap-16">
          {/* Categories Sidebar */}
          <aside className="w-full md:w-72 shrink-0">
            <div className="sticky top-32 space-y-12">
              <div className="space-y-8">
                <h3 className="text-[10px] font-black flex items-center gap-3 uppercase tracking-[0.3em] text-orange-500">
                  <span className="w-8 h-[1px] bg-orange-500"></span>
                  Categories
                </h3>
                <div className="space-y-1">
                  <button 
                    onClick={() => setSelectedCategory('All')}
                    className={`w-full text-left px-8 py-5 rounded-[1.5rem] transition-all duration-300 flex items-center justify-between font-black text-sm ${selectedCategory === 'All' ? 'bg-orange-600 text-white shadow-xl shadow-orange-900/30' : 'text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-white/5'}`}
                  >
                    <span>All Inventory</span>
                  </button>
                  {CATEGORIES.map(cat => (
                    <button 
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`w-full text-left px-8 py-5 rounded-[1.5rem] transition-all duration-300 flex items-center justify-between font-black text-sm ${selectedCategory === cat ? 'bg-orange-600 text-white shadow-xl shadow-orange-900/30' : 'text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-white/5'}`}
                    >
                      <span>{cat}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Promo Card */}
              <div className="relative p-8 rounded-[2rem] bg-gradient-to-br from-blue-600 to-blue-800 text-white overflow-hidden shadow-2xl group">
                <div className="relative z-10 space-y-4 text-center">
                   <h4 className="text-xl font-black italic futuristic-font">Fast Shipping</h4>
                   <p className="text-xs text-blue-100/70 leading-relaxed">Free delivery on orders above ৳5,000 across Bangladesh.</p>
                </div>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <main className="flex-1">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16 gap-8">
              <div className="space-y-3">
                <motion.h2 
                  key={selectedCategory}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-5xl font-black italic futuristic-font text-slate-900 dark:text-white"
                >
                  {selectedCategory === 'All' ? 'LATEST' : selectedCategory.toUpperCase()}
                </motion.h2>
              </div>
              
              <div className="flex items-center gap-4 w-full lg:w-auto">
                <div className="relative flex-1 lg:w-64">
                   <select 
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value)}
                    className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/5 text-slate-900 dark:text-white rounded-2xl px-6 py-4 text-xs font-black uppercase tracking-widest outline-none focus:ring-2 focus:ring-orange-500 transition-all appearance-none cursor-pointer"
                  >
                    <option>Newest Arrivals</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                    <option>Most Popular</option>
                  </select>
                </div>
              </div>
            </div>

            {products.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-10">
                {products.map((product, idx) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: (idx % 3) * 0.1 }}
                    viewport={{ once: true }}
                    key={product.id}
                  >
                    <ProductCard 
                      product={product} 
                      onAddToCart={onAddToCart}
                      onToggleWishlist={onToggleWishlist}
                      isWishlisted={wishlistIds.includes(product.id)}
                      language={language}
                    />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-40 bg-slate-100 dark:bg-white/5 rounded-[4rem] border-2 border-dashed border-slate-200 dark:border-white/10">
                <h3 className="text-xl font-black italic futuristic-font text-slate-900 dark:text-white uppercase tracking-widest mb-2">No Items Found</h3>
                <button onClick={() => setSelectedCategory('All')} className="mt-10 px-8 py-3 bg-orange-600 text-white rounded-xl font-black text-xs uppercase hover:bg-orange-500 transition-all shadow-lg shadow-orange-900/20">
                  Browse All
                </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Home;
