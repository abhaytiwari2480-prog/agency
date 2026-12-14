import React from 'react';
import { ArrowRight, PhoneCall, Sparkles } from 'lucide-react';

export default function FinalCTA({ onPlanJourney }) {
  const talkToExpertWhatsApp = `https://wa.me/918446345207?text=${encodeURIComponent(
    'Hello Aura Thrills! I want to talk with you regarding a trip enquiry. Please share a good time or reply here.'
  )}`;

  return (
    <section className="relative min-h-[420px] md:min-h-[460px] lg:min-h-[520px] max-h-[600px] flex items-center justify-center bg-[#F9FAFB] text-white overflow-hidden transition-colors duration-500">
      {/* Crisp High-Res Himalayan River & Peaks Vista with Seamless Top & Bottom Edge Blends */}
      <div className="absolute inset-0 z-0">
        <img
          src="/spiti-valley-new.jpg"
          alt="Turquoise Himalayan river winding through scenic Spiti mountain valley"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-center"
        />
        {/* Balanced atmospheric readability scrim keeping peaks & river vibrant while keeping white text sharp */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/35 via-slate-900/50 to-slate-950/65"></div>
        {/* Seamless Top Fade from Testimonials (#F8FAFC) */}
        <div className="absolute inset-x-0 top-0 h-20 sm:h-28 bg-gradient-to-b from-[#F8FAFC] via-[#F8FAFC]/65 to-transparent pointer-events-none"></div>
        {/* Subtle Bottom Fade into Footer (#EEF6FD) */}
        <div className="absolute inset-x-0 bottom-0 h-16 sm:h-24 bg-gradient-to-t from-[#EEF6FD] via-[#EEF6FD]/45 to-transparent pointer-events-none"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-12 py-14 sm:py-20 text-center">
        {/* Clean Coastal-Sky Frosted Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/60 bg-white/90 backdrop-blur-md shadow-sm mb-5 sm:mb-7">
          <Sparkles className="w-3.5 h-3.5 text-[#0369A1]" />
          <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0369A1]">
            TIMELESS EXPEDITIONS AWAIT
          </span>
        </div>

        {/* Clean Crisp Title Matching Website Typography */}
        <h2 className="font-sans text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.08] text-white drop-shadow-[0_2px_18px_rgba(15,23,42,0.5)] mb-4 sm:mb-5">
          The World Is Waiting.
        </h2>

        {/* Supporting Text */}
        <p className="text-sm sm:text-lg text-white/90 font-normal max-w-xl mx-auto leading-relaxed mb-8 sm:mb-10 drop-shadow-xs">
          Wherever you're dreaming of going, we'll help you get there with verified partners, seamless stays, and memories that endure forever.
        </p>

        {/* Action Buttons in Site Theme (Ocean Blue + Crisp White) */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
          <button
            onClick={onPlanJourney}
            className="w-full sm:w-auto group inline-flex items-center justify-center gap-2.5 bg-[#0284C7] hover:bg-[#0369A1] text-white font-semibold text-xs sm:text-sm uppercase tracking-[0.16em] px-7 sm:px-8 py-3.5 rounded-full transition-all duration-300 shadow-lg hover:-translate-y-0.5 cursor-pointer"
          >
            <span>Plan My Journey</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>

          <a
            href={talkToExpertWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-white/95 hover:bg-white text-slate-900 border border-white/70 font-semibold text-xs sm:text-sm uppercase tracking-[0.16em] px-7 sm:px-8 py-3.5 rounded-full transition-all duration-300 shadow-md hover:-translate-y-0.5 cursor-pointer"
          >
            <PhoneCall className="w-4 h-4 text-[#0369A1]" />
            <span>Talk to an Expert</span>
          </a>
        </div>
      </div>
    </section>
  );
}
