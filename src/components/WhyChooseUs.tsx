import { useState } from 'react';
import { REVIEWS } from '../data';
import { Star, ChevronLeft, ChevronRight, MessageSquare, ShieldAlert, Navigation, Zap, Phone, ThumbsUp } from 'lucide-react';

export default function WhyChooseUs() {
  const [currentReviewIndex, setCurrentReviewIndex] = useState(0);

  const handleNextReview = () => {
    setCurrentReviewIndex((prev) => (prev + 1) % REVIEWS.length);
  };

  const handlePrevReview = () => {
    setCurrentReviewIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  return (
    <section id="why-choose-us" className="py-24 bg-rose-50/20 border-t border-rose-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Side: Stats & Highlights (5 Cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="text-left">
              <span className="text-xs font-extrabold uppercase tracking-widest text-pink-600 bg-pink-100/70 px-3.5 py-1 rounded-full border border-pink-200">
                Stellar Reputation
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 mt-4 leading-tight">
                Authentic 4.9★ Local Authority
              </h2>
              <p className="text-neutral-600 mt-4 text-sm sm:text-base leading-relaxed font-sans">
                With over 248+ verified five-star reviews on Google, we stand tall as Dhanbad’s highly recommended unisex styling and wedding preparation studio. We combine urban aesthetic standards with local warmth and care.
              </p>
            </div>

            {/* Core indicators */}
            <div className="space-y-4">
              
              <div className="flex items-start gap-4 bg-white p-4.5 rounded-2xl border border-rose-50 shadow-xs">
                <div className="p-3 bg-pink-100/70 text-pink-600 rounded-xl shrink-0">
                  <Navigation className="w-5 h-5 text-pink-600" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-neutral-900 leading-snug">Bank More Location Comfort</h4>
                  <p className="text-xs text-neutral-500 mt-1 leading-normal font-sans">
                    Situated at UG-09,10, Shri Ram Plaza right in the bustling heart of Bank More. Hassle-free vehicle parking, security, and absolute stair accessibility.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white p-4.5 rounded-2xl border border-rose-50 shadow-xs">
                <div className="p-3 bg-pink-100/70 text-pink-600 rounded-xl shrink-0">
                  <Zap className="w-5 h-5 text-pink-600" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-neutral-900 leading-snug">The Elite Team Lineup</h4>
                  <p className="text-xs text-neutral-500 mt-1 leading-normal font-sans">
                    All stylists undergo mandatory seasonal upgrade workshops in Mumbai and Delhi. Your hair transforms under state-of-the-art parameters directly designed by experts.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Side: Reviews Slider Showcase (7 Cols) */}
          <div className="lg:col-span-7">
            <div className="relative bg-white rounded-3xl p-8 sm:p-10 border border-rose-100/80 shadow-xl overflow-hidden">
              {/* Background glowing pinkish circle */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-pink-100/30 rounded-full blur-2xl pointer-events-none"></div>

              {/* Slider Header */}
              <div className="flex items-center justify-between border-b border-rose-50/80 pb-6 mb-6">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-4 h-4 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                  <span className="text-xs font-black text-neutral-400 font-mono">GOOGLE VERIFIED</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={handlePrevReview}
                    className="p-1.5 rounded-lg border border-rose-100 hover:border-pink-300 hover:bg-rose-50 transition-all text-neutral-600"
                    aria-label="Previous review"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleNextReview}
                    className="p-1.5 rounded-lg border border-rose-100 hover:border-pink-300 hover:bg-rose-50 transition-all text-neutral-600"
                    aria-label="Next review"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Review Text Body with fade */}
              <div className="min-h-48 flex flex-col justify-between">
                <div>
                  {/* Quote marker */}
                  <span className="text-5xl font-serif text-pink-200 leading-none h-4 inline-block select-none">&ldquo;</span>
                  <p className="text-neutral-700 text-base sm:text-lg leading-relaxed font-sans italic px-1">
                    {REVIEWS[currentReviewIndex].text}
                  </p>
                </div>

                {/* Profile Card below review content */}
                <div className="flex items-center justify-between gap-4 mt-8 pt-6 border-t border-rose-50/80">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-pink-500 to-rose-400 text-white font-bold text-lg flex items-center justify-center shadow-inner">
                      {REVIEWS[currentReviewIndex].avatarLetter}
                    </div>
                    <div>
                      <h4 className="font-extrabold text-sm text-neutral-900">{REVIEWS[currentReviewIndex].name}</h4>
                      <p className="text-xs text-neutral-400">{REVIEWS[currentReviewIndex].date}</p>
                    </div>
                  </div>

                  <div className="bg-pink-50 border border-pink-100 px-3 py-1.5 rounded-lg">
                    <span className="text-[10px] text-pink-600 font-extrabold uppercase tracking-wide block">TREATMENT RECEIVED</span>
                    <span className="text-xs font-bold text-neutral-800 tracking-tight block mt-0.5">
                      {REVIEWS[currentReviewIndex].service}
                    </span>
                  </div>
                </div>

              </div>

            </div>
            
            {/* Outlink and prompt to search address */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 px-4">
              <p className="text-xs text-neutral-500 font-semibold flex items-center gap-1.5">
                <ThumbsUp className="w-4 h-4 text-pink-500 fill-pink-100/50" />
                <span>Want to write yours? We award complementary treatment credits on verification!</span>
              </p>
              
              <a
                href="https://wa.me/917360002444?text=Hi%20Pro%20Plus!%20I'd%20love%20to%20review%20my%20recent%20styling%20visit."
                target="_blank"
                rel="noreferrer"
                className="text-xs font-black uppercase text-pink-600 hover:text-pink-700 tracking-wider hover:underline shrink-0"
              >
                Reach booking desk &rarr;
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
