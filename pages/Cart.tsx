
import React from 'react';
import { Link } from 'react-router-dom';
import { CartItem } from '../types';
import { BDT_SYMBOL } from '../constants';

interface CartProps {
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  language: 'en' | 'bn';
}

const Cart: React.FC<CartProps> = ({ cartItems, onUpdateQuantity, onRemove, language }) => {
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = cartItems.length > 0 ? 60 : 0;
  const total = subtotal + shipping;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 transition-colors duration-500">
      <h1 className="text-3xl font-black futuristic-font italic mb-8 text-slate-900 dark:text-white">
        {language === 'en' ? 'YOUR BASKET' : 'আপনার শপিং কার্ট'}
      </h1>

      {cartItems.length === 0 ? (
        <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-sm border border-slate-100 dark:border-white/5">
          <i className="fas fa-shopping-basket text-6xl text-slate-200 dark:text-white/10 mb-6"></i>
          <h2 className="text-xl font-bold mb-2 dark:text-white">{language === 'en' ? 'Basket is currently empty' : 'আপনার কার্ট খালি'}</h2>
          <p className="text-slate-500 mb-8">{language === 'en' ? 'Synchronize your shopping nodes to get started!' : 'শুরু করতে কিছু দারুণ পণ্য যোগ করুন!'}</p>
          <Link to="/" className="inline-block bg-orange-600 text-white px-10 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-orange-700 transition-all shadow-lg shadow-orange-900/20">
            {language === 'en' ? 'Browse Inventory' : 'শপিং শুরু করুন'}
          </Link>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-10">
          <div className="flex-1 space-y-4">
            {cartItems.map(item => (
              <div key={item.id} className="bg-white dark:bg-slate-900 p-6 rounded-[2rem] shadow-sm border border-slate-100 dark:border-white/5 flex gap-6 items-center">
                <img src={item.images[0]} alt={item.name} className="w-24 h-24 rounded-2xl object-cover" />
                <div className="flex-1">
                  <h3 className="font-bold text-slate-900 dark:text-white futuristic-font line-clamp-1">{language === 'en' ? item.name : item.nameBn}</h3>
                  <p className="text-xs font-bold text-orange-600/70 dark:text-orange-500 uppercase tracking-widest mt-1">{item.category}</p>
                  <div className="flex items-center gap-6 mt-4">
                    <div className="flex items-center bg-slate-100 dark:bg-white/5 rounded-xl overflow-hidden border border-slate-200 dark:border-white/5">
                      <button onClick={() => onUpdateQuantity(item.id, -1)} className="px-4 py-2 hover:bg-orange-600 hover:text-white transition-colors dark:text-white">-</button>
                      <span className="px-4 py-2 font-black text-sm dark:text-white">{item.quantity}</span>
                      <button onClick={() => onUpdateQuantity(item.id, 1)} className="px-4 py-2 hover:bg-orange-600 hover:text-white transition-colors dark:text-white">+</button>
                    </div>
                    <button onClick={() => onRemove(item.id)} className="text-red-500 hover:text-red-700 text-xs font-black uppercase tracking-tighter">
                      <i className="far fa-trash-alt mr-2"></i> {language === 'en' ? 'De-provision' : 'মুছুন'}
                    </button>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-black text-xl text-slate-900 dark:text-white futuristic-font italic">{BDT_SYMBOL}{(item.price * item.quantity).toLocaleString()}</p>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{BDT_SYMBOL}{item.price} UNIT</p>
                </div>
              </div>
            ))}
          </div>

          <div className="w-full lg:w-96">
            <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] shadow-xl border border-slate-100 dark:border-white/5 sticky top-32">
              <h2 className="text-xl font-black futuristic-font mb-6 text-slate-900 dark:text-white italic">SUMMARY</h2>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-sm font-bold text-slate-500">
                  <span>SUBTOTAL</span>
                  <span className="text-slate-900 dark:text-white">{BDT_SYMBOL}{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-slate-500">
                  <span>LOGISTICS</span>
                  <span className="text-slate-900 dark:text-white">{BDT_SYMBOL}{shipping}</span>
                </div>
                <div className="h-[1px] bg-slate-100 dark:bg-white/5 my-2"></div>
                <div className="flex justify-between items-end">
                  <span className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">TOTAL VALUE</span>
                  <span className="font-black text-3xl text-orange-600 futuristic-font italic leading-none">{BDT_SYMBOL}{total.toLocaleString()}</span>
                </div>
              </div>
              <button className="w-full bg-slate-900 dark:bg-orange-600 text-white text-center py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-orange-900/20">
                {language === 'en' ? 'INITIALIZE CHECKOUT' : 'চেকআউট করুন'}
              </button>
              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  <i className="fas fa-shield-halved text-blue-500"></i>
                  Encrypted SSL Node
                </div>
                <div className="flex items-center gap-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  <i className="fas fa-bolt text-orange-500 animate-pulse"></i>
                  Quantum Delivery Active
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
