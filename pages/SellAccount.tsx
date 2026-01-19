
import React, { useState } from 'react';
import { GAMES } from '../constants';
import { Camera, Image as ImageIcon, DollarSign, Type, Info, Sparkles } from 'lucide-react';
import { generateListingDescription } from '../services/geminiService';

const SellAccount = () => {
  const [formData, setFormData] = useState({
    title: '',
    game: GAMES[0],
    price: '',
    description: '',
    rank: '',
    features: '',
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAiEnhance = async () => {
    if (!formData.title && !formData.features) {
      alert("Please enter a title or some features first!");
      return;
    }
    setIsGenerating(true);
    const context = `Title: ${formData.title}. Game: ${formData.game}. Rank: ${formData.rank}. Features: ${formData.features}`;
    const enhanced = await generateListingDescription(context);
    setIsGenerating(false);
    if (enhanced) {
      setFormData(prev => ({ ...prev, description: enhanced }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Listing submitted successfully! (Demo Mode)");
    // In a real app, you'd send this to an API
  };

  return (
    <div className="max-w-3xl mx-auto animate-fadeIn">
      <div className="bg-[#0d1117] border border-[#30363d] rounded-3xl overflow-hidden shadow-2xl">
        <div className="p-8 border-b border-[#30363d] bg-[#161b22]/50">
          <h1 className="text-3xl font-extrabold heading-font text-white">List Your Account</h1>
          <p className="text-gray-400 mt-2">Reach thousands of potential buyers instantly. Ensure details are accurate to avoid disputes.</p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-400 flex items-center">
                <Type className="w-3 h-3 mr-2 text-indigo-400" />
                Listing Title
              </label>
              <input 
                type="text" 
                required
                placeholder="e.g. Rare Stacked Valorant Account"
                className="w-full bg-[#161b22] border border-[#30363d] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500/50 transition-colors"
                value={formData.title}
                onChange={e => setFormData({...formData, title: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-400 flex items-center">
                <ImageIcon className="w-3 h-3 mr-2 text-indigo-400" />
                Select Game
              </label>
              <select 
                className="w-full bg-[#161b22] border border-[#30363d] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500/50 transition-colors appearance-none"
                value={formData.game}
                onChange={e => setFormData({...formData, game: e.target.value})}
              >
                {GAMES.map(g => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-400 flex items-center">
                <DollarSign className="w-3 h-3 mr-2 text-indigo-400" />
                Price (USD)
              </label>
              <input 
                type="number" 
                required
                placeholder="0.00"
                className="w-full bg-[#161b22] border border-[#30363d] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500/50 transition-colors"
                value={formData.price}
                onChange={e => setFormData({...formData, price: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-400 flex items-center">
                <Info className="w-3 h-3 mr-2 text-indigo-400" />
                Current Rank
              </label>
              <input 
                type="text" 
                placeholder="e.g. Master, AR 60, Global"
                className="w-full bg-[#161b22] border border-[#30363d] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500/50 transition-colors"
                value={formData.rank}
                onChange={e => setFormData({...formData, rank: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Description</label>
              <button 
                type="button"
                onClick={handleAiEnhance}
                disabled={isGenerating}
                className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-full hover:bg-indigo-500/20 transition-colors flex items-center"
              >
                {isGenerating ? 'Generating...' : (
                  <>
                    <Sparkles className="w-3 h-3 mr-1" />
                    AI Enhance
                  </>
                )}
              </button>
            </div>
            <textarea 
              rows={4}
              required
              placeholder="Tell buyers more about your account items, skins, and history..."
              className="w-full bg-[#161b22] border border-[#30363d] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500/50 transition-colors"
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Upload Main Screenshot</label>
            <div 
              className="border-2 border-dashed border-[#30363d] rounded-2xl p-8 text-center hover:border-indigo-500/50 transition-colors cursor-pointer relative"
              onClick={() => document.getElementById('imageUpload')?.click()}
            >
              <input 
                id="imageUpload"
                type="file" 
                accept="image/*"
                className="hidden"
                onChange={handleImageChange}
              />
              {previewImage ? (
                <img src={previewImage} alt="Preview" className="max-h-64 mx-auto rounded-lg shadow-xl" />
              ) : (
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-[#161b22] rounded-full flex items-center justify-center mb-4">
                    <Camera className="w-8 h-8 text-gray-500" />
                  </div>
                  <p className="text-gray-400 text-sm font-medium">Click to upload or drag & drop</p>
                  <p className="text-gray-600 text-xs mt-1">PNG, JPG up to 10MB</p>
                </div>
              )}
            </div>
          </div>

          <button 
            type="submit"
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl transition-all shadow-xl shadow-indigo-500/20 transform hover:-translate-y-0.5 active:scale-95"
          >
            Post Listing for Review
          </button>
        </form>
      </div>
    </div>
  );
};

export default SellAccount;
