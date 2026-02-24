
import React, { useState, useEffect } from 'react';
import { User, Order } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

interface ProfileProps {
  user: User | null;
  orders: Order[];
  language: 'en' | 'bn';
  onUpdateUser: (user: User) => void;
}

const Profile: React.FC<ProfileProps> = ({ user, orders, language, onUpdateUser }) => {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editForm, setEditForm] = useState({
    name: '',
    phone: '',
    address: ''
  });

  // Initialize form when modal opens or user changes
  useEffect(() => {
    if (user) {
      setEditForm({
        name: user.name || '',
        phone: user.phone || '+880 1712 345678',
        address: user.address || 'Flat 4A, Road 12, Dhanmondi, Dhaka Sector-12, Bangladesh.'
      });
    }
  }, [user, isEditModalOpen]);

  if (!user) return (
    <div className="text-center py-40 transition-colors duration-500">
       <h2 className="text-2xl font-black futuristic-font dark:text-white">AUTHENTICATION REQUIRED</h2>
    </div>
  );

  const handleUpdateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({
      ...user,
      name: editForm.name,
      phone: editForm.phone,
      address: editForm.address
    });
    setIsEditModalOpen(false);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 transition-colors duration-500">
      <div className="bg-white dark:bg-slate-900 rounded-[3rem] shadow-2xl border border-slate-100 dark:border-white/5 overflow-hidden">
        <div className="h-48 bg-gradient-to-r from-orange-600 via-orange-500 to-red-600 relative">
           <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        </div>
        <div className="px-10 pb-12">
          <div className="relative -mt-24 mb-10 flex flex-col md:flex-row items-end gap-8">
            <div className="w-40 h-40 rounded-[2.5rem] bg-white dark:bg-slate-900 p-3 shadow-2xl">
              <div className="w-full h-full rounded-[2rem] bg-orange-100 dark:bg-white/5 flex items-center justify-center text-orange-600 text-5xl">
                <i className="fas fa-user-astronaut"></i>
              </div>
            </div>
            <div className="pb-4 space-y-1">
              <h1 className="text-4xl font-black text-slate-900 dark:text-white futuristic-font italic uppercase">{user.name}</h1>
              <p className="text-slate-500 dark:text-slate-400 font-bold tracking-widest text-xs uppercase flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                Authenticated Node: {user.email}
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8 space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-slate-50 dark:bg-white/5 p-6 rounded-[2rem] border border-slate-100 dark:border-white/5">
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 font-black uppercase tracking-[0.2em] mb-2">Comms Channel</p>
                  <p className="font-bold text-slate-800 dark:text-slate-200">{user.phone || '+880 1712 345678'}</p>
                </div>
                <div className="bg-slate-50 dark:bg-white/5 p-6 rounded-[2rem] border border-slate-100 dark:border-white/5">
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 font-black uppercase tracking-[0.2em] mb-2">Synched Since</p>
                  <p className="font-bold text-slate-800 dark:text-slate-200">OCTOBER 2023</p>
                </div>
              </div>
              <div className="bg-slate-50 dark:bg-white/5 p-8 rounded-[2rem] border border-slate-100 dark:border-white/5">
                <p className="text-[10px] text-slate-400 dark:text-slate-500 font-black uppercase tracking-[0.2em] mb-4">Primary Logistics Hub</p>
                <p className="text-lg font-bold text-slate-800 dark:text-slate-200 leading-relaxed">
                  {user.address || 'Flat 4A, Road 12, Dhanmondi, Dhaka Sector-12, Bangladesh.'}
                </p>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-6">
              <div className="bg-orange-600/10 dark:bg-orange-600/5 p-8 rounded-[2.5rem] border border-orange-500/20 text-center space-y-2">
                <p className="text-orange-600 dark:text-orange-500 text-[10px] font-black uppercase tracking-[0.3em]">Total Provisions</p>
                <p className="text-6xl font-black text-orange-600 futuristic-font italic">{orders.length}</p>
              </div>
              <button 
                onClick={() => setIsEditModalOpen(true)}
                className="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-orange-600 dark:hover:bg-orange-600 hover:text-white transition-all shadow-xl shadow-black/10 active:scale-95"
              >
                EDIT IDENTITY
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Identity Modal */}
      <AnimatePresence>
        {isEditModalOpen && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              onClick={() => setIsEditModalOpen(false)} 
              className="absolute inset-0 bg-black/80 backdrop-blur-md" 
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }} 
              animate={{ scale: 1, opacity: 1, y: 0 }} 
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-[2.5rem] p-10 shadow-2xl"
            >
              <h3 className="text-2xl font-black italic futuristic-font text-slate-900 dark:text-white uppercase mb-8">
                Update <span className="text-orange-600">Identity Node</span>
              </h3>
              
              <form onSubmit={handleUpdateSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-2">Display Alias</label>
                  <input 
                    required 
                    className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl px-5 py-4 text-sm font-bold text-slate-900 dark:text-white outline-none focus:border-orange-500 transition-all" 
                    value={editForm.name} 
                    onChange={e => setEditForm({...editForm, name: e.target.value})} 
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-2">Communication Channel</label>
                  <input 
                    required 
                    className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl px-5 py-4 text-sm font-bold text-slate-900 dark:text-white outline-none focus:border-orange-500 transition-all" 
                    value={editForm.phone} 
                    onChange={e => setEditForm({...editForm, phone: e.target.value})} 
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-2">Logistics Coordinates (Address)</label>
                  <textarea 
                    required 
                    className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl px-5 py-4 text-sm font-bold text-slate-900 dark:text-white outline-none focus:border-orange-500 transition-all h-32 resize-none" 
                    value={editForm.address} 
                    onChange={e => setEditForm({...editForm, address: e.target.value})} 
                  />
                </div>

                <div className="flex gap-4 pt-4">
                  <button 
                    type="button"
                    onClick={() => setIsEditModalOpen(false)}
                    className="flex-1 py-4 bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-slate-400 rounded-2xl font-black uppercase text-xs hover:bg-slate-200 dark:hover:bg-white/10 transition-all"
                  >
                    Abort
                  </button>
                  <button 
                    type="submit" 
                    className="flex-1 py-4 bg-orange-600 text-white rounded-2xl font-black uppercase text-xs shadow-lg shadow-orange-900/20 hover:bg-orange-500 transition-all"
                  >
                    Commit Changes
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Profile;
