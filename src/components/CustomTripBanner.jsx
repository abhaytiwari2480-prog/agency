import React from 'react';
import { Compass, Sparkles, MessageCircle, MapPin, Calendar, ShieldCheck, ArrowRight } from 'lucide-react';

export default function CustomTripBanner({ onOpenPlanner, onTalkToExpert }) {
  return (
    <section className="py-12 sm:py-16 bg-[#F8FAFC] relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 relative z-10">
        
        {/* Main Luxury Customization Box */}
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#0B1528] via-[#0F1E36] to-[#0A1220] text-white p-6 sm:p-10 md:p-14 border border-amber-400/30 shadow-[0_20px_60px_rgba(11,21,40,0.35)]">
          
          {/* Subtle Ambient Glow and Background Accents */}
          <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-amber-400/10 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-sky-500/10 blur-3xl pointer-events-none" />
          
          {/* Watermark Compass Decoration */}
          <div className="absolute right-4 bottom-4 text-white/[0.03] pointer-events-none select-none">
            <Compass className="w-64 h-64 sm:w-80 sm:h-80 -rotate-12" />
          </div>

          <div className="relative z-10">
            
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/15 border border-amber-400/40 text-amber-300 text-xs font-bold tracking-widest uppercase mb-4 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>100% Bespoke & Customized Travel</span>
            </div>

            {/* Main Headline */}
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-sans font-black tracking-tight text-white leading-tight max-w-3xl">
              Don’t See Your Destination? <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-amber-300 via-amber-200 to-white bg-clip-text text-transparent">
                We Plan & Manage Every Trip Anywhere You Want.
              </span>
            </h2>

            {/* Explanatory Paragraph in Clean, Luxury English */}
            <p className="mt-3 sm:mt-4 text-white/85 text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed">
              Even if your dream destination or package isn’t listed on our website — <strong className="text-white font-semibold">every journey at Aura Thrills is 100% tailor-made</strong>. Wherever you wish to explore across India or worldwide, our specialists design and coordinate the complete expedition tailored to your dates, private stays, and preferences.
            </p>

            {/* 3 Value Highlights Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6 sm:my-8 pt-6 border-t border-white/10">
              
              <div className="flex items-start space-x-3 bg-white/5 rounded-2xl p-3.5 border border-white/10 backdrop-blur-sm">
                <div className="w-9 h-9 rounded-xl bg-amber-400/20 text-amber-300 flex items-center justify-center shrink-0 border border-amber-400/30">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Any Destination</h4>
                  <p className="text-xs text-white/70 mt-0.5 leading-snug">
                    Uncharted valleys, private beaches, offbeat trails, or iconic routes.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3 bg-white/5 rounded-2xl p-3.5 border border-white/10 backdrop-blur-sm">
                <div className="w-9 h-9 rounded-xl bg-sky-400/20 text-sky-300 flex items-center justify-center shrink-0 border border-sky-400/30">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Your Dates & Pace</h4>
                  <p className="text-xs text-white/70 mt-0.5 leading-snug">
                    Zero fixed rules. Solo, duo, family, or corporate private groups.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3 bg-white/5 rounded-2xl p-3.5 border border-white/10 backdrop-blur-sm">
                <div className="w-9 h-9 rounded-xl bg-emerald-400/20 text-emerald-300 flex items-center justify-center shrink-0 border border-emerald-400/30">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Complete Management</h4>
                  <p className="text-xs text-white/70 mt-0.5 leading-snug">
                    Handpicked stays, 4x4 private transport, permits, & 24/7 liaison.
                  </p>
                </div>
              </div>

            </div>

            {/* Action Buttons Row */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              
              {/* WhatsApp Direct Inquiry Button */}
              <a
                href="https://wa.me/918446345207?text=Hello%20Aura%20Thrills,%20I%20want%20to%20plan%20a%20customized%20trip%20to%20a%20destination%20not%20listed%20on%20the%20website.%20Please%20help%20me%20design%20an%20itinerary."
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm tracking-wide flex items-center space-x-2.5 shadow-lg shadow-emerald-950/40 hover:scale-105 active:scale-95 transition-all duration-300 border border-emerald-400/30"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Tell Us Your Dream Destination (WhatsApp)</span>
              </a>

              {/* Concierge Planner Modal Button */}
              <button
                onClick={onOpenPlanner}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[var(--theme-gold,#D4AF37)] to-amber-500 text-slate-950 font-bold text-sm tracking-wide flex items-center space-x-2 shadow-lg shadow-amber-500/20 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
              >
                <span>Request Custom Itinerary</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}