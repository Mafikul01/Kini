
import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { BDT_SYMBOL } from '../constants';

interface WishlistProps {
  wishlist: Product[];
  onRemove: (id: string) => void;
  onAddToCart: (p: Product) => void;
  language: 'en' | 'bn';
}

const Wishlist: React.FC<WishlistProps> = ({ wishlist, onRemove, onAddToCart, language }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 transition-colors duration-500">
      <h1 className="text-4xl font-black futuristic-font italic mb-10 flex items-center gap-4 text-slate-900 dark:text-white uppercase tracking-tight">
        <i className="fas fa-heart text-red-500"></i>
        {language === 'en' ? 'CURATED LIST' : 'আমার উইশলিস্ট'}
      </h1>

      {wishlist.length === 0 ? (
        <div className="text-center py-40 bg-white dark:bg-slate-900 rounded-[3rem] shadow-sm border border-slate-100 dark:border-white/5">
          <i className="far fa-heart text-6xl text-slate-200 dark:text-white/10 mb-8"></i>
          <h2 className="text-xl font-bold dark:text-white mb-2">{language === 'en' ? 'No items curated yet' : 'এখনো কিছু নেই'}</h2>
          <Link to="/" className="inline-block mt-4 text-orange-600 font-black uppercase tracking-widest text-xs hover:underline">
            Synchronize Inventory Nodes
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {wishlist.map(product => (
            <div key={product.id} className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-white/5 rounded-[2.5rem] overflow-hidden group shadow-lg">
              <div className="relative aspect-[4/5] overflow-hidden m-2 rounded-[2rem]">
                <img src={product.images[0]} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <button 
                  onClick={() => onRemove(product.id)}
                  className="absolute top-4 right-4 w-10 h-10 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md rounded-xl flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-xl shadow-black/10"
                >
                  <i className="fas fa-times"></i>
                </button>
              </div>
              <div className="p-6">
                <Link to={`/product/${product.id}`} className="block h-12 overflow-hidden text-sm font-black futuristic-font text-slate-800 dark:text-white hover:text-orange-600 transition-colors">
                  {language === 'en' ? product.name : product.nameBn}
                </Link>
                <div className="mt-4 flex items-center justify-between">
                   <p className="text-xl font-black text-slate-900 dark:text-white futuristic-font italic">{BDT_SYMBOL}{product.price.toLocaleString()}</p>
                </div>
                <button 
                  onClick={() => onAddToCart(product)}
                  className="w-full mt-6 bg-orange-600 text-white py-3 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-orange-700 transition-all shadow-lg shadow-orange-900/10"
                >
                  Quick Provision
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
