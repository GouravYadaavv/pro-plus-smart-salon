import { useState } from 'react';
import { Sparkles, Calendar, Star, Check, Award, Eye, ShieldCheck } from 'lucide-react';
import { GRAPHICS } from '../data';

interface HeroProps {
  onBookClick: () => void;
}

export default function Hero({ onBookClick }: HeroProps) {
  // Active interactive highlight hotspot state
  const [activeHotspot, setActiveHotspot] = useState<number | null>(null);

  const hotspots = [
    {
      id: 1,
      x: '30%',
      y: '45%',
      title: 'Smart Color-Correcting Mirrors',
      text: 'Simulate natural sunlight, moody evening lighting, or office neon to test and ensure perfect shade matching before you step out.',
    },
    {
      id: 2,
      x: '65%',
      y: '30%',
      title: 'Digital Texture Hair Analyzers',
      text: 'Used by Suraj and the senior team to measure scalp hydration and cuticle integrity before recommending a custom formula.',
    },
    {
      id: 3,
      x: '80%',
      y: '60%',
      title: 'Smart Comfort Recliners',
      text: 'Ergonomic basin beds with automatic light massage settings to melt away stress during hair washes and scalp treatments.',
    },
  ];

  return (
    <section id="hero" className="relative overflow-hidden bg-gradient-to-b from-rose-50 via-rose-100/50 to-white pt-10 pb-20 lg:pt-16 lg:pb-32">
      {/* Background soft ambient glowing pink-radial elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-pink-200/40 rounded-full blur-3xl pointer-events-none -mr-40 -mt-20"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-rose-200/30 rounded-full blur-3xl pointer-events-none -ml-40 -mb-25"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Side: Copy, Tagline, & CTAs (5 Cols or 6 Cols) */}
          <div className="lg:col-span-7 flex flex-col space-y-8 text-center lg:text-left">
            
            {/* Status pill */}
            <div className="inline-flex items-center self-center lg:self-start gap-2 bg-pink-100/80 border border-pink-200 text-pink-800 px-4 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase">
              <Sparkles className="w-3.5 h-3.5 text-pink-600 animate-pulse" />
              <span>Dhanbad’s #1 Unisex Styling Destination</span>
            </div>

            {/* Main Bold Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-neutral-900 leading-tight">
              Pro Plus <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-rose-500 to-pink-500">Smart Salon</span> 
              <span className="block text-2xl sm:text-3xl lg:text-4xl font-semibold text-neutral-800 mt-3 font-serif italic">
                Where Style Meets Intelligence
              </span>
            </h1>

            {/* Description/Promise */}
            <p className="text-base sm:text-lg text-neutral-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-sans">
              Enter Dhanbad’s premiere unisex styling studio in Bank More. Indulge in an electric atmosphere where advanced hair analysis, high-art nail styling, and flawless makeup curation are delivered with scientific precision by master artists.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                id="hero-cta-book"
                onClick={onBookClick}
                className="w-full sm:w-auto flex items-center justify-center gap-3 bg-gradient-to-r from-neutral-950 to-neutral-800 hover:from-pink-600 hover:to-rose-500 text-white px-8 py-4 rounded-full font-extrabold text-base shadow-xl shadow-rose-200 hover:shadow-lg transition-all duration-300 hover:scale-[1.03]"
              >
                <Calendar className="w-5 h-5 text-pink-300" />
                <span>Book Your Smart Glow</span>
              </button>

              <a
                href="#services"
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white hover:bg-rose-50 text-neutral-800 border border-rose-200 px-8 py-4 rounded-full font-bold text-base transition-all"
              >
                <span>Explore Services</span>
              </a>
            </div>

            {/* Trust factors */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-rose-100 max-w-lg mx-auto lg:mx-0">
              <div className="text-left">
                <div className="flex items-center gap-1">
                  <span className="text-2xl sm:text-3xl font-extrabold text-neutral-900 font-mono">4.9</span>
                  <Star className="w-5 h-5 fill-amber-500 text-amber-500" />
                </div>
                <p className="text-xs text-neutral-500 font-medium">248+ Stellar Reviews</p>
              </div>

              <div className="text-left border-l border-rose-100 pl-4">
                <span className="block text-2xl sm:text-3xl font-extrabold text-neutral-900 font-mono">100%</span>
                <p className="text-xs text-neutral-500 font-medium">Unisex & Safe Space</p>
              </div>

              <div className="text-left border-l border-rose-100 pl-4">
                <span className="block text-2xl sm:text-3xl font-extrabold text-neutral-900 font-mono">UG-09</span>
                <p className="text-xs text-neutral-500 font-medium">Shri Ram Plaza, Bank More</p>
              </div>
            </div>

          </div>

          {/* Right Side: Visual Canvas with Hotspots */}
          <div className="lg:col-span-5 relative">
            <div className="relative group mx-auto max-w-md lg:max-w-none">
              
              {/* Backglow element */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-pink-400 to-rose-300 rounded-3xl blur-md opacity-30 group-hover:opacity-45 transition duration-500"></div>
              
              {/* Image box */}
              <div className="relative aspect-[4/5] sm:aspect-square lg:aspect-[4/5] bg-rose-100 rounded-2xl overflow-hidden shadow-2xl border border-rose-100">
                <img
                  src={GRAPHICS.vibe}
                  alt="Pro Plus Smart Salon Atmosphere Inside"
                  className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />

                {/* Ambient dark gradient overlay to make hotspots click-ready */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/40 via-transparent to-neutral-950/10"></div>

                {/* Hotspots Mapping */}
                {hotspots.map((point) => (
                  <div
                    key={point.id}
                    className="absolute"
                    style={{ left: point.x, top: point.y }}
                  >
                    <button
                      onClick={() => setActiveHotspot(activeHotspot === point.id ? null : point.id)}
                      className="relative flex items-center justify-center p-1 cursor-pointer focus:outline-hidden"
                      aria-label={`Smart point ${point.id}`}
                    >
                      {/* Pulse circle */}
                      <span className="absolute inline-flex h-7 w-7 rounded-full bg-pink-400 opacity-75 animate-ping"></span>
                      
                      {/* Interactive dot core */}
                      <span className={`relative flex h-5 w-5 rounded-full items-center justify-center transition-all ${
                        activeHotspot === point.id ? 'bg-pink-600 scale-110 text-white' : 'bg-white text-pink-600 shadow-md'
                      }`}>
                        <Sparkles className="w-2.5 h-2.5" />
                      </span>
                    </button>

                    {/* Popover */}
                    {activeHotspot === point.id && (
                      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-64 bg-white/95 backdrop-blur-md p-4 rounded-xl shadow-xl border border-pink-100 z-30 transition-all text-left">
                        <div className="flex items-center justify-between gap-1 mb-1">
                          <h4 className="text-xs font-extrabold text-neutral-900 uppercase tracking-wide flex items-center gap-1">
                            <Award className="w-3.5 h-3.5 text-pink-500" />
                            <span>{point.title}</span>
                          </h4>
                        </div>
                        <p className="text-[11px] text-neutral-600 leading-relaxed font-sans">
                          {point.text}
                        </p>
                        <div className="mt-2 text-[10px] text-pink-600 font-bold flex items-center gap-1.5">
                          <Check className="w-3 h-3" />
                          <span>Standard at Pro Plus Smart Salon</span>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Float floating badge over image */}
              <div className="absolute -bottom-5 -left-5 bg-white p-4 rounded-2xl shadow-xl border border-rose-50 flex items-center gap-3.5 max-w-xs">
                <div className="p-2 bg-gradient-to-tr from-pink-500 to-rose-400 rounded-xl text-white">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-neutral-900 leading-tight">Authentic Brand Vibe</p>
                  <p className="text-[10px] text-neutral-500 mt-0.5">High-energy environment verified by over 248+ Dhanbad clients</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
