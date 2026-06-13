import { useState, useCallback } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Difference from './components/Difference';
import Services from './components/Services';
import BookingCalculator from './components/BookingCalculator';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import Footer from './components/Footer';
import { ServiceItem } from './types';

export default function App() {
  // State tracking which service IDs have been selected by the client
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([]);

  // Toggle service selection
  const handleToggleService = useCallback((service: ServiceItem) => {
    setSelectedServiceIds((prev) => {
      if (prev.includes(service.id)) {
        return prev.filter((id) => id !== service.id);
      } else {
        return [...prev, service.id];
      }
    });
  }, []);

  // Clear all selections
  const handleClearServices = useCallback(() => {
    setSelectedServiceIds([]);
  }, []);

  // Smooth scroll handler to booking calculator anchor
  const handleScrollToBooking = useCallback(() => {
    const el = document.getElementById('booking-calculator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div id="pro-plus-smart-salon-theme" className="min-h-screen bg-rose-50/10 text-neutral-900 scroll-smooth antialiased">
      {/* 1. Header Navigation Bar */}
      <Header onBookClick={handleScrollToBooking} />

      <main>
        {/* 2. Hero Section */}
        <Hero onBookClick={handleScrollToBooking} />

        {/* 3. The Smart Difference Features Grid */}
        <Difference />

        {/* 4. Categorized Service Menu Showcase */}
        <Services
          onAddService={handleToggleService}
          selectedServiceIds={selectedServiceIds}
        />

        {/* 5. Interactive Booking Ticket & Price Calculator */}
        <BookingCalculator
          selectedServiceIds={selectedServiceIds}
          onToggleService={handleToggleService}
          onClearServices={handleClearServices}
        />

        {/* 6. Why Choose Us / Star Rating Evidence Section */}
        <WhyChooseUs />

        {/* 7. Gallery / Trending transformations */}
        <Gallery />
      </main>

      {/* 8. Contact & Social Footer */}
      <Footer />
    </div>
  );
}
