
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Product } from '../types';
import { BDT_SYMBOL } from '../constants';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
  isWishlisted: boolean;
  language: 'en' | 'bn';
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, onToggleWishlist, isWishlisted, language }) => {
  return (
    <div className="group relative bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100 dark:border-white/5 overflow-hidden flex flex-col h-full">
      {/* Visual Header */}
      <div className="relative aspect-[4/5] overflow-hidden m-3 rounded-[2rem]">
        <img 
          src={product.images[0]} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        
        {/* Overlay Badges */}
        <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
          <span className="px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 text-[8px] font-black text-white uppercase tracking-widest rounded-lg">
            {product.category}
          </span>
          <button 
            onClick={(e) => {
              e.preventDefault();
              onToggleWishlist(product.id);
            }}
            className={`w-10 h-10 rounded-xl shadow-xl flex items-center justify-center transition-all ${isWishlisted ? 'bg-red-500 text-white' : 'bg-white/80 dark:bg-black/40 backdrop-blur-md text-slate-400 hover:text-red-500'}`}
          >
            <i className={`${isWishlisted ? 'fas' : 'far'} fa-heart`}></i>
          </button>
        </div>
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
          <button 
            onClick={(e) => {
              e.preventDefault();
              onAddToCart(product);
            }}
            className="w-full py-3 bg-white text-slate-900 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-orange-600 hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0"
          >
            Quick Provision
          </button>
        </div>
      </div>

      <div className="p-6 pt-2 flex-1 flex flex-col">
        <Link to={`/product/${product.id}`} className="block group/title">
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 line-clamp-2 group-hover/title:text-orange-600 transition-colors futuristic-font min-h-[3rem]">
            {language === 'en' ? product.name : product.nameBn}
          </h3>
        </Link>
        
        <div className="flex items-center gap-3 mt-4">
          <div className="flex text-orange-500 text-[8px]">
            {[...Array(5)].map((_, i) => (
              <i key={i} className={`fas fa-star ${i < Math.floor(product.rating) ? '' : 'text-slate-200 dark:text-white/10'}`}></i>
            ))}
          </div>
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Verified Review Node ({product.reviews})</span>
        </div>

        <div className="mt-auto pt-6 flex items-center justify-between">
          <div className="flex flex-col">
             <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Exchange Value</span>
             <span className="text-2xl font-black text-slate-900 dark:text-white futuristic-font italic">
               {BDT_SYMBOL}{product.price.toLocaleString()}
             </span>
          </div>
          <button 
            onClick={(e) => {
              e.preventDefault();
              onAddToCart(product);
            }}
            className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-white/5 text-slate-400 hover:bg-orange-600 hover:text-white transition-all flex items-center justify-center group/btn"
          >
            <i className="fas fa-cart-plus group-hover/btn:scale-125 transition-transform"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
