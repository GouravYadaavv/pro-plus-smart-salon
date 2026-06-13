import { useState } from 'react';
import { SERVICES } from '../data';
import { ServiceItem } from '../types';
import { Sparkles, Check, Plus, ShoppingBag, Flame, Clock } from 'lucide-react';

interface ServicesProps {
  onAddService: (service: ServiceItem) => void;
  selectedServiceIds: string[];
}

type CategoryType = 'all' | 'hair' | 'nails' | 'makeup' | 'grooming';

export default function Services({ onAddService, selectedServiceIds }: ServicesProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryType>('hair');

  const categories = [
    { id: 'hair', label: 'Smart Hair Transformations' },
    { id: 'nails', label: 'The Nail Bar' },
    { id: 'makeup', label: 'Makeup & Bridal Studio' },
    { id: 'grooming', label: 'Grooming & Skin Care' },
  ];

  const filteredServices = activeCategory === 'all' 
    ? SERVICES 
    : SERVICES.filter(s => s.category === activeCategory);

  return (
    <section id="services" className="py-24 bg-rose-50/50 border-y border-rose-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="text-left max-w-2xl">
            <span className="text-xs font-extrabold uppercase tracking-widest text-pink-600 bg-pink-100/70 px-3.5 py-1 rounded-full border border-pink-200">
              Signature Menu
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 mt-4 leading-tight">
              Curated Services Showcase
            </h2>
            <p className="text-neutral-600 mt-3 text-sm sm:text-base font-sans">
              Tap any category to explore. Click the <span className="font-semibold text-pink-600 inline-flex items-center gap-0.5"><Plus className="w-3.5 h-3.5 stroke-2" /> Add</span> button on any service to compute your custom smart quote in our planner below!
            </p>
          </div>

          {/* Quick Selected Indicator */}
          <div className="shrink-0 flex items-center gap-3 bg-white border border-rose-100 px-5 py-3 rounded-2xl shadow-xs self-start md:self-auto">
            <div className="relative p-2 bg-pink-500 rounded-lg text-white">
              <ShoppingBag className="w-5 h-5" />
              {selectedServiceIds.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-neutral-900 text-white rounded-full text-[10px] font-black flex items-center justify-center border border-white font-mono">
                  {selectedServiceIds.length}
                </span>
              )}
            </div>
            <div>
              <p className="text-xs font-bold text-neutral-900 leading-none">Your Estimate Basket</p>
              <p className="text-[10px] text-neutral-500 mt-1 font-mono">
                {selectedServiceIds.length === 0 ? 'Empty - click + below' : 'Calculating live cost below...'}
              </p>
            </div>
          </div>
        </div>

        {/* Categories Tabs Wrapper */}
        <div className="flex flex-nowrap overflow-x-auto pb-4 gap-2.5 scrollbar-thin scrollbar-thumb-rose-200 scrollbar-track-transparent">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as CategoryType)}
              className={`shrink-0 px-6 py-3.5 rounded-2xl text-xs sm:text-sm font-extrabold transition-all duration-300 pointer-events-auto border ${
                activeCategory === cat.id
                  ? 'bg-neutral-950 text-white border-neutral-950 shadow-md shadow-pink-100'
                  : 'bg-white text-neutral-700 hover:text-pink-600 border-rose-100/80 hover:border-pink-300'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Listings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 mt-10">
          {filteredServices.map((service) => {
            const isAdded = selectedServiceIds.includes(service.id);
            return (
              <div 
                key={service.id} 
                className={`relative group bg-white rounded-3xl p-6 sm:p-7 border transition-all duration-300 shadow-xs hover:shadow-md flex flex-col justify-between ${
                  isAdded 
                    ? 'border-pink-500 ring-1 ring-pink-500 bg-pink-50/10' 
                    : 'border-rose-100/80 hover:border-pink-200'
                }`}
              >
                {/* Popular Badge */}
                {service.popular && (
                  <span className="absolute top-4 right-4 bg-gradient-to-r from-pink-500 to-rose-400 text-white text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full flex items-center gap-1">
                    <Flame className="w-3 h-3 fill-white" />
                    <span>POPULAR CHOICE</span>
                  </span>
                )}

                <div>
                  <div className="flex justify-between items-start pr-16 gap-4">
                    <h3 className="font-extrabold text-lg sm:text-xl text-neutral-950 leading-snug group-hover:text-pink-600 transition-colors">
                      {service.name}
                    </h3>
                  </div>

                  <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed mt-2.5 max-w-xl font-sans">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-rose-50/80 flex items-center justify-between gap-4">
                  {/* Price & Duration */}
                  <div className="flex items-center gap-4">
                    <div>
                      <span className="text-[10px] text-neutral-400 uppercase tracking-wider font-extrabold block">Price Estimates</span>
                      <span className="text-lg font-black text-neutral-900 font-mono">{service.priceEstimate}</span>
                    </div>
                    <div className="w-px h-8 bg-rose-100"></div>
                    <div className="flex items-center gap-1.5 text-neutral-500 text-xs font-semibold">
                      <Clock className="w-3.5 h-3.5 text-neutral-400" />
                      <span className="font-mono">{service.duration}</span>
                    </div>
                  </div>

                  {/* Add action */}
                  <button
                    onClick={() => onAddService(service)}
                    className={`flex items-center gap-1.5 px-4.5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-300 ${
                      isAdded 
                        ? 'bg-success bg-emerald-500 text-white shadow-xs' 
                        : 'bg-rose-50 text-pink-700 hover:bg-pink-600 hover:text-white border border-pink-100'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                        <span>Selected</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5 stroke-[3]" />
                        <span>Add Service</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Prompt to scroll to calculator */}
        {selectedServiceIds.length > 0 && (
          <div className="mt-12 text-center">
            <a 
              href="#booking-calculator" 
              className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-600 to-rose-500 text-white text-xs sm:text-sm font-black uppercase tracking-widest px-8 py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-[1.02]"
            >
              <span>Verify & Complete Estimate ({selectedServiceIds.length} Selected)</span>
              <span>&rarr;</span>
            </a>
          </div>
        )}

      </div>
    </section>
  );
}
