
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Product } from '../types';
import { BDT_SYMBOL } from '../constants';

interface ProductDetailsProps {
  products: Product[];
  searchResults: Product[] | null;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (id: string) => void;
  isWishlisted: (id: string) => boolean;
  language: 'en' | 'bn';
}

const ProductDetails: React.FC<ProductDetailsProps> = ({ products, searchResults, onAddToCart, onToggleWishlist, isWishlisted, language }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => p.id === id);
  const [activeImage, setActiveImage] = useState(product?.images[0] || '');

  const isAiFound = searchResults?.find(p => p.id === product?.id)?.isAiEnhanced;

  if (!product) {
    return (
      <div className="text-center py-40 transition-colors duration-500">
        <h2 className="text-2xl font-black futuristic-font dark:text-white">NODE NOT FOUND</h2>
        <button onClick={() => navigate('/')} className="mt-4 bg-orange-600 text-white px-8 py-3 rounded-xl font-bold">Resync Home</button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 transition-colors duration-500">
      <div className="flex flex-col lg:flex-row gap-16">
        {/* Left: Images */}
        <div className="flex-1 space-y-6">
          <div className={`aspect-square rounded-[3rem] overflow-hidden border bg-white dark:bg-slate-900 shadow-2xl relative transition-all duration-700 ${isAiFound ? 'border-orange-500/50 shadow-[0_0_50px_rgba(255,95,0,0.25)]' : 'border-slate-200 dark:border-white/5'}`}>
            <img src={activeImage} alt={product.name} className={`w-full h-full object-contain p-8 transition-all duration-700 ${isAiFound ? 'scale-105' : ''}`} />
            <div className="absolute top-8 left-8 flex flex-col gap-3">
               <span className="px-4 py-2 bg-orange-600 text-white text-[10px] font-black uppercase tracking-[0.3em] rounded-xl shadow-lg shadow-orange-900/30 w-fit">Premium Asset</span>
               {isAiFound && (
                 <motion.span 
                   initial={{ x: -20, opacity: 0 }}
                   animate={{ x: 0, opacity: 1 }}
                   className="px-4 py-2 bg-blue-600 text-white text-[10px] font-black uppercase tracking-[0.3em] rounded-xl shadow-lg shadow-blue-900/30 flex items-center gap-2 w-fit"
                 >
                   <i className="fas fa-microchip animate-pulse"></i>
                   AI Enhanced
                 </motion.span>
               )}
            </div>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {product.images.map((img, idx) => (
              <button 
                key={idx} 
                onClick={() => setActiveImage(img)}
                className={`w-24 h-24 rounded-2xl overflow-hidden border-2 flex-shrink-0 transition-all p-2 bg-white dark:bg-slate-900 ${activeImage === img ? 'border-orange-600 shadow-lg shadow-orange-900/10' : 'border-slate-100 dark:border-white/5 opacity-50'}`}
              >
                <img src={img} className="w-full h-full object-contain" />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Info */}
        <div className="flex-1 space-y-8">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
               <span className="h-[1px] w-12 bg-orange-600"></span>
               <span className="text-orange-600 font-black text-xs tracking-[0.4em] uppercase">{product.category}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black futuristic-font italic text-slate-900 dark:text-white leading-tight">
              {language === 'en' ? product.name : product.nameBn}
            </h1>
            <div className="flex items-center gap-6 pt-2">
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 rounded-lg">
                <i className="fas fa-star text-xs"></i>
                <span className="text-sm font-black">{product.rating}</span>
              </div>
              <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">{product.reviews} FEEDBACK NODES | {product.stock > 0 ? 'AVAILABLE' : 'DEPLETED'}</span>
            </div>
          </div>

          <div className="flex flex-col">
             <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Exchange Value</span>
             <p className="text-5xl font-black text-slate-900 dark:text-white futuristic-font italic">{BDT_SYMBOL}{product.price.toLocaleString()}</p>
          </div>

          <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg font-medium">
            {language === 'en' ? product.description : product.descriptionBn}
          </p>

          {product.specs && (
            <div className="grid grid-cols-2 gap-6 py-8 border-y border-slate-100 dark:border-white/5">
              {product.specs.map((spec, i) => (
                <div key={i} className="space-y-1">
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 font-black uppercase tracking-[0.2em]">{spec.label}</p>
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{spec.value}</p>
                </div>
              ))}
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button 
              onClick={() => onAddToCart(product)}
              className="flex-[2] bg-orange-600 text-white h-16 rounded-2xl font-black text-lg hover:bg-orange-700 transition-all shadow-xl shadow-orange-900/20 flex items-center justify-center gap-4 group"
            >
              <i className="fas fa-cart-plus group-hover:scale-125 transition-transform"></i>
              {language === 'en' ? 'PROVISION ASSET' : 'কার্টে যোগ করুন'}
            </button>
            <button 
              onClick={() => onToggleWishlist(product.id)}
              className={`flex-1 h-16 rounded-2xl border flex items-center justify-center text-xl transition-all ${isWishlisted(product.id) ? 'bg-red-500 text-white border-red-500 shadow-xl shadow-red-900/20' : 'bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-400 hover:text-red-500'}`}
            >
              <i className={`${isWishlisted(product.id) ? 'fas' : 'far'} fa-heart`}></i>
            </button>
          </div>

          <div className="bg-slate-100 dark:bg-white/5 p-6 rounded-[2rem] border border-slate-200 dark:border-white/5 space-y-4">
            <div className="flex items-center gap-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
              <i className="fas fa-truck-fast text-orange-600 text-base"></i>
              <span>Priority Interstellar Delivery Verified</span>
            </div>
            <div className="flex items-center gap-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
              <i className="fas fa-shield-halved text-blue-500 text-base"></i>
              <span>7-Day Neural-Protection Guarantee</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
