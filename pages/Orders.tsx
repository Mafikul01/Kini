
import React from 'react';
import { Order } from '../types';
import { BDT_SYMBOL } from '../constants';

interface OrdersProps {
  orders: Order[];
  language: 'en' | 'bn';
}

const Orders: React.FC<OrdersProps> = ({ orders, language }) => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12 transition-colors duration-500">
      <h1 className="text-4xl font-black futuristic-font italic mb-10 text-slate-900 dark:text-white uppercase tracking-tight">
        {language === 'en' ? 'PROVISION HISTORY' : 'অর্ডার হিস্ট্রি'}
      </h1>

      {orders.length === 0 ? (
        <div className="text-center py-40 bg-white dark:bg-slate-900 rounded-[3rem] border-2 border-dashed border-slate-200 dark:border-white/10">
          <p className="text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest">No order cycles detected in this node.</p>
        </div>
      ) : (
        <div className="space-y-8">
          {orders.map(order => (
            <div key={order.id} className="bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-xl border border-slate-100 dark:border-white/5 overflow-hidden">
              <div className="bg-slate-50 dark:bg-white/5 px-8 py-6 flex justify-between items-center border-b border-slate-100 dark:border-white/5">
                <div className="flex flex-wrap gap-12">
                  <div>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 font-black uppercase tracking-[0.2em] mb-1">ID TAG</p>
                    <p className="font-mono text-sm dark:text-white font-bold text-blue-600 dark:text-blue-400">#{order.id.slice(-8).toUpperCase()}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 font-black uppercase tracking-[0.2em] mb-1">TIMESTAMP</p>
                    <p className="text-sm font-bold dark:text-white">{new Date(order.date).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${
                    order.status === 'Pending' ? 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20' :
                    order.status === 'Delivered' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-slate-100 dark:bg-white/5 text-slate-500'
                  }`}>
                    {order.status}
                  </span>
                </div>
              </div>
              <div className="p-8">
                {order.items.map(item => (
                  <div key={item.id} className="flex gap-6 items-center mb-6 last:mb-0">
                    <img src={item.images[0]} className="w-16 h-16 rounded-2xl object-cover border border-slate-100 dark:border-white/5" />
                    <div className="flex-1">
                      <p className="text-sm font-black text-slate-800 dark:text-white futuristic-font">{item.name}</p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">QUANTITY: {item.quantity}</p>
                    </div>
                    <p className="text-lg font-black futuristic-font dark:text-white">{BDT_SYMBOL}{(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                ))}
              </div>
              <div className="px-8 py-6 bg-orange-600/5 dark:bg-orange-600/10 flex justify-between items-center border-t border-orange-500/10">
                <p className="text-xs font-black text-orange-600 dark:text-orange-500 uppercase tracking-[0.2em]">Verified Payment via {order.paymentMethod.toUpperCase()}</p>
                <div className="text-right">
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 font-black uppercase tracking-widest mb-1">TOTAL CYCLE VALUE</p>
                  <p className="text-2xl font-black text-slate-900 dark:text-white futuristic-font italic">{BDT_SYMBOL}{order.totalAmount.toLocaleString()}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
