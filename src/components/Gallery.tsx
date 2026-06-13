import { useState } from 'react';
import { GALLERY_ITEMS } from '../data';
import { Sparkles, Heart, Eye, HelpCircle, Flame, Instagram } from 'lucide-react';

export default function Gallery() {
  const [activeTab, setActiveTab] = useState<'all' | 'hair' | 'nails' | 'makeup' | 'skin'>('all');

  const tabs = [
    { id: 'all', label: 'All Catalog' },
    { id: 'hair', label: 'Hair Colors & Cuts' },
    { id: 'nails', label: 'Nail extensions & Art' },
    { id: 'makeup', label: 'Bridal Studio' },
    { id: 'skin', label: 'Skin & Facials' },
  ];

  const filteredItems = activeTab === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeTab);

  return (
    <section id="gallery" className="py-24 bg-white border-t border-rose-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#D2B48C] bg-amber-50 px-3.5 py-1 rounded-full border border-amber-100">
            Style Inspiration
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 mt-4 leading-tight">
            Trending <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-[#D2B48C] to-pink-500">Transformations</span>
          </h2>
          <p className="text-neutral-600 mt-4 text-sm sm:text-base leading-relaxed">
            Real clients, real results. Browse actual photos of hair melts and creative art overlays straight from our Bank More studio floors. This catalog displays what is currently hot in Dhanbad.
          </p>
        </div>

        {/* Filters Tabs Grid */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-neutral-950 text-white shadow-md'
                  : 'bg-rose-50 text-neutral-700 hover:text-pink-600 border border-transparent hover:border-pink-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Gallery responsive layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group relative bg-rose-50/30 border border-rose-100/50 rounded-3xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300"
            >
              {/* Photo Box */}
              <div className="relative aspect-[4/3] bg-rose-50 overflow-hidden border-b border-rose-150/40">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />

                {/* Black gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-neutral-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-pink-400 text-[10px] uppercase font-black tracking-widest block mb-1">
                    {item.category.toUpperCase()} WORK
                  </span>
                  <h4 className="text-white font-extrabold text-base tracking-tight leading-tight mb-2">
                    {item.title}
                  </h4>
                  <p className="text-neutral-300 text-xs leading-normal">
                    {item.description}
                  </p>
                </div>

                {/* Small category tag on static box */}
                <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-xs text-neutral-800 text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full border border-rose-50/50">
                  {item.category}
                </span>

                {/* Sparkle icon upper hover effect */}
                <div className="absolute top-4 right-4 p-2 bg-pink-500 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 scale-75 group-hover:scale-100 shadow">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Text footer for searchability / fallback */}
              <div className="p-5.5 text-left">
                <h4 className="font-extrabold text-neutral-900 text-sm tracking-tight leading-snug">
                  {item.title}
                </h4>
                <p className="text-neutral-500 text-xs mt-1.5 leading-normal font-sans">
                  {item.description}
                </p>
                
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-rose-500/10">
                  <span className="text-[10px] text-pink-500 uppercase tracking-widest font-extrabold">Style code: {item.category}-PRO-{item.id.split('-')[1]}</span>
                  <div className="flex items-center gap-2">
                    <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-100" />
                    <span className="text-[10px] text-neutral-400 font-mono">1.2K likes</span>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Gallery bottom callout for real updates */}
        <div className="mt-16 bg-gradient-to-br from-neutral-950 to-neutral-900 rounded-3xl p-8 sm:p-10 text-white relative overflow-hidden border border-neutral-950 shadow-xl max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="absolute top-0 right-0 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="text-center md:text-left">
            <span className="text-pink-400 text-xs font-extrabold uppercase tracking-widest block mb-2">Live Dynamic Feed</span>
            <h3 className="text-2xl font-extrabold tracking-tight">Craving more transformations?</h3>
            <p className="text-neutral-400 text-sm mt-2 max-w-lg font-sans">
              We post daily hair color reveals, live extension work, and active salon reels over on our Instagram handles. Witness real-time magic!
            </p>
          </div>

          <a
            href="https://instagram.com/pro_plus_smart_salon" // Placeholder or social path request
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 bg-gradient-to-r from-pink-500 to-rose-400 hover:from-pink-600 hover:to-rose-500 text-white px-6 py-4 rounded-full font-black text-xs uppercase tracking-widest shadow-md hover:shadow-lg transition-all hover:scale-[1.02] shrink-0"
          >
            <Instagram className="w-4 h-4" />
            <span>Follow our Instagram</span>
          </a>
        </div>

      </div>
    </section>
  );
}
