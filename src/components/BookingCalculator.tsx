import { useState, useMemo } from 'react';
import { SERVICES, TEAM } from '../data';
import { ServiceItem, Stylist } from '../types';
import { Calendar, User, Clock, Scissors, Check, Sparkles, MessageSquare, AlertCircle, Trash2 } from 'lucide-react';

interface BookingCalculatorProps {
  selectedServiceIds: string[];
  onToggleService: (service: ServiceItem) => void;
  onClearServices: () => void;
}

export default function BookingCalculator({
  selectedServiceIds,
  onToggleService,
  onClearServices,
}: BookingCalculatorProps) {
  // Booking inputs
  const [selectedStylistId, setSelectedStylistId] = useState<string>('st-1'); // Default to Suraj
  const [bookingDate, setBookingDate] = useState<string>(() => {
    // Default to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [bookingTime, setBookingTime] = useState<string>('11:00 AM');
  const [clientName, setClientName] = useState<string>('');
  const [clientGender, setClientGender] = useState<'female' | 'male' | 'not-specified'>('not-specified');

  const selectedServices = useMemo(() => {
    return SERVICES.filter((s) => selectedServiceIds.includes(s.id));
  }, [selectedServiceIds]);

  const selectedStylist = useMemo(() => {
    return TEAM.find((t) => t.id === selectedStylistId) || { name: 'Any Available Professional', role: 'Styling Team' };
  }, [selectedStylistId]);

  // Compute total estimate and duration
  const totals = useMemo(() => {
    let price = 0;
    let mins = 0;
    selectedServices.forEach((s) => {
      // Parse out number out of "₹4,499+" or "₹799+"
      const num = parseInt(s.priceEstimate.replace(/[^0-9]/g, ''), 10);
      if (!isNaN(num)) price += num;

      const durNum = parseInt(s.duration.replace(/[^0-9]/g, ''), 10);
      if (!isNaN(durNum)) mins += durNum;
    });

    const hours = Math.floor(mins / 60);
    const remainingMins = mins % 60;
    const durationStr = hours > 0 
      ? `${hours}h ${remainingMins > 0 ? `${remainingMins}m` : ''}` 
      : `${remainingMins} mins`;

    return { price, duration: durationStr, totalMins: mins };
  }, [selectedServices]);

  const timeslots = [
    '10:30 AM', '11:00 AM', '12:00 PM', '1:00 PM', 
    '2:30 PM', '3:30 PM', '4:30 PM', '6:00 PM', '7:00 PM'
  ];

  // WhatsApp string generation
  const whatsAppLink = useMemo(() => {
    if (selectedServices.length === 0) return null;
    
    const servicesListText = selectedServices.map((s, index) => `${index + 1}. ${s.name} (${s.priceEstimate})`).join('%0A');
    const stylistName = selectedStylist.name;
    const formattedDate = new Date(bookingDate).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });

    const introText = clientName ? `Hi! My name is ${clientName}.` : 'Hi Pro Plus Smart Salon!';
    const genderText = clientGender !== 'not-specified' ? ` (%20Gender: ${clientGender})` : '';

    const text = `${introText}%0AI'd like to book a Smart Styling session at your Bank More branch:%0A%0A*SELECTED SERVICES:*%0A${servicesListText}%0A%0A*PREFERRED STYLIST:*%0A${stylistName}%0A%0A*PREFFERED SLOT:*%0A${formattedDate} at ${bookingTime}${genderText}%0A%0A*ESTIMATED TOTAL:*%0A₹${totals.price.toLocaleString('en-IN')}+ (Est. Duration: ${totals.duration})%0A%0APlease confirm availability! ✨`;
    
    // Official booking desk WhatsApp URL for Pro Plus (Dhanbad)
    return `https://wa.me/917360002444?text=${text}`;
  }, [selectedServices, selectedStylist, bookingDate, bookingTime, clientName, clientGender, totals]);

  return (
    <section id="booking-calculator" className="py-24 bg-white relative">
      <div className="absolute top-0 left-0 w-80 h-80 bg-pink-100/30 rounded-full blur-3xl pointer-events-none -ml-40"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#D2B48C] bg-amber-50 px-3.5 py-1 rounded-full border border-amber-100">
            Interactive Quote Planner
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 mt-4 leading-tight">
            Build Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-[#D2B48C]">Smart Booking Ticket</span>
          </h2>
          <p className="text-neutral-600 mt-4 text-sm sm:text-base">
            No blind pricing. Choose your services from the catalog above or check them below, configure your custom preferences, and walk out with your exact WhatsApp reservation setup instantly!
          </p>
        </div>

        {/* Form Container Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Grid: Services Basket and Client Inputs (7 Cols) */}
          <div className="lg:col-span-7 space-y-8">
            
            <div className="bg-rose-50/40 border border-rose-100/80 p-6 sm:p-8 rounded-3xl space-y-6">
              <h3 className="text-lg font-black text-neutral-900 flex items-center gap-2">
                <User className="w-5 h-5 text-pink-600" />
                <span>1. Client Details (Optional)</span>
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-extrabold text-neutral-500 uppercase tracking-wider mb-2"> Your Name </label>
                  <input
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="e.g. Gourav Kumar"
                    className="w-full bg-white border border-rose-100 rounded-xl px-4 py-3 text-sm text-neutral-900 font-semibold focus:outline-hidden focus:ring-2 focus:ring-pink-400 focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-neutral-500 uppercase tracking-wider mb-2"> Styling Preference </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'not-specified', label: 'Unisex' },
                      { id: 'female', label: 'Female' },
                      { id: 'male', label: 'Male' },
                    ].map((g) => (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => setClientGender(g.id as any)}
                        className={`py-3 text-xs font-extrabold rounded-xl transition-all border ${
                          clientGender === g.id
                            ? 'bg-neutral-950 text-white border-neutral-950'
                            : 'bg-white text-neutral-700 border-rose-50 hover:border-pink-300'
                        }`}
                      >
                        {g.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2: Selected services checkout list */}
            <div className="bg-rose-50/40 border border-rose-100/80 p-6 sm:p-8 rounded-3xl space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-black text-neutral-900 flex items-center gap-2">
                  <Scissors className="w-5 h-5 text-pink-600 animate-spin-slow" />
                  <span>2. Services Selected ({selectedServices.length})</span>
                </h3>
                
                {selectedServices.length > 0 && (
                  <button
                    onClick={onClearServices}
                    className="text-xs font-bold text-neutral-400 hover:text-rose-600 flex items-center gap-1 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Clear All</span>
                  </button>
                )}
              </div>

              {selectedServices.length === 0 ? (
                <div id="empty-calculator-state" className="text-center py-10 bg-white border border-dashed border-rose-200 rounded-2xl p-6">
                  <AlertCircle className="w-10 h-10 text-pink-400 mx-auto mb-3" />
                  <p className="text-sm font-bold text-neutral-700">No Services in Your Basket Yet</p>
                  <p className="text-xs text-neutral-500 mt-1 max-w-xs mx-auto">
                    Please jump up to the Signature Menu and click <span className="font-semibold text-pink-600">+ Add Service</span> on any styling treatment!
                  </p>
                  <a href="#services" className="inline-block mt-4 text-xs font-black uppercase text-pink-600 hover:underline">
                    View Service Menu &darr;
                  </a>
                </div>
              ) : (
                <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                  {selectedServices.map((service) => (
                    <div key={service.id} className="flex items-center justify-between gap-4 bg-white p-4 rounded-xl border border-rose-50 hover:border-pink-200 transition-colors">
                      <div className="flex items-start gap-3">
                        <div className="p-1.5 bg-pink-50 rounded-lg text-pink-600 shrink-0 mt-0.5">
                          <Check className="w-4 h-4 stroke-[3]" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-neutral-900 leading-tight">{service.name}</p>
                          <p className="text-[10px] text-neutral-400 mt-0.5 leading-tight font-mono">{service.duration} • {service.category.toUpperCase()}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="text-sm font-black text-neutral-900 font-mono">{service.priceEstimate}</span>
                        <button
                          onClick={() => onToggleService(service)}
                          className="p-1.5 text-neutral-400 hover:text-rose-600 rounded-md hover:bg-rose-50 transition-colors"
                          aria-label="Remove service"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Step 3: Artist, Day and Time slots */}
            <div className="bg-rose-50/40 border border-rose-100/80 p-6 sm:p-8 rounded-3xl space-y-6">
              <h3 className="text-lg font-black text-neutral-900 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-pink-600" />
                <span>3. Artist & Time Preference</span>
              </h3>

              {/* Preferred stylist selection */}
              <div>
                <label className="block text-xs font-extrabold text-neutral-500 uppercase tracking-wider mb-3">Preferred Glam Stylist</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {TEAM.map((stylist) => (
                    <button
                      key={stylist.id}
                      type="button"
                      onClick={() => setSelectedStylistId(stylist.id)}
                      className={`relative flex items-center gap-3 p-3.5 rounded-2xl text-left border transition-all ${
                        selectedStylistId === stylist.id
                          ? 'bg-neutral-950 text-white border-neutral-950 shadow-md scale-[1.01]'
                          : 'bg-white text-neutral-800 border-rose-50 hover:border-pink-300'
                      }`}
                    >
                      <img
                        src={stylist.avatar}
                        alt={stylist.name}
                        className="w-10 h-10 rounded-full object-cover border border-rose-100 shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <p className="text-xs font-extrabold leading-tight">{stylist.name}</p>
                        <p className={`text-[9px] mt-0.5 font-medium leading-tight ${selectedStylistId === stylist.id ? 'text-pink-300' : 'text-neutral-500'}`}>
                          {stylist.name === 'Suraj' ? 'Hairstylist Guru' : stylist.name === 'Nisha' ? 'Nail Extension Maven' : 'Bridal Glam Specialist'}
                        </p>
                      </div>
                      {selectedStylistId === stylist.id && (
                        <span className="absolute top-2 right-2 w-2 h-2 bg-pink-500 rounded-full"></span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Date & Time Picker */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-extrabold text-neutral-500 uppercase tracking-wider mb-2">Preferred Day</label>
                  <input
                    type="date"
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full bg-white border border-rose-100 rounded-xl px-4 py-3 text-sm text-neutral-900 font-semibold focus:outline-hidden focus:ring-2 focus:ring-pink-400 focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-[#9E8B75] uppercase tracking-wider mb-2">Available Time Slot</label>
                  <select
                    value={bookingTime}
                    onChange={(e) => setBookingTime(e.target.value)}
                    className="w-full bg-white border border-rose-100 rounded-xl px-4 py-3 text-sm text-neutral-900 font-semibold focus:outline-hidden focus:ring-2 focus:ring-pink-400 focus:border-transparent transition-all cursor-pointer"
                  >
                    {timeslots.map((time) => (
                      <option key={time} value={time}>{time}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

          </div>

          {/* Right Grid: Ticket & Quote details (5 Cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative group">
              {/* Gold borders/decor background glow */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-[#D4AF37] via-rose-300 to-pink-400 rounded-4xl blur-xl opacity-20"></div>

              {/* Ticket Core */}
              <div className="relative bg-neutral-950 text-white rounded-3xl p-6 sm:p-8 border border-neutral-900 overflow-hidden shadow-2xl">
                
                {/* Decorative tickets holes */}
                <div className="absolute top-1/2 -left-4 w-8 h-8 bg-white border border-neutral-900 rounded-full z-15 -translate-y-1/2"></div>
                <div className="absolute top-1/2 -right-4 w-8 h-8 bg-white border border-neutral-900 rounded-full z-15 -translate-y-1/2"></div>

                {/* Ticket header */}
                <div className="border-b border-dashed border-neutral-800 pb-5 mb-5 text-center relative z-10">
                  <div className="inline-flex items-center gap-1 bg-pink-500/10 text-pink-400 border border-pink-500/20 px-3 py-1 rounded-full text-[10px] font-extrabold tracking-widest uppercase mb-3">
                    <Sparkles className="w-3 h-3 text-pink-400" />
                    <span>SMART BOOKING SLIP</span>
                  </div>
                  <h4 className="text-xl font-serif italic text-white tracking-wide">Pro Plus Smart Salon</h4>
                  <p className="text-[10px] tracking-widest text-neutral-400 uppercase mt-1 font-mono">Bank More, Dhanbad</p>
                </div>

                {/* Ticket Details summary */}
                <div className="space-y-4 text-xs font-sans relative z-10 pb-5 border-b border-dashed border-neutral-800">
                  <div className="flex justify-between">
                    <span className="text-neutral-400 font-semibold">Artist Selected:</span>
                    <span className="font-extrabold text-pink-300 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-pink-500"></span>
                      {selectedStylist.name}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-neutral-400 font-semibold">Target slot:</span>
                    <span className="font-bold text-white font-mono">
                      {new Date(bookingDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })} • {bookingTime}
                    </span>
                  </div>

                  {clientName && (
                    <div className="flex justify-between">
                      <span className="text-neutral-400 font-semibold">Guest Name:</span>
                      <span className="font-bold text-white">{clientName}</span>
                    </div>
                  )}

                  {selectedServices.length > 0 && (
                    <div className="pt-2">
                      <span className="text-neutral-400 font-semibold block mb-2">Service Queue ({selectedServices.length}):</span>
                      <div className="space-y-1.5 bg-white/5 p-3 rounded-xl border border-white/5 max-h-36 overflow-y-auto">
                        {selectedServices.map((s, index) => (
                          <div key={s.id} className="flex justify-between text-[11px] font-medium text-neutral-300">
                            <span className="truncate max-w-[180px]">{index + 1}. {s.name}</span>
                            <span className="font-mono text-white shrink-0 ml-1">{s.priceEstimate}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Calculation Zone */}
                <div className="py-6 space-y-4 relative z-10">
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="text-xs text-neutral-400 font-extrabold uppercase tracking-wider block">Estimated Duration</span>
                      <span className="text-sm font-extrabold text-white font-mono mt-0.5 block">{totals.price > 0 ? totals.duration : '-- mins'}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-pink-400 font-extrabold uppercase tracking-wider block">Est. Subtotal</span>
                      <span className="text-3xl font-black text-white font-mono block mt-0.5 leading-none">
                        ₹{totals.price.toLocaleString('en-IN')}+
                      </span>
                    </div>
                  </div>

                  {selectedServices.length > 0 ? (
                    <div className="space-y-3.5">
                      {/* WhatsApp text visualization block */}
                      <div className="bg-neutral-900 border border-neutral-800 p-3.5 rounded-xl text-[10px] leading-relaxed text-neutral-400 font-mono">
                        <span className="text-pink-400 font-bold block mb-1 uppercase tracking-wider flex items-center gap-1">
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>WhatsApp Prefilled Message</span>
                        </span>
                        <div className="max-h-20 overflow-y-auto">
                          Hi! I want to book my Smart Glow... {selectedServices.length} treatments with {selectedStylist.name} for ₹{totals.price.toLocaleString('en-IN')}+.
                        </div>
                      </div>

                      {/* CTA to click */}
                      <a
                        href={whatsAppLink || '#'}
                        target="_blank"
                        rel="noreferrer"
                        className="w-full text-center block bg-gradient-to-r from-emerald-500 via-green-500 to-teal-500 hover:from-pink-500 hover:to-pink-600 text-white font-black text-sm uppercase tracking-widest py-4.5 rounded-2xl shadow-xl shadow-green-950/20 scale-[1.01] hover:scale-[1.02] transform transition-all duration-300"
                      >
                        Book Your Smart Glow Now &rarr;
                      </a>
                      
                      <span className="block text-[10px] text-center text-neutral-500 leading-tight">
                        *Estimates provide safe base pricing. Specialized density or custom corrections may vary under therapist review.
                      </span>
                    </div>
                  ) : (
                    <div className="pt-2">
                      <button
                        disabled
                        className="w-full bg-neutral-900 text-neutral-600 font-bold text-xs uppercase tracking-wider py-4 rounded-xl cursor-not-allowed border border-dashed border-neutral-800"
                      >
                        Queue is Empty — Add Services First
                      </button>
                    </div>
                  )}
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
