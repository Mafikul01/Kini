
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { motion, AnimatePresence } from 'framer-motion';
import { Product } from '../types';

interface AIAssistantProps {
  products: Product[];
  language: 'en' | 'bn';
}

const AIAssistant: React.FC<AIAssistantProps> = ({ products, language }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', text: string }[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: `
          You are "AmarShop AI", a high-tech assistant. 
          Context: E-commerce in Bangladesh. 
          User Language: ${language === 'bn' ? 'Bengali' : 'English'}.
          Query: ${userMsg}
          Available Products: ${JSON.stringify(products.map(p => ({ name: p.name, price: p.price, id: p.id })))}
          Goal: Be futuristic, helpful, and concise. Use markdown for lists if needed.
        `,
        config: {
          thinkingConfig: { thinkingBudget: 500 }
        }
      });

      setMessages(prev => [...prev, { role: 'ai', text: response.text || 'Protocol anomaly detected. Please re-input.' }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'ai', text: 'Connection lost in the neural void. Try again?' }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 50 }}
            className="w-[320px] sm:w-[360px] h-[500px] bg-slate-950/90 backdrop-blur-xl rounded-[2.5rem] shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/10 flex flex-col overflow-hidden mb-6"
          >
            <div className="bg-orange-600/10 p-5 text-white flex justify-between items-center border-b border-white/5">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-orange-600 rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(255,95,0,0.3)]">
                  <i className="fas fa-robot text-lg"></i>
                </div>
                <div>
                  <p className="font-black futuristic-font tracking-widest text-xs uppercase">AmarShop AI <span className="text-orange-600 text-[9px] ml-1">Pro</span></p>
                  <p className="text-[9px] text-gray-400 flex items-center gap-1">
                    <span className="w-1 h-1 bg-green-500 rounded-full animate-pulse"></span>
                    Gemini 3 Pro
                  </p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:bg-white/5 w-8 h-8 rounded-full flex items-center justify-center transition-all">
                <i className="fas fa-chevron-down opacity-50 text-xs"></i>
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
              {messages.length === 0 && (
                <div className="text-center py-12 space-y-4">
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}>
                    <i className="fas fa-atom text-4xl text-orange-600/20"></i>
                  </motion.div>
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest leading-loose">
                    Neural interface synced.<br/>Ready to assist.
                  </p>
                </div>
              )}
              {messages.map((m, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: m.role === 'user' ? 10 : -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={i} 
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[90%] px-4 py-2 rounded-2xl text-xs leading-relaxed ${m.role === 'user' ? 'bg-orange-600 text-white rounded-tr-none shadow-lg shadow-orange-900/10 font-bold' : 'bg-white/5 text-gray-200 border border-white/10 rounded-tl-none'}`}>
                    {m.text}
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white/5 px-4 py-2 rounded-2xl border border-white/10 flex gap-1.5">
                    <span className="w-1.5 h-1.5 bg-orange-600 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-orange-600 rounded-full animate-bounce delay-75"></span>
                    <span className="w-1.5 h-1.5 bg-orange-600 rounded-full animate-bounce delay-150"></span>
                  </div>
                </div>
              )}
            </div>

            <form onSubmit={handleSend} className="p-3 bg-black/20 border-t border-white/5 flex gap-2">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask Assistant..."
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs text-white outline-none focus:ring-1 focus:ring-orange-600 transition-all"
              />
              <button className="w-10 h-10 bg-orange-600 text-white rounded-xl flex items-center justify-center hover:bg-orange-500 transition-all shadow-lg shadow-orange-900/10">
                <i className="fas fa-bolt text-sm"></i>
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button 
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-orange-600 text-white rounded-2xl shadow-[0_0_30px_rgba(255,95,0,0.5)] flex items-center justify-center relative overflow-hidden group"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <i className={`fas ${isOpen ? 'fa-times' : 'fa-brain'} text-xl`}></i>
      </motion.button>
    </div>
  );
};

export default AIAssistant;
