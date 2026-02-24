
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { User } from '../types';

interface NavbarProps {
  cartCount: number;
  user: User | null;
  onSearch: (query: string) => void;
  onLogout: () => void;
  language: 'en' | 'bn';
  setLanguage: (lang: 'en' | 'bn') => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ 
  cartCount, 
  user, 
  onSearch, 
  onLogout, 
  language, 
  setLanguage,
  theme,
  toggleTheme
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 20);
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
        setIsMobileSearchOpen(false);
      } else {
        setIsVisible(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery);
      setIsMobileSearchOpen(false);
      navigate('/');
    }
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-[100] px-4 pt-3 pointer-events-none">
      <motion.nav 
        initial={false}
        animate={{ 
          y: isVisible ? 0 : -120,
          backgroundColor: isScrolled 
            ? (theme === 'dark' ? 'rgba(15, 23, 42, 0.98)' : 'rgba(255, 255, 255, 0.98)') 
            : (theme === 'dark' ? 'rgba(15, 23, 42, 0.7)' : 'rgba(255, 255, 255, 0.7)'),
        }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className={`pointer-events-auto max-w-7xl mx-auto h-14 rounded-[2rem] transition-all duration-300 backdrop-blur-2xl border border-orange-500/30 shadow-lg ${isScrolled ? 'shadow-[0_0_20px_rgba(255,95,0,0.15)]' : 'shadow-none'}`}
      >
        <div className="px-4 md:px-10 flex items-center justify-between gap-4 md:gap-6 h-full">
          {/* Logo Section */}
          <Link to="/" className="flex items-center gap-2 group shrink-0 h-10">
            <div className="bg-orange-600 text-white w-9 h-9 md:w-10 md:h-10 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-900/20 group-hover:rotate-12 transition-transform shrink-0">
              <i className="fas fa-shopping-bag text-lg"></i>
            </div>
            <span className="hidden sm:block text-xl md:text-2xl font-black futuristic-font italic tracking-widest text-slate-900 dark:text-white leading-none whitespace-nowrap">
              AMAR<span className="text-orange-600">SHOP</span>
            </span>
          </Link>

          {/* Search Bar - Desktop and Mobile Logic */}
          <div className="flex-1 max-w-xl hidden lg:block h-10">
            <form onSubmit={handleSearchSubmit} className="relative flex items-center w-full h-full">
              <div className="absolute left-4 flex items-center h-full pointer-events-none text-slate-400">
                <i className="fas fa-search text-xs opacity-50"></i>
              </div>
              <input
                type="text"
                className="w-full h-10 pl-11 pr-12 bg-slate-200/50 dark:bg-white/5 border border-transparent focus:border-orange-500/40 rounded-2xl text-xs outline-none transition-all placeholder:text-slate-500 dark:text-white font-medium"
                placeholder={language === 'en' ? "Search for products..." : "পণ্য খুঁজুন..."}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <div className="absolute right-1.5 flex items-center h-full">
                <button 
                  type="submit" 
                  className="w-8 h-8 bg-orange-600 text-white rounded-xl flex items-center justify-center hover:bg-orange-500 transition-colors shadow-lg shadow-orange-900/10"
                >
                  <i className="fas fa-arrow-right text-[10px]"></i>
                </button>
              </div>
            </form>
          </div>

          {/* Search Icon for Mobile */}
          <div className="lg:hidden flex items-center">
             <button 
              onClick={() => setIsMobileSearchOpen(!isMobileSearchOpen)}
              className={`w-9 h-9 rounded-2xl flex items-center justify-center transition-all ${isMobileSearchOpen ? 'bg-orange-600 text-white' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-white/5'}`}
             >
               <i className={`fas ${isMobileSearchOpen ? 'fa-times' : 'fa-search'} text-sm`}></i>
             </button>
          </div>

          {/* Actions Section */}
          <div className="flex items-center gap-1 md:gap-4 h-10">
            <button 
              onClick={toggleTheme}
              className="w-9 h-9 md:w-10 md:h-10 rounded-2xl flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-white/5 transition-all"
            >
              <i className={`fas ${theme === 'light' ? 'fa-moon text-lg' : 'fa-sun text-lg text-orange-500'}`}></i>
            </button>

            <button 
              onClick={() => setLanguage(language === 'en' ? 'bn' : 'en')}
              className="hidden md:flex items-center justify-center w-10 h-10 rounded-2xl text-xs font-black futuristic-font border border-slate-200 dark:border-white/10 hover:border-orange-500 transition-colors dark:text-white"
            >
              {language === 'en' ? 'BN' : 'EN'}
            </button>

            <Link to="/cart" className="relative group w-9 h-9 md:w-10 md:h-10 flex items-center justify-center">
              <div className="w-full h-full rounded-2xl flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-white/5 transition-all">
                <i className="fas fa-shopping-cart text-lg"></i>
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-orange-600 text-white text-[9px] font-black min-w-[18px] h-4 px-1 rounded-lg flex items-center justify-center shadow-lg shadow-orange-900/40 animate-pulse">
                    {cartCount}
                  </span>
                )}
              </div>
            </Link>
            
            {user ? (
              <div className="relative group flex items-center h-10">
                <Link to="/profile" className="flex items-center p-1 rounded-2xl hover:bg-slate-200 dark:hover:bg-white/5 transition-all">
                  <div className="w-9 h-9 md:w-10 md:h-10 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-900/20">
                    <i className="fas fa-user text-sm md:text-lg"></i>
                  </div>
                </Link>
              </div>
            ) : (
              <Link to="/login" className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-3 md:px-6 h-9 md:h-10 flex items-center rounded-2xl font-black text-[9px] md:text-[11px] hover:bg-orange-600 dark:hover:bg-orange-600 hover:text-white transition-all shadow-xl shadow-black/10 active:scale-95 uppercase tracking-widest leading-none">
                {language === 'en' ? 'LOGIN' : 'লগইন'}
              </Link>
            )}

            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden w-9 h-9 rounded-2xl flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-white/5"
            >
              <i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'} text-sm`}></i>
            </button>
          </div>
        </div>

        {/* Mobile Search Overlay */}
        <AnimatePresence>
          {isMobileSearchOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="absolute top-[calc(100%+8px)] left-0 right-0 overflow-hidden"
            >
              <div className="bg-white dark:bg-slate-900 border border-orange-500/20 rounded-[2rem] p-3 shadow-2xl mx-4">
                <form onSubmit={handleSearchSubmit} className="relative flex items-center w-full h-11">
                  <input
                    autoFocus
                    type="text"
                    className="w-full h-full pl-5 pr-12 bg-slate-100 dark:bg-white/5 border border-transparent focus:border-orange-500 rounded-2xl text-xs outline-none transition-all placeholder:text-slate-500 dark:text-white font-medium"
                    placeholder={language === 'en' ? "Quick product search..." : "পণ্য সার্চ করুন..."}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <div className="absolute right-1.5 flex items-center h-full">
                    <button 
                      type="submit" 
                      className="w-9 h-9 bg-orange-600 text-white rounded-xl flex items-center justify-center"
                    >
                      <i className="fas fa-search text-xs"></i>
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mt-4 pointer-events-auto lg:hidden"
          >
            <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-orange-500/20 shadow-2xl p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="bg-slate-50 dark:bg-white/5 p-4 rounded-2xl text-center">
                  <i className="fas fa-home block text-orange-600 mb-2 text-xl"></i>
                  <span className="text-xs font-bold uppercase dark:text-white">Home</span>
                </Link>
                <Link to="/wishlist" onClick={() => setIsMobileMenuOpen(false)} className="bg-slate-50 dark:bg-white/5 p-4 rounded-2xl text-center">
                  <i className="fas fa-heart block text-red-500 mb-2 text-xl"></i>
                  <span className="text-xs font-bold uppercase dark:text-white">Wishlist</span>
                </Link>
                <Link to="/orders" onClick={() => setIsMobileMenuOpen(false)} className="bg-slate-50 dark:bg-white/5 p-4 rounded-2xl text-center">
                  <i className="fas fa-history block text-blue-500 mb-2 text-xl"></i>
                  <span className="text-xs font-bold uppercase dark:text-white">Orders</span>
                </Link>
                <Link to="/ai-lab" onClick={() => setIsMobileMenuOpen(false)} className="bg-slate-50 dark:bg-white/5 p-4 rounded-2xl text-center">
                  <i className="fas fa-brain block text-purple-500 mb-2 text-xl"></i>
                  <span className="text-xs font-bold uppercase dark:text-white">AI Lab</span>
                </Link>
              </div>
              {user && (
                <button onClick={() => { onLogout(); setIsMobileMenuOpen(false); }} className="w-full py-4 bg-red-500/10 text-red-500 rounded-2xl text-xs font-black uppercase tracking-widest">
                  Logout
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;
