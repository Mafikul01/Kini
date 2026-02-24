
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

interface FooterProps {
  language: 'en' | 'bn';
}

const Footer: React.FC<FooterProps> = ({ language }) => {
  const navigate = useNavigate();
  const [tapCount, setTapCount] = useState(0);

  // Reset tap count after 2 seconds of inactivity
  useEffect(() => {
    if (tapCount > 0) {
      const timer = setTimeout(() => setTapCount(0), 2000);
      return () => clearTimeout(timer);
    }
  }, [tapCount]);

  const handleSecretTap = () => {
    const newCount = tapCount + 1;
    if (newCount === 3) {
      setTapCount(0);
      // Navigate with a query parameter to trigger admin mode
      navigate('/login?protocol=admin');
    } else {
      setTapCount(newCount);
    }
  };

  return (
    <footer className="bg-slate-900 dark:bg-black text-slate-400 py-20 px-4 border-t border-white/5 relative overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-600/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
      
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand Identity */}
          <div className="space-y-8">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="bg-orange-600 text-white w-10 h-10 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-900/20 group-hover:rotate-12 transition-transform">
                <i className="fas fa-shopping-bag text-xl"></i>
              </div>
              <span className="text-2xl font-black futuristic-font italic tracking-widest text-white">
                AMAR<span className="text-orange-600">SHOP</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed max-w-xs font-medium">
              {language === 'en' 
                ? 'Defining the next generation of e-commerce in Bangladesh. Secure, fast, and futuristic.' 
                : 'বাংলাদেশে ই-কমার্সের পরবর্তী প্রজন্মের সংজ্ঞায়ন। নিরাপদ, দ্রুত এবং আধুনিক।'}
            </p>
            <div className="flex gap-4">
              {['facebook', 'twitter', 'instagram', 'linkedin'].map(social => (
                <a key={social} href="#" className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center hover:bg-orange-600 hover:text-white transition-all">
                  <i className={`fab fa-${social}`}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Nodes */}
          <div>
            <h4 className="text-white font-black futuristic-font italic uppercase tracking-widest mb-8 text-sm">Navigation Nodes</h4>
            <ul className="space-y-4 text-sm font-bold">
              <li><Link to="/" className="hover:text-orange-500 transition-colors uppercase tracking-tighter">Inventory Root</Link></li>
              <li><Link to="/cart" className="hover:text-orange-500 transition-colors uppercase tracking-tighter">Basket Interface</Link></li>
              <li><Link to="/wishlist" className="hover:text-orange-500 transition-colors uppercase tracking-tighter">Curation Node</Link></li>
              <li><Link to="/profile" className="hover:text-orange-500 transition-colors uppercase tracking-tighter">Identity Module</Link></li>
            </ul>
          </div>

          {/* Support Channels */}
          <div>
            <h4 className="text-white font-black futuristic-font italic uppercase tracking-widest mb-8 text-sm">Support Channels</h4>
            <ul className="space-y-4 text-sm font-bold">
              <li><a href="#" className="hover:text-orange-500 transition-colors uppercase tracking-tighter">Terms of Service</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors uppercase tracking-tighter">Privacy Protocol</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors uppercase tracking-tighter">Logistics Tracking</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors uppercase tracking-tighter">Help Center</a></li>
            </ul>
          </div>

          {/* Newsletter / Contact */}
          <div>
            <h4 className="text-white font-black futuristic-font italic uppercase tracking-widest mb-8 text-sm">Nexus Sync</h4>
            <p className="text-xs mb-6 font-medium">Get the latest firmware updates and product drops in your inbox.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Enter email address" 
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-xs outline-none focus:border-orange-500 transition-all text-white font-bold"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-orange-600 text-white px-4 rounded-xl flex items-center justify-center hover:bg-orange-500 transition-colors shadow-lg shadow-orange-900/10">
                <i className="fas fa-paper-plane text-[10px]"></i>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] font-black uppercase tracking-[0.3em]">
            &copy; 2024 AmarShop. All Rights Reserved. Dev by Nexus.
          </p>
          
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-4 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all cursor-crosshair">
              <i className="fab fa-cc-visa text-2xl"></i>
              <i className="fab fa-cc-mastercard text-2xl"></i>
              <i className="fab fa-cc-paypal text-2xl"></i>
            </div>
            
            {/* Secret Admin Trigger */}
            <button 
              onClick={handleSecretTap}
              className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-700 hover:text-orange-600/50 transition-colors select-none"
              title="System Diagnostic Info"
            >
              Nexus Node: <span className="text-green-500/50">Active</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
