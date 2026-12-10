import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { EXPERIENCES } from '../data/travelData';

export default function Experiences({ onOpenPlanner }) {
  return (
    <section id="experiences" className="py-24 sm:py-32 bg-white text-[#121F2B] relative transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-6 h-px bg-[var(--theme-gold)]"></span>
            <span className="text-xs uppercase tracking-[0.25em] text-[var(--theme-gold-dark)] font-semibold">
              CURATED VOYAGE MODES
            </span>
            <span className="w-6 h-px bg-[var(--theme-gold)]"></span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal text-[#121F2B] tracking-tight">
            TRAVEL YOUR WAY
          </h2>
          <p className="text-[#121F2B]/75 text-base sm:text-lg mt-4 font-light leading-relaxed">
            Every traveler holds a unique compass. Whether you seek Kedarnath's sacred alpine serenity, Manali pine ridge retreats, Goa private yacht charters, or European & Thailand luxury.
          </p>
        </div>

        {/* Dynamic Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {EXPERIENCES.map((exp) => (
            <div
              key={exp.id}
              onClick={() => onOpenPlanner(exp.title)}
              className="group relative h-96 rounded-2xl overflow-hidden cursor-pointer border border-[#121F2B]/10 hover:border-[var(--theme-gold)] transition-all duration-500 shadow-md hover:shadow-2xl hover:-translate-y-2 flex flex-col justify-end p-6"
            >
              <img
                src={exp.image}
                alt={exp.title}
                className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
              />

              {/* Luminous Vignette Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent transition-opacity duration-500 group-hover:opacity-95"></div>

              <div className="absolute top-5 left-5 z-10 w-9 h-9 rounded-full bg-[#121F2B]/85 backdrop-blur-md border border-[var(--theme-border-gold)] flex items-center justify-center text-[var(--theme-gold)] transition-all duration-300 group-hover:border-[var(--theme-gold)] group-hover:scale-105">
                <Sparkles className="w-4 h-4" />
              </div>

              <div className="relative z-10 text-left transition-transform duration-500 group-hover:-translate-y-1">
                <div className="text-[10px] uppercase tracking-[0.25em] text-[var(--theme-gold-light)] font-semibold mb-1">
                  {exp.subtitle}
                </div>

                <h3 className="font-serif text-2xl font-normal text-white mb-2">
                  {exp.title}
                </h3>

                <p className="text-xs text-white/80 font-light leading-relaxed line-clamp-2 mb-4">
                  {exp.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4 opacity-85 group-hover:opacity-100 transition-opacity">
                  {exp.highlights.slice(0, 2).map((hl, i) => (
                    <span key={i} className="text-[10px] tracking-wider px-2 py-0.5 rounded bg-black/50 text-white/90 border border-white/10 backdrop-blur-sm">
                      {hl}
                    </span>
                  ))}
                </div>

                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[var(--theme-gold-light)] group-hover:text-white transition-colors">
                  <span>Plan This Style</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
