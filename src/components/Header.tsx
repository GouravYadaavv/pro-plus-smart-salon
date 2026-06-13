import { useState } from 'react';
import { Sparkles, Star, Scissors, Phone, Menu, X } from 'lucide-react';

interface HeaderProps {
  onBookClick: () => void;
}

export default function Header({ onBookClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header id="main-header" className="sticky top-0 z-50 bg-rose-50/80 backdrop-blur-md border-b border-rose-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <div className="relative p-2.5 bg-gradient-to-tr from-rose-500 to-pink-400 rounded-xl text-white shadow-md shadow-rose-200">
              <Scissors className="w-6 h-6 rotate-45" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full flex items-center justify-center">
                <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-rose-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-rose-500"></span>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5 leading-none">
                <span className="font-extrabold text-xl tracking-wide text-neutral-900">PRO PLUS</span>
                <span className="px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-widest bg-pink-500 text-white rounded">SMART</span>
              </div>
              <p className="text-xs font-medium tracking-widest text-pink-700 uppercase mt-0.5">SMART SALON</p>
            </div>
          </div>

          {/* Navigation Links for Desktop */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-neutral-800">
            <a href="#difference" className="hover:text-pink-600 transition-colors">The Vibe</a>
            <a href="#services" className="hover:text-pink-600 transition-colors">Services</a>
            <a href="#booking-calculator" className="hover:text-pink-600 transition-colors">Price Calculator</a>
            <a href="#why-choose-us" className="hover:text-pink-600 transition-colors">Why Pro Plus</a>
            <a href="#gallery" className="hover:text-pink-600 transition-colors">Gallery</a>
          </nav>

          {/* Business rating Badge & CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <div className="flex items-center gap-2 bg-white/70 px-3 py-1.5 rounded-full border border-rose-100 shadow-xs">
              <div className="flex items-center gap-1 text-amber-500">
                <Star className="w-4 h-4 fill-amber-500" />
                <span className="font-bold text-sm text-neutral-900">4.9</span>
              </div>
              <span className="text-[11px] text-neutral-500 font-medium">248+ Verified Reviews</span>
            </div>

            <button
              id="header-cta"
              onClick={onBookClick}
              className="flex items-center gap-2 bg-gradient-to-r from-neutral-900 via-rose-950 to-neutral-900 hover:from-pink-600 hover:to-rose-500 text-white px-5 py-2.5 rounded-full font-bold text-sm shadow-md transition-all duration-300 hover:scale-[1.02] transform"
            >
              <Sparkles className="w-4 h-4" />
              <span>Book Appointment</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-3">
            {/* Quick Star on Mobile */}
            <div className="flex items-center gap-1 bg-white px-2 py-1 rounded-full border border-rose-100 text-amber-500 text-xs font-bold">
              <Star className="w-3.5 h-3.5 fill-amber-500" />
              <span>4.9</span>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-neutral-800 hover:bg-rose-100 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-rose-50 border-t border-rose-100 px-4 py-6 space-y-4 shadow-inner">
          <nav className="flex flex-col gap-4 text-base font-semibold text-neutral-800">
            <a
              href="#difference"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-pink-600 px-2 py-1.5 rounded transition-colors"
            >
              The Vibe
            </a>
            <a
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-pink-600 px-2 py-1.5 rounded transition-colors"
            >
              Services
            </a>
            <a
              href="#booking-calculator"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-pink-600 px-2 py-1.5 rounded transition-colors"
            >
              Price Calculator
            </a>
            <a
              href="#why-choose-us"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-pink-600 px-2 py-1.5 rounded transition-colors"
            >
              Why Pro Plus
            </a>
            <a
              href="#gallery"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-pink-600 px-2 py-1.5 rounded transition-colors"
            >
              Gallery
            </a>
          </nav>

          <div className="pt-4 border-t border-rose-100 flex flex-col gap-4">
            <div className="flex items-center gap-2 px-2 text-xs text-neutral-500 font-medium">
              <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
              <span>4.9 Star Salon (248+ Google Reviews)</span>
            </div>
            
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onBookClick();
              }}
              className="w-full text-center bg-gradient-to-r from-pink-500 to-rose-400 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-sm"
            >
              <Sparkles className="w-4 h-4" />
              <span>Book Your Smart Glow</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
