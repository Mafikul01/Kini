
import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { motion, AnimatePresence } from 'framer-motion';

const AILab: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'image' | 'video'>('image');
  const [loading, setLoading] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [imageSize, setImageSize] = useState<'1K' | '2K' | '4K'>('1K');
  const [generatedContent, setGeneratedContent] = useState<string | null>(null);
  const [uploadBase64, setUploadBase64] = useState<string | null>(null);
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '9:16' | '1:1'>('1:1');
  const [statusMessage, setStatusMessage] = useState('');
  const [hasApiKey, setHasApiKey] = useState(true);

  useEffect(() => {
    const verifyKey = async () => {
      // @ts-ignore
      if (typeof window.aistudio !== 'undefined') {
        // @ts-ignore
        const selected = await window.aistudio.hasSelectedApiKey();
        setHasApiKey(selected);
      }
    };
    verifyKey();
  }, []);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadBase64(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleKeySelection = async () => {
    // @ts-ignore
    if (typeof window.aistudio !== 'undefined') {
      // @ts-ignore
      await window.aistudio.openSelectKey();
      setHasApiKey(true);
    }
  };

  const generateImage = async () => {
    if (!prompt) return alert('Enter a prompt');
    setLoading(true);
    setStatusMessage('Consulting the neural networks...');
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-image-preview',
        contents: { parts: [{ text: prompt }] },
        config: {
          imageConfig: {
            aspectRatio: aspectRatio === '1:1' ? '1:1' : aspectRatio,
            imageSize: imageSize
          }
        }
      });

      for (const part of response.candidates?.[0]?.content.parts || []) {
        if (part.inlineData) {
          setGeneratedContent(`data:image/png;base64,${part.inlineData.data}`);
          break;
        }
      }
    } catch (err: any) {
      if (err?.message?.includes("Requested entity was not found")) {
        setHasApiKey(false);
      }
      console.error(err);
      alert('Error generating image. Ensure you have a valid paid project key.');
    } finally {
      setLoading(false);
      setStatusMessage('');
    }
  };

  const generateVideo = async () => {
    if (!uploadBase64) return alert('Upload a starting photo');
    setLoading(true);
    setStatusMessage('Initiating Veo engine. This may take 1-2 minutes...');
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const base64Clean = uploadBase64.split(',')[1];
      
      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: prompt || 'Animate this photo with subtle cinematic movement',
        image: {
          imageBytes: base64Clean,
          mimeType: 'image/png',
        },
        config: {
          numberOfVideos: 1,
          resolution: '720p',
          aspectRatio: aspectRatio === '1:1' ? '16:9' : aspectRatio as any
        }
      });

      // Fix: Follow recommended 10s polling interval for video operations
      while (!operation.done) {
        setStatusMessage('AI is still dreaming... hanging in there!');
        await new Promise(resolve => setTimeout(resolve, 10000));
        operation = await ai.operations.getVideosOperation({ operation: operation });
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (downloadLink) {
        const videoResponse = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
        const blob = await videoResponse.blob();
        setGeneratedContent(URL.createObjectURL(blob));
      }
    } catch (err: any) {
      if (err?.message?.includes("Requested entity was not found")) {
        setHasApiKey(false);
      }
      console.error(err);
      alert('Error generating video.');
    } finally {
      setLoading(false);
      setStatusMessage('');
    }
  };

  if (!hasApiKey) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
        <div className="max-w-md w-full glass p-10 rounded-[2.5rem] border-white/10 bg-slate-900 text-center space-y-6">
          <i className="fas fa-key text-5xl text-orange-600 mb-4"></i>
          <h2 className="text-3xl font-black futuristic-font italic">Select <span className="text-orange-600">API Key</span></h2>
          <p className="text-gray-400 text-sm">To access advanced Gemini 3 and Veo models, you must use a paid Google Cloud project key.</p>
          <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noreferrer" className="block text-xs text-blue-500 hover:underline">Learn about Billing</a>
          <button 
            onClick={handleKeySelection}
            className="w-full py-4 bg-orange-600 text-white rounded-2xl font-bold hover:bg-orange-500 transition-all"
          >
            Connect Paid Project Key
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white pt-24 pb-20 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-7xl font-black italic futuristic-font mb-4 neon-text">
            AI <span className="text-orange-600">LAB</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Experience the future of creation. Design products or animate your ideas using world-class Gemini models.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Controls */}
          <div className="lg:col-span-4 space-y-8">
            <div className="flex bg-slate-900/50 p-1 rounded-2xl border border-white/5">
              <button 
                onClick={() => { setActiveTab('image'); setGeneratedContent(null); }}
                className={`flex-1 py-3 rounded-xl font-bold transition-all ${activeTab === 'image' ? 'bg-orange-600 text-white shadow-lg' : 'text-gray-500 hover:text-white'}`}
              >
                Image Gen
              </button>
              <button 
                onClick={() => { setActiveTab('video'); setGeneratedContent(null); }}
                className={`flex-1 py-3 rounded-xl font-bold transition-all ${activeTab === 'video' ? 'bg-orange-600 text-white shadow-lg' : 'text-gray-500 hover:text-white'}`}
              >
                Video Gen
              </button>
            </div>

            <div className="glass p-6 rounded-3xl space-y-6 bg-white/5 border-white/10">
              {activeTab === 'video' && (
                <div className="space-y-3">
                  <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">Source Frame</label>
                  <div className="relative h-40 border-2 border-dashed border-white/20 rounded-2xl flex items-center justify-center hover:border-orange-500 transition-colors group cursor-pointer overflow-hidden">
                    {uploadBase64 ? (
                      <img src={uploadBase64} className="w-full h-full object-cover" />
                    ) : (
                      <div className="text-center">
                        <i className="fas fa-cloud-upload-alt text-3xl mb-2 text-gray-500 group-hover:text-orange-500"></i>
                        <p className="text-xs text-gray-500">Upload Base Image</p>
                      </div>
                    )}
                    <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={handleFileUpload} accept="image/*" />
                  </div>
                </div>
              )}

              <div className="space-y-3">
                <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">Prompt</label>
                <textarea 
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder={activeTab === 'image' ? "Describe the image you want..." : "How should it move?"}
                  className="w-full bg-slate-900 border border-white/10 rounded-2xl p-4 text-sm focus:ring-2 focus:ring-orange-500 outline-none h-32"
                />
              </div>

              {activeTab === 'image' && (
                <div className="space-y-3">
                  <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">Resolution</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['1K', '2K', '4K'].map(size => (
                      <button 
                        key={size}
                        onClick={() => setImageSize(size as any)}
                        className={`py-2 rounded-xl text-xs font-bold transition-all border ${imageSize === size ? 'bg-orange-600 border-orange-500' : 'bg-transparent border-white/10 text-gray-500'}`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-3">
                <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">Aspect Ratio</label>
                <div className="grid grid-cols-3 gap-2">
                  {['1:1', '16:9', '9:16'].map(ratio => (
                    <button 
                      key={ratio}
                      onClick={() => setAspectRatio(ratio as any)}
                      className={`py-2 rounded-xl text-xs font-bold transition-all border ${aspectRatio === ratio ? 'bg-orange-600 border-orange-500' : 'bg-transparent border-white/10 text-gray-500'}`}
                    >
                      {ratio}
                    </button>
                  ))}
                </div>
              </div>

              <button 
                disabled={loading}
                onClick={activeTab === 'image' ? generateImage : generateVideo}
                className={`w-full h-14 rounded-2xl font-black text-lg transition-all flex items-center justify-center gap-3 ${loading ? 'bg-gray-800' : 'bg-orange-600 hover:bg-orange-500 hover:scale-[1.02] shadow-xl shadow-orange-900/20'}`}
              >
                {loading ? <i className="fas fa-spinner fa-spin"></i> : <i className={`fas ${activeTab === 'image' ? 'fa-magic' : 'fa-film'}`}></i>}
                {loading ? 'Generating...' : `Generate ${activeTab === 'image' ? 'Visual' : 'Motion'}`}
              </button>
            </div>
          </div>

          {/* Preview */}
          <div className="lg:col-span-8">
            <div className="relative aspect-video lg:aspect-square bg-slate-900 rounded-[2.5rem] border border-white/5 overflow-hidden shadow-2xl flex items-center justify-center group">
              <AnimatePresence mode="wait">
                {loading ? (
                  <motion.div 
                    key="loading"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="text-center px-10"
                  >
                    <div className="w-20 h-20 border-4 border-orange-600 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
                    <p className="text-orange-500 font-bold futuristic-font text-xl">{statusMessage}</p>
                  </motion.div>
                ) : generatedContent ? (
                  <motion.div 
                    key="result"
                    initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                    className="w-full h-full"
                  >
                    {activeTab === 'image' ? (
                      <img src={generatedContent} className="w-full h-full object-contain" />
                    ) : (
                      <video src={generatedContent} className="w-full h-full object-contain" controls autoPlay loop />
                    )}
                    <a 
                      href={generatedContent} 
                      download={`amarshop-ai-${Date.now()}`}
                      className="absolute bottom-6 right-6 w-12 h-12 bg-white text-black rounded-full flex items-center justify-center shadow-2xl hover:bg-orange-500 hover:text-white transition-all"
                    >
                      <i className="fas fa-download"></i>
                    </a>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="empty"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    className="text-center text-gray-700 max-w-xs"
                  >
                    <i className="fas fa-brain text-8xl mb-6 opacity-20"></i>
                    <p className="font-bold uppercase tracking-widest text-sm">Neural Preview Ready</p>
                    <p className="text-xs mt-2 opacity-50">Configure your parameters and hit generate to see the magic happen.</p>
                  </motion.div>
                )}
              </AnimatePresence>
              
              {/* Decorative scanline */}
              <div className="absolute inset-0 pointer-events-none opacity-5 bg-gradient-to-b from-transparent via-white/10 to-transparent h-1 w-full animate-scan" style={{ animation: 'scan 4s linear infinite' }}></div>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes scan {
          from { top: -10%; }
          to { top: 110%; }
        }
      `}</style>
    </div>
  );
};

export default AILab;
