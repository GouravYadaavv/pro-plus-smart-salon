import { Flame, Sparkles, Smile, Award } from 'lucide-react';

export default function Difference() {
  return (
    <section id="difference" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-extrabold uppercase tracking-widest text-pink-500 bg-pink-50 px-3.5 py-1 rounded-full border border-pink-100">
            The Smart Salon Difference
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 mt-4 leading-tight">
            Dhanbad’s Most Happened <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-rose-500">Unisex Hub</span>
          </h2>
          <p className="text-neutral-600 mt-4 text-base sm:text-lg">
            We didn’t just open a salon; we engineered an advanced grooming & styling destination. Here is why Pro Plus is the absolute center of design and vibes in Bank More.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Card 1: Electric Vibe */}
          <div className="group relative bg-gradient-to-br from-pink-50/70 to-rose-50/30 p-8 rounded-3xl border border-rose-100 hover:bg-rose-50 hover:border-pink-200 transition-all duration-300 shadow-xs hover:shadow-lg">
            <div className="p-3 bg-pink-100 text-pink-600 rounded-2xl w-14 h-14 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Flame className="w-7 h-7 fill-pink-500" />
            </div>
            <h3 className="text-xl font-bold text-neutral-900 mb-3 tracking-tight">
              Electric Atmosphere
            </h3>
            <p className="text-neutral-600 text-sm leading-relaxed">
              Clients refer to it as &ldquo;pure contagious energy.&rdquo; High-fashion pink LED gradients, curated uptempo playlists, energetic expert consultations, and custom beverage selections make each appointment feel like a VIP celebration.
            </p>
            <div className="absolute top-4 right-4 text-[10px] uppercase font-extrabold text-pink-400 bg-white px-2.5 py-1 rounded-full border border-pink-100 tracking-wider font-mono">
              CLIENT FAVE
            </div>
          </div>

          {/* Card 2: Suraj's Magic */}
          <div className="group relative bg-gradient-to-br from-neutral-900 to-neutral-800 p-8 rounded-3xl border border-neutral-800 hover:scale-[1.01] transition-all duration-300 shadow-md">
            <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/10 rounded-full blur-2xl pointer-events-none"></div>
            
            <div className="p-3 bg-pink-500/20 text-pink-300 border border-pink-400/20 rounded-2xl w-14 h-14 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Sparkles className="w-7 h-7 animate-pulse" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3 tracking-tight flex items-center gap-2">
              <span>Suraj’s Styling Magic</span>
              <span className="text-[9px] uppercase font-black bg-pink-500 text-white px-2 py-0.5 rounded">GURU</span>
            </h3>
            <p className="text-neutral-300 text-sm leading-relaxed">
              Our master stylist, Suraj, is celebrated all over Dhanbad. Whether crafting an organic Balayage melt, high-contrast Ombre, or clean precision cuts that compliment your natural facial drape, his chair is the ultimate authority on style.
            </p>
            <div className="mt-4 pt-4 border-t border-neutral-700 flex items-center gap-2 text-xs font-bold text-pink-300">
              <span>Sessions are pre-allocated & highly coveted</span>
            </div>
          </div>

          {/* Card 3: Unisex Comfort */}
          <div className="group relative bg-gradient-to-br from-pink-50/70 to-rose-50/30 p-8 rounded-3xl border border-rose-100 hover:bg-rose-50 hover:border-pink-200 transition-all duration-300 shadow-xs hover:shadow-lg">
            <div className="p-3 bg-pink-100 text-pink-600 rounded-2xl w-14 h-14 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Smile className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-neutral-900 mb-3 tracking-tight">
              100% Unisex Luxury
            </h3>
            <p className="text-neutral-600 text-sm leading-relaxed">
              Thoughtfully laid out with separate active spaces. Men enjoy premium grooming and luxury razor shaves in a specialized technical zone, while ladies indulge in detailed bridal, skin-restoring facials, and creative nail transformations.
            </p>
            <div className="absolute top-4 right-4 text-[10px] uppercase font-extrabold text-pink-400 bg-white px-2.5 py-1 rounded-full border border-pink-100 tracking-wider font-mono">
              UNISEX DENSITY
            </div>
          </div>

          {/* Large Row-Banner */}
          <div className="md:col-span-2 lg:col-span-3 bg-neutral-950 rounded-3xl p-8 sm:p-10 relative overflow-hidden text-white border border-neutral-900 mt-4">
            <div className="absolute top-0 right-0 w-80 h-80 bg-rose-500/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <span className="text-pink-400 text-xs font-extrabold uppercase tracking-widest block mb-2">INTELLIGENT BEAUTY STANDARD</span>
                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-4 leading-tight">
                  Why do we call it a &ldquo;Smart Salon&rdquo;?
                </h3>
                <p className="text-neutral-300 text-sm sm:text-base leading-relaxed font-sans">
                  We integrate digital consultations, scalp condition tests, advanced moisture infusion steamers, and interactive cost estimating. There is zero price mystery at Pro Plus — you see estimates, selections, and stylists in absolute clarity before we start.
                </p>
              </div>

              <div className="flex flex-row md:flex-col gap-6 md:gap-4 shrink-0 bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10 w-full md:w-auto">
                <div className="flex-1 md:flex-initial text-center md:text-left">
                  <span className="block text-3xl font-black text-pink-400 tracking-tight font-mono">4.9 ★</span>
                  <span className="text-[10px] text-neutral-400 uppercase tracking-wider font-extrabold">Google Rating</span>
                </div>
                <div className="hidden md:block w-full h-px bg-white/10 my-1"></div>
                <div className="flex-1 md:flex-initial text-center md:text-left">
                  <span className="block text-3xl font-black text-white tracking-tight font-mono">248+</span>
                  <span className="text-[10px] text-neutral-400 uppercase tracking-wider font-extrabold">Active Reviews</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
