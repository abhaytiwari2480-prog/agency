import React, { useState } from 'react';
import { Sparkles, Compass, Sliders, ShieldCheck, ArrowRight } from 'lucide-react';
import { TIMELINE_STEPS } from '../data/travelData';

export default function HowItWorks({ onOpenPlanner }) {
  const [activeStep, setActiveStep] = useState(0);

  const icons = [Sparkles, Compass, Sliders, ShieldCheck];

  return (
    <section className="py-24 sm:py-32 bg-white text-[#0F172A] relative overflow-hidden transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-6 h-px bg-[var(--theme-gold)]"></span>
            <span className="text-xs uppercase tracking-[0.25em] text-[var(--theme-gold-dark)] font-semibold">
              THE BESPOKE METHOD
            </span>
            <span className="w-6 h-px bg-[var(--theme-gold)]"></span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal text-[#121F2B] tracking-tight">
            HOW IT WORKS
          </h2>
          <p className="text-[#121F2B]/70 text-base sm:text-lg mt-4 font-light leading-relaxed">
            From your earliest daydream to the moment you step through your front door, our four-stage journey orchestrates seamless perfection.
          </p>
        </div>

        {/* Step Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {TIMELINE_STEPS.map((step, idx) => {
            const IconComponent = icons[idx];
            const isCurrent = activeStep === idx;

            return (
              <div
                key={step.step}
                onMouseEnter={() => setActiveStep(idx)}
                className={`relative rounded-2xl p-8 transition-all duration-500 cursor-pointer border flex flex-col justify-between ${
                  isCurrent
                    ? 'bg-white border-[var(--theme-gold)] shadow-xl -translate-y-2'
                    : 'bg-white/80 border-[#121F2B]/10 hover:border-[var(--theme-gold)]/60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                      isCurrent
                        ? 'bg-[var(--theme-gold)] text-white shadow-md'
                        : 'bg-[#FBF9F5] text-[var(--theme-gold-dark)]'
                    }`}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="font-serif text-3xl font-light text-[var(--theme-gold)]/50">
                      {step.step}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-normal text-[#121F2B] mb-2">
                    {step.title}
                  </h3>

                  <div className="text-xs uppercase tracking-[0.16em] text-[var(--theme-gold-dark)] font-semibold mb-3">
                    {step.subtitle}
                  </div>

                  <p className="text-xs text-[#121F2B]/70 font-light leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-[#121F2B]/10 flex items-center justify-between text-[11px] text-[#121F2B]/60">
                  <span>Step {step.step} of 04</span>
                  <div className={`w-2 h-2 rounded-full ${isCurrent ? 'bg-[var(--theme-gold)] animate-ping' : 'bg-gray-300'}`}></div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Prompt */}
        <div className="text-center mt-16">
          <button
            onClick={() => onOpenPlanner()}
            className="inline-flex items-center gap-2 bg-[#121F2B] hover:bg-[var(--theme-gold)] hover:text-[#121F2B] text-white font-semibold text-xs uppercase tracking-[0.2em] px-8 py-4 rounded-lg transition-all duration-300 shadow-md hover:-translate-y-0.5 cursor-pointer"
          >
            <span>Begin Your Journey Creation</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
