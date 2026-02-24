
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Product, Order, Category, User, AdminPermission } from '../types';
import { BDT_SYMBOL, CATEGORIES } from '../constants';

interface AdminPanelProps {
  products: Product[];
  orders: Order[];
  admins: User[];
  onUpdateAdmins: (admins: User[]) => void;
  onUpdateProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
  onAddProduct: (product: Product) => void;
  onUpdateOrderStatus: (orderId: string, status: Order['status']) => void;
  user: User | null;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ 
  products, 
  orders, 
  admins,
  onUpdateAdmins,
  onUpdateProduct, 
  onDeleteProduct, 
  onAddProduct,
  onUpdateOrderStatus, 
  user 
}) => {
  const [activeTab, setActiveTab] = useState<'inventory' | 'orders' | 'nexus' | 'analytics'>('inventory');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubAdminModalOpen, setIsSubAdminModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sub-Admin Form State
  const [subAdminForm, setSubAdminForm] = useState({
    id: '',
    name: '',
    password: '',
    permissions: [] as AdminPermission[]
  });

  // Product Form state
  const [formData, setFormData] = useState({
    name: '',
    nameBn: '',
    price: 0,
    category: Category.ELECTRONICS,
    stock: 0,
    description: '',
    image: ''
  });

  // Permission Checks
  const hasPermission = (perm: AdminPermission) => user?.permissions?.includes(perm);
  const isSuperAdmin = user?.id === 'mafikul';

  useEffect(() => {
    if (editingProduct) {
      setFormData({
        name: editingProduct.name,
        nameBn: editingProduct.nameBn,
        price: editingProduct.price,
        category: editingProduct.category,
        stock: editingProduct.stock,
        description: editingProduct.description,
        image: editingProduct.images[0]
      });
    } else {
      setFormData({ 
        name: '', 
        nameBn: '', 
        price: 0, 
        category: Category.ELECTRONICS, 
        stock: 0, 
        description: '', 
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400' 
      });
    }
  }, [editingProduct, isModalOpen]);

  if (user?.role !== 'admin') {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4">
        <div className="max-w-md w-full border border-red-500/30 bg-red-500/5 p-10 rounded-[2rem] text-center space-y-6 backdrop-blur-xl">
          <i className="fas fa-radiation text-6xl text-red-500 animate-pulse"></i>
          <h2 className="text-3xl font-black futuristic-font italic text-red-500 uppercase">Unauthorized</h2>
          <p className="text-gray-400 font-mono text-xs uppercase tracking-widest">Administrator credentials required. Session terminated.</p>
          <div className="pt-4">
            <a href="/#/login" className="text-[10px] font-black uppercase text-white bg-red-600 px-6 py-3 rounded-xl">Re-Authenticate</a>
          </div>
        </div>
      </div>
    );
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, image: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      onUpdateProduct({ ...editingProduct, ...formData, images: [formData.image], descriptionBn: formData.description });
    } else {
      onAddProduct({ ...formData, id: `p-${Date.now()}`, descriptionBn: formData.description, images: [formData.image], rating: 5, reviews: 0, specs: [] });
    }
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  const handleCreateSubAdmin = (e: React.FormEvent) => {
    e.preventDefault();
    const newSub: User = {
      ...subAdminForm,
      email: `${subAdminForm.id}@amarshop.ai`,
      role: 'admin'
    };
    onUpdateAdmins([...admins, newSub]);
    setIsSubAdminModalOpen(false);
    setSubAdminForm({ id: '', name: '', password: '', permissions: [] });
  };

  const togglePermission = (perm: AdminPermission) => {
    setSubAdminForm(prev => ({
      ...prev,
      permissions: prev.permissions.includes(perm) 
        ? prev.permissions.filter(p => p !== perm) 
        : [...prev.permissions, perm]
    }));
  };

  return (
    <div className="min-h-screen bg-slate-950 pt-32 pb-20 px-4 md:px-10">
      <div className="max-w-7xl mx-auto space-y-12">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-orange-600/10 border border-orange-600/20 text-orange-600 text-[10px] font-black uppercase tracking-widest mb-3">
              <span className="w-1.5 h-1.5 bg-orange-600 rounded-full animate-ping"></span>
              Identity: {user.name} ({isSuperAdmin ? 'Super Admin' : 'Sub-Admin'})
            </div>
            <h1 className="text-5xl font-black futuristic-font italic text-white uppercase tracking-tighter">System <span className="text-orange-600">Nexus</span></h1>
          </div>
          <div className="flex bg-slate-900 border border-white/5 p-1 rounded-2xl overflow-x-auto scrollbar-hide">
            {(['inventory', 'orders', 'nexus', 'analytics'] as const).map(tab => (
              (tab !== 'nexus' || isSuperAdmin) && (
                <button 
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${activeTab === tab ? 'bg-orange-600 text-white shadow-lg shadow-orange-900/20' : 'text-gray-500 hover:text-white'}`}
                >
                  {tab}
                </button>
              )
            ))}
          </div>
        </header>

        {/* Tab Logic */}
        <div className="bg-white/5 border border-white/10 rounded-[2.5rem] overflow-hidden backdrop-blur-xl">
          {activeTab === 'inventory' && (
            <div className="p-0">
               <div className="flex justify-between items-center px-8 py-6 border-b border-white/5">
                 <h3 className="text-xl font-black text-white italic uppercase futuristic-font">Asset Registry</h3>
                 {hasPermission('inventory_edit') && (
                   <button onClick={() => { setEditingProduct(null); setIsModalOpen(true); }} className="bg-orange-600 text-white px-6 py-2 rounded-xl text-[10px] font-black uppercase">Inject Asset</button>
                 )}
               </div>
               <div className="overflow-x-auto">
                 <table className="w-full text-left">
                   <thead>
                     <tr className="text-[10px] font-black uppercase text-gray-400 border-b border-white/5">
                       <th className="px-8 py-4">Node</th>
                       <th className="px-8 py-4">Category</th>
                       <th className="px-8 py-4">Price</th>
                       <th className="px-8 py-4">Stock</th>
                       <th className="px-8 py-4 text-right">Ops</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-white/5">
                     {products.map(p => (
                       <tr key={p.id} className="text-white hover:bg-white/5 transition-colors group">
                         <td className="px-8 py-6 flex items-center gap-4">
                           <img src={p.images[0]} className="w-10 h-10 rounded-xl object-cover border border-white/10" />
                           <span className="text-xs font-bold uppercase">{p.name}</span>
                         </td>
                         <td className="px-8 py-6 text-xs text-gray-500 uppercase">{p.category}</td>
                         <td className="px-8 py-6 font-mono text-orange-500">{BDT_SYMBOL}{p.price}</td>
                         <td className="px-8 py-6 font-mono">{p.stock}</td>
                         <td className="px-8 py-6 text-right space-x-2">
                           {hasPermission('inventory_edit') && (
                             <button onClick={() => { setEditingProduct(p); setIsModalOpen(true); }} className="text-blue-500 hover:text-white transition-colors"><i className="fas fa-edit"></i></button>
                           )}
                           {hasPermission('inventory_delete') && (
                             <button onClick={() => onDeleteProduct(p.id)} className="text-red-500 hover:text-white transition-colors"><i className="fas fa-trash"></i></button>
                           )}
                         </td>
                       </tr>
                     ))}
                   </tbody>
                 </table>
               </div>
            </div>
          )}

          {activeTab === 'nexus' && isSuperAdmin && (
            <div className="p-0">
              <div className="flex justify-between items-center px-8 py-6 border-b border-white/5">
                <h3 className="text-xl font-black text-white italic uppercase futuristic-font tracking-tighter">Sub-Admin Protocol Registry</h3>
                <button onClick={() => setIsSubAdminModalOpen(true)} className="bg-blue-600 text-white px-6 py-2 rounded-xl text-[10px] font-black uppercase">Register Sub-Admin</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                   <thead>
                     <tr className="text-[10px] font-black uppercase text-gray-400 border-b border-white/5">
                       <th className="px-8 py-4">Admin Identity</th>
                       <th className="px-8 py-4">Login ID</th>
                       <th className="px-8 py-4">Power Matrix</th>
                       <th className="px-8 py-4 text-right">Ops</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-white/5">
                     {admins.filter(a => a.id !== 'mafikul').map(a => (
                       <tr key={a.id} className="text-white hover:bg-white/5 transition-colors">
                         <td className="px-8 py-6">
                           <div className="flex items-center gap-3">
                             <div className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-500 flex items-center justify-center"><i className="fas fa-user-shield"></i></div>
                             <span className="text-xs font-bold uppercase">{a.name}</span>
                           </div>
                         </td>
                         <td className="px-8 py-6 text-xs font-mono text-gray-400">{a.id}</td>
                         <td className="px-8 py-6 flex flex-wrap gap-2">
                           {a.permissions?.map(p => (
                             <span key={p} className="px-2 py-0.5 bg-orange-600/10 border border-orange-500/20 text-[8px] font-black uppercase text-orange-500 rounded">
                               {p.replace('_', ' ')}
                             </span>
                           ))}
                         </td>
                         <td className="px-8 py-6 text-right">
                           <button onClick={() => onUpdateAdmins(admins.filter(admin => admin.id !== a.id))} className="text-red-500 hover:text-white transition-colors text-xs uppercase font-black">Revoke Access</button>
                         </td>
                       </tr>
                     ))}
                   </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
             <div className="p-8 text-center">
                {!hasPermission('orders_manage') ? (
                  <p className="text-red-500 uppercase font-black text-xs">Access Restricted: Insufficient Clearance</p>
                ) : (
                  <div className="space-y-4">
                     <p className="text-white text-xs font-bold uppercase">Logistics Operations Center Active</p>
                     {/* Simplified order display for brevity */}
                     <p className="text-gray-500 font-mono text-[10px] uppercase">Tracking {orders.length} Active Nodes...</p>
                  </div>
                )}
             </div>
          )}
          
          {activeTab === 'analytics' && (
            <div className="p-20 text-center">
              {!hasPermission('analytics_view') ? (
                  <p className="text-red-500 uppercase font-black text-xs">Security Protocol: Financial Data Masked</p>
              ) : (
                <>
                  <div className="w-20 h-20 border-4 border-orange-600 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
                  <h3 className="text-white font-black uppercase futuristic-font">Neural Analytics Online</h3>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Product Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsModalOpen(false)} className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }} 
              className="relative w-full max-w-xl bg-slate-900 border border-white/10 rounded-[2.5rem] p-8 md:p-10 shadow-[0_0_50px_rgba(255,95,0,0.1)]"
            >
              <h3 className="text-2xl font-black italic futuristic-font text-white uppercase mb-8">{editingProduct ? 'Modify' : 'Inject'} <span className="text-orange-600">Asset</span></h3>
              
              <form onSubmit={handleProductSubmit} className="space-y-5">
                {/* Image Upload Area */}
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">Visual Identification (Image)</label>
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="relative group cursor-pointer h-32 border-2 border-dashed border-white/10 rounded-2xl flex items-center justify-center overflow-hidden hover:border-orange-500 transition-all bg-white/5"
                  >
                    {formData.image ? (
                      <>
                        <img src={formData.image} alt="Preview" className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity" />
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                           <i className="fas fa-sync text-white text-xl mb-1 group-hover:rotate-180 transition-transform duration-500"></i>
                           <span className="text-[8px] font-black text-white uppercase">Replace Identity</span>
                        </div>
                      </>
                    ) : (
                      <div className="text-center">
                        <i className="fas fa-cloud-upload-alt text-2xl text-gray-600 group-hover:text-orange-500 mb-2"></i>
                        <p className="text-[10px] text-gray-600 font-bold uppercase">Upload From Node</p>
                      </div>
                    )}
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      className="hidden" 
                      accept="image/*" 
                      onChange={handleFileChange} 
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-2">Name (EN)</label>
                    <input required placeholder="Asset Label" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-orange-500" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-2">Name (BN)</label>
                    <input required placeholder="বাংলা লেবেল" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-orange-500" value={formData.nameBn} onChange={e => setFormData({...formData, nameBn: e.target.value})} />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-2">Price (BDT)</label>
                    <input required type="number" placeholder="Value" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-orange-500" value={formData.price} onChange={e => setFormData({...formData, price: Number(e.target.value)})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-2">Stock Level</label>
                    <input required type="number" placeholder="Units" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-orange-500" value={formData.stock} onChange={e => setFormData({...formData, stock: Number(e.target.value)})} />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-2">Category</label>
                  <select 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-orange-500 appearance-none"
                    value={formData.category}
                    onChange={e => setFormData({...formData, category: e.target.value as Category})}
                  >
                    {CATEGORIES.map(cat => (
                      <option key={cat} value={cat} className="bg-slate-900">{cat}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 ml-2">Functional Description</label>
                   <textarea 
                    required 
                    placeholder="Enter technical specifications..." 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-orange-500 h-24 resize-none" 
                    value={formData.description} 
                    onChange={e => setFormData({...formData, description: e.target.value})} 
                   />
                </div>

                <button type="submit" className="w-full py-4 bg-orange-600 text-white rounded-xl font-black uppercase text-xs shadow-lg shadow-orange-900/20 hover:scale-[1.02] active:scale-95 transition-all mt-4">
                  Commit Protocol
                </button>
              </form>
            </motion.div>
          </div>
        )}

        {/* Sub-Admin Modal */}
        {isSubAdminModalOpen && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsSubAdminModalOpen(false)} className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative w-full max-w-xl bg-slate-900 border border-white/10 rounded-[2.5rem] p-10">
              <h3 className="text-2xl font-black italic futuristic-font text-white uppercase mb-8">Register <span className="text-blue-500">Sub-Admin</span></h3>
              <form onSubmit={handleCreateSubAdmin} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <input required placeholder="Full Name" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none" value={subAdminForm.name} onChange={e => setSubAdminForm({...subAdminForm, name: e.target.value})} />
                  <input required placeholder="Login ID" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none" value={subAdminForm.id} onChange={e => setSubAdminForm({...subAdminForm, id: e.target.value})} />
                </div>
                <input required type="password" placeholder="Access Key" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none" value={subAdminForm.password} onChange={e => setSubAdminForm({...subAdminForm, password: e.target.value})} />
                
                <div className="space-y-3">
                  <p className="text-[10px] font-black uppercase text-gray-500 tracking-widest">Assign Operational Clearances</p>
                  <div className="grid grid-cols-2 gap-3">
                    {(['inventory_edit', 'inventory_delete', 'orders_manage', 'analytics_view'] as AdminPermission[]).map(perm => (
                      <button 
                        key={perm} 
                        type="button"
                        onClick={() => togglePermission(perm)}
                        className={`px-4 py-3 rounded-xl text-[9px] font-black uppercase tracking-widest border transition-all ${subAdminForm.permissions.includes(perm) ? 'bg-orange-600 border-orange-500 text-white' : 'bg-white/5 border-white/10 text-gray-400'}`}
                      >
                        {perm.replace('_', ' ')}
                      </button>
                    ))}
                  </div>
                </div>

                <button type="submit" className="w-full py-4 bg-blue-600 text-white rounded-xl font-black uppercase text-xs">Finalize Registry</button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminPanel;
