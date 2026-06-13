import { Scissors, MapPin, Phone, Instagram, MessageSquare, Clock, Globe, ArrowUp, Star } from 'lucide-react';
import { useMemo } from 'react';

export default function Footer() {
  const currentYear = useMemo(() => new Date().getFullYear(), []);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="bg-neutral-950 text-white pt-20 pb-10 border-t border-neutral-900 overflow-hidden relative">
      {/* Background soft pink lighting dots */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-rose-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Grid rows */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-white/5">
          
          {/* Col 1 Brand Box (4 Cols) */}
          <div className="lg:col-span-4 space-y-6 text-left">
            <div className="flex items-center gap-3">
              <div className="relative p-2.5 bg-gradient-to-tr from-pink-500 to-rose-400 rounded-xl text-white shadow-lg shadow-pink-950/20">
                <Scissors className="w-5 h-5 rotate-45" />
              </div>
              <div>
                <div className="flex items-center gap-1.5 leading-none">
                  <span className="font-extrabold text-lg tracking-wide text-white">PRO PLUS</span>
                  <span className="px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-widest bg-pink-500 text-white rounded">SMART</span>
                </div>
                <p className="text-[10px] font-medium tracking-widest text-pink-400 uppercase mt-0.5">SMART SALON</p>
              </div>
            </div>

            <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed font-sans">
              Experience the absolute convergence of advanced hair treatment, high-fashion nail extensions, and flawless wedding cosmetics in the most energetic and modern studio of Dhanbad.
            </p>

            {/* Ratings inside footer */}
            <div className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/5 max-w-sm">
              <div className="p-2 bg-gradient-to-tr from-amber-500 to-amber-400 rounded-lg text-neutral-950 flex items-center justify-center font-black text-sm">
                4.9 ★
              </div>
              <div>
                <p className="text-xs font-bold text-white">Google Customer Star Rating</p>
                <p className="text-[10px] text-neutral-400 mt-0.5 font-sans">99% Client Satisfaction from 248+ reviews</p>
              </div>
            </div>
          </div>

          {/* Col 2: High-Priority Location details (4 Cols) */}
          <div className="lg:col-span-4 space-y-6 text-left">
            <h4 className="text-pink-400 text-xs font-black uppercase tracking-widest">
              Address & Destination
            </h4>

            <div className="space-y-4 text-xs sm:text-sm font-sans">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-pink-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white text-sm sm:text-base">UG-09, 10, Shri Ram Plaza</p>
                  <p className="text-neutral-400 mt-1 leading-normal">
                    Bank More, Dhanbad, <br />
                    Jharkhand - 826001
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-1">
                <Clock className="w-5 h-5 text-pink-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white">Op Hours</p>
                  <p className="text-neutral-400 mt-1 leading-normal">
                    Monday &mdash; Sunday <br />
                    10:00 AM &mdash; 08:30 PM (All Days Open)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Col 3: Social & Reservation Channels (4 Cols) */}
          <div className="lg:col-span-4 space-y-6 text-left">
            <h4 className="text-pink-400 text-xs font-black uppercase tracking-widest">
              Glow Line Desk
            </h4>

            <div className="space-y-3 font-sans">
              <p className="text-xs text-neutral-400">
                To reserve or message our beauty front desk instantly, feel free to use our digital links:
              </p>

              {/* Booking desk actions */}
              <div className="flex flex-col gap-2.5 pt-1">
                <a
                  href="https://wa.me/917360002444?text=Hi%20Pro%20Plus%20Smart%20Salon!%20I'd%20love%20to%20know%20more%20about%20your%20services."
                  target="_blank"
                  rel="noreferrer"
                  className="w-full bg-emerald-500/10 hover:bg-emerald-500 text-emerald-400 hover:text-white border border-emerald-500/20 px-4 py-3 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-between transition-all duration-300"
                >
                  <span className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4" />
                    <span>WhatsApp Booking Desk</span>
                  </span>
                  <span className="font-mono text-[10px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded group-hover:bg-transparent">
                    91-73600-02444
                  </span>
                </a>

                <a
                  href="https://instagram.com/pro_plus_smart_salon"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full bg-pink-500/10 hover:bg-pink-500 text-pink-400 hover:text-white border border-pink-500/20 px-4 py-3 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-all duration-300"
                >
                  <Instagram className="w-4 h-4" />
                  <span>@pro_plus_smart_salon</span>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Base bottom details */}
        <div className="pt-10 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-neutral-500 font-sans">
          <div>
            <p>&copy; {currentYear} Pro Plus Smart Salon • Dhanbad. All rights reserved.</p>
            <p className="mt-1 text-[10px] text-neutral-600">Designed with modern, light-pink spatial branding aesthetic codes.</p>
          </div>

          <button
            onClick={handleScrollToTop}
            className="flex items-center gap-1.5 border border-neutral-800 hover:border-pink-500 hover:text-pink-400 bg-neutral-900/40 px-3.5 py-2 rounded-xl transition-all font-bold group"
            aria-label="Back to top"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

      </div>
    </footer>
  );
}
