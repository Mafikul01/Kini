
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Cart from './pages/Cart';
import ProductDetails from './pages/ProductDetails';
import Wishlist from './pages/Wishlist';
import Profile from './pages/Profile';
import Orders from './pages/Orders';
import AdminPanel from './pages/AdminPanel';
import AILab from './pages/AILab';
import AIAssistant from './components/AIAssistant';
import { Product, CartItem, User, Category, Order, AdminPermission } from './types';
import { SAMPLE_PRODUCTS } from './constants';
import { GoogleGenAI } from '@google/genai';

// Database Key Constants
const DB_KEYS = {
  PRODUCTS: 'amarshop_products_v1',
  USER: 'amarshop_user_v1',
  CART: 'amarshop_cart_v1',
  WISHLIST: 'amarshop_wishlist_v1',
  ORDERS: 'amarshop_orders_v1',
  ADMINS: 'amarshop_admins_v1',
  THEME: 'amarshop_theme_v1'
};

// Mafikul - The Super Admin
const SUPER_ADMIN: User = {
  id: 'mafikul',
  name: 'Mafikul',
  email: 'mafikul@amarshop.ai',
  role: 'admin',
  password: 'superadmin123',
  permissions: ['inventory_edit', 'inventory_delete', 'orders_manage', 'analytics_view']
};

const LoginScreen = ({ setUser, admins }: { setUser: (u: User) => void, admins: User[] }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [adminId, setAdminId] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('protocol') === 'admin') {
      setIsAdminMode(true);
    }
  }, [location]);

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const found = admins.find(a => a.id === adminId && a.password === adminPass);
    if (found) {
      setUser(found);
      localStorage.setItem(DB_KEYS.USER, JSON.stringify(found));
      navigate('/admin-portal');
    } else {
      setError('Invalid Credentials. Access Denied.');
    }
  };

  const handleGuestLogin = () => {
    const d: User = { 
      id: 'guest-' + Date.now(), 
      name: 'Guest User', 
      email: 'guest@example.com', 
      role: 'user' 
    };
    setUser(d); 
    localStorage.setItem(DB_KEYS.USER, JSON.stringify(d));
    navigate('/');
  };

  return (
    <div className="max-w-md mx-auto my-32 p-10 bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl border border-gray-100 dark:border-white/5 transition-all duration-500">
      <h2 className="text-3xl font-black futuristic-font mb-8 italic text-center uppercase tracking-tighter text-slate-900 dark:text-white">
        {isAdminMode ? 'System' : 'Welcome'} <span className="text-orange-600">{isAdminMode ? 'Access' : 'Back'}</span>
      </h2>
      
      <div className="space-y-8">
        {!isAdminMode ? (
          <div className="space-y-6">
            <p className="text-xs text-slate-500 dark:text-slate-400 text-center leading-relaxed font-medium">
              Join the future of e-commerce in Bangladesh. Log in to your personal shopping node.
            </p>
            <button 
              onClick={handleGuestLogin} 
              className="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-orange-600 dark:hover:bg-orange-600 hover:text-white transition-all shadow-xl shadow-black/10 active:scale-95"
            >
              Enter as Consumer
            </button>
          </div>
        ) : (
          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div className="flex justify-between items-center mb-2">
               <p className="text-[10px] font-black text-orange-600 uppercase tracking-widest">Administrator Portal</p>
               <button 
                type="button"
                onClick={() => {
                  setIsAdminMode(false);
                  navigate('/login');
                }}
                className="text-[10px] font-black text-slate-400 hover:text-slate-900 dark:hover:text-white uppercase"
               >
                 Back
               </button>
            </div>
            <input 
              required
              type="text" 
              placeholder="Admin ID"
              className="w-full bg-slate-100 dark:bg-white/5 border border-transparent focus:border-orange-500 rounded-2xl px-5 py-4 text-sm font-bold outline-none transition-all dark:text-white"
              value={adminId}
              onChange={e => setAdminId(e.target.value)}
            />
            <input 
              required
              type="password" 
              placeholder="Security Key"
              className="w-full bg-slate-100 dark:bg-white/5 border border-transparent focus:border-orange-500 rounded-2xl px-5 py-4 text-sm font-bold outline-none transition-all dark:text-white"
              value={adminPass}
              onChange={e => setAdminPass(e.target.value)}
            />
            {error && <p className="text-red-500 text-[10px] font-black uppercase text-center">{error}</p>}
            <button type="submit" className="w-full bg-orange-600 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-orange-700 shadow-lg shadow-orange-900/20 transition-all active:scale-95">
              Authenticate Session
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchResults, setSearchResults] = useState<Product[] | null>(null);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [language, setLanguage] = useState<'en' | 'bn'>('en');
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [sortOrder, setSortOrder] = useState<string>('Newest Arrivals');
  const [admins, setAdmins] = useState<User[]>([SUPER_ADMIN]);

  // Initial Data Load (The Mock Database Sync)
  useEffect(() => {
    const loadFromDB = (key: string, fallback: any) => {
      const data = localStorage.getItem(key);
      try {
        return data ? JSON.parse(data) : fallback;
      } catch (e) {
        return fallback;
      }
    };

    setProducts(loadFromDB(DB_KEYS.PRODUCTS, SAMPLE_PRODUCTS));
    setCart(loadFromDB(DB_KEYS.CART, []));
    setUser(loadFromDB(DB_KEYS.USER, null));
    setWishlistIds(loadFromDB(DB_KEYS.WISHLIST, []));
    setOrders(loadFromDB(DB_KEYS.ORDERS, []));
    setAdmins(loadFromDB(DB_KEYS.ADMINS, [SUPER_ADMIN]));
    setTheme(loadFromDB(DB_KEYS.THEME, 'dark'));
  }, []);

  // Sync Persistence logic
  useEffect(() => {
    if (products.length > 0) localStorage.setItem(DB_KEYS.PRODUCTS, JSON.stringify(products));
    localStorage.setItem(DB_KEYS.CART, JSON.stringify(cart));
    localStorage.setItem(DB_KEYS.USER, JSON.stringify(user));
    localStorage.setItem(DB_KEYS.WISHLIST, JSON.stringify(wishlistIds));
    localStorage.setItem(DB_KEYS.ORDERS, JSON.stringify(orders));
    localStorage.setItem(DB_KEYS.ADMINS, JSON.stringify(admins));
    localStorage.setItem(DB_KEYS.THEME, theme);
    
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [products, cart, user, wishlistIds, orders, theme, admins]);

  // Filtering Logic
  useEffect(() => {
    let result = searchResults ? [...searchResults] : [...products];
    if (selectedCategory !== 'All') result = result.filter(p => p.category === selectedCategory);

    switch (sortOrder) {
      case 'Price: Low to High': result.sort((a, b) => a.price - b.price); break;
      case 'Price: High to Low': result.sort((a, b) => b.price - a.price); break;
      case 'Most Popular': result.sort((a, b) => (b.rating * b.reviews) - (a.rating * a.reviews)); break;
      default: result.sort((a, b) => b.id.localeCompare(a.id)); break;
    }
    setFilteredProducts(result);
  }, [selectedCategory, products, sortOrder, searchResults]);

  const handleAddToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const handleUpdateUser = (updatedUser: User) => {
    setUser(updatedUser);
    // Explicitly update LocalStorage for the user node
    localStorage.setItem(DB_KEYS.USER, JSON.stringify(updatedUser));
  };

  const handleToggleWishlist = (id: string) => {
    setWishlistIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const handleSearch = async (query: string) => {
    if (!query.trim()) { setSearchResults(null); return; }
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Respond ONLY with a JSON array of strings containing product IDs that match the user's intent: "${query}". Products: ${JSON.stringify(products.map(p => ({ id: p.id, name: p.name, category: p.category })))}`,
        config: { responseMimeType: 'application/json' }
      });
      const ids = JSON.parse(response.text || '[]');
      setSearchResults(products.filter(p => ids.includes(p.id)).map(p => ({ ...p, isAiEnhanced: true })));
    } catch (e) {
      setSearchResults(products.filter(p => p.name.toLowerCase().includes(query.toLowerCase())));
    }
  };

  const wishlistProducts = products.filter(p => wishlistIds.includes(p.id));

  return (
    <HashRouter>
      <div className={`min-h-screen flex flex-col transition-colors duration-500 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 ${language === 'bn' ? 'bn-font' : ''}`}>
        <Navbar 
          cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)} 
          user={user} 
          onSearch={handleSearch}
          onLogout={() => { setUser(null); localStorage.removeItem(DB_KEYS.USER); }}
          language={language}
          setLanguage={setLanguage}
          theme={theme}
          toggleTheme={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        />
        
        <main className="flex-grow pt-20">
          <Routes>
            <Route path="/" element={<Home products={filteredProducts} onAddToCart={handleAddToCart} onToggleWishlist={handleToggleWishlist} wishlistIds={wishlistIds} language={language} selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} sortOrder={sortOrder} setSortOrder={setSortOrder} />} />
            <Route path="/cart" element={<Cart cartItems={cart} onUpdateQuantity={(id, d) => setCart(prev => prev.map(i => i.id === id ? { ...i, quantity: Math.max(1, i.quantity + d) } : i))} onRemove={id => setCart(cart.filter(i => i.id !== id))} language={language} />} />
            <Route path="/wishlist" element={<Wishlist wishlist={wishlistProducts} onRemove={handleToggleWishlist} onAddToCart={handleAddToCart} language={language} />} />
            <Route path="/product/:id" element={<ProductDetails products={products} searchResults={searchResults} onAddToCart={handleAddToCart} onToggleWishlist={handleToggleWishlist} isWishlisted={id => wishlistIds.includes(id)} language={language} />} />
            <Route path="/profile" element={<Profile user={user} orders={orders} language={language} onUpdateUser={handleUpdateUser} />} />
            <Route path="/orders" element={<Orders orders={orders} language={language} />} />
            <Route path="/admin-portal" element={<AdminPanel products={products} orders={orders} user={user} admins={admins} onUpdateAdmins={setAdmins} onUpdateProduct={p => setProducts(prev => prev.map(old => old.id === p.id ? p : old))} onDeleteProduct={id => setProducts(products.filter(p => p.id !== id))} onAddProduct={p => setProducts([p, ...products])} onUpdateOrderStatus={(id, s) => setOrders(prev => prev.map(o => o.id === id ? { ...o, status: s } : o))} />} />
            <Route path="/ai-lab" element={<AILab />} />
            <Route path="/login" element={<LoginScreen setUser={setUser} admins={admins} />} />
            <Route path="*" element={<Home products={filteredProducts} onAddToCart={handleAddToCart} onToggleWishlist={handleToggleWishlist} wishlistIds={wishlistIds} language={language} selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} sortOrder={sortOrder} setSortOrder={setSortOrder} />} />
          </Routes>
        </main>

        <Footer language={language} />
        <AIAssistant products={products} language={language} />
      </div>
    </HashRouter>
  );
};

export default App;
