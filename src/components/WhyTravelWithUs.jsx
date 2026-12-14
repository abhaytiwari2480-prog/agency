import React from 'react';
import { 
  Users, 
  ShieldCheck, 
  GraduationCap, 
  Bike, 
  Percent,
  BadgeCheck,
  Sparkles,
  CheckCircle2
} from 'lucide-react';

export default function WhyTravelWithUs({ onOpenPlanner }) {
  const leftFeatures = [
    {
      id: 'student-community',
      title: 'Nagpur’s Own Student Travel Community.',
      description: 'Born out of a passionate student community in Nagpur, Aura Thrills connects college travelers & young explorers across India for safe, unforgettable group & custom expeditions.',
      icon: Users,
    },
    {
      id: 'verified-agencies',
      title: 'Only Audited & Trusted Agencies Onboarded.',
      description: 'With hundreds of agencies in the market, choosing the right one is confusing. We tie up with top Pan-India operators only after strict safety, stay, and track-record verification.',
      icon: BadgeCheck,
    },
    {
      id: 'zero-fraud',
      title: 'Zero Fraud. Zero Price Confusion.',
      description: 'Students often face inflated rates or unreliable operators. We standardize transparent pricing, eliminate scam risk, and ensure what you book is 100% what you get.',
      icon: ShieldCheck,
    },
  ];

  const rightFeatures = [
    {
      id: 'commission-discount',
      title: '50% Commission Returned as Student Discount.',
      description: 'Whenever we earn a partner commission from our tie-up agencies, we pass 50% of that commission straight back to students as an instant price discount — best deals guaranteed.',
      icon: Percent,
    },
    {
      id: 'no-confusion',
      title: 'Easy Agency Selection, Best Value Trips.',
      description: 'Stop worrying about which operator to trust for Manali, Spiti, Ladakh, or Kerala. Pick any verified route and get our student community protection & lowest vetted price.',
      icon: GraduationCap,
    },
    {
      id: 'bike-trek-expeditions',
      title: 'Treks, Royal Enfield Bike Trips & Custom Tours.',
      description: 'From Himalayan crossover treks and high-altitude Ladakh/Spiti bike expeditions to customized National & International trips, travel with road captains and 24/7 support.',
      icon: Bike,
    },
  ];

  return (
    <section id="why-travel" className="py-12 sm:py-20 bg-[#FAFBFD] text-[#1E293B] relative overflow-hidden border-t border-slate-200/60">
      {/* Subtle Clean Background Grid Pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02] bg-[radial-gradient(#1E293B_1px,transparent_1px)] [background-size:24px_24px]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-100 border border-slate-200/80 text-slate-600 text-[10px] sm:text-[11px] font-semibold tracking-widest uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5 text-sky-600" />
            <span>NAGPUR'S STUDENT TRAVEL PLATFORM</span>
          </div>
          <h2 className="font-sans text-2xl sm:text-3xl md:text-4xl font-bold text-[#1E293B] tracking-tight leading-tight">
            Why Travel With Aura Thrills?
          </h2>
          <p className="mt-2.5 sm:mt-3 text-slate-500 text-xs sm:text-base font-normal leading-relaxed">
            India’s trusted student community platform: we strictly analyze & partner with verified agencies to end fraud & price confusion — and give <span className="font-semibold text-slate-700">50% of our commission back to students</span> as an instant discount.
          </p>
        </div>

        {/* 3-Column Layout: Left 3 Points | Center Genuine Bike Photo | Right 3 Points */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-center">
          
          {/* Left 3 Features */}
          <div className="lg:col-span-4 space-y-3.5 sm:space-y-6 order-2 lg:order-1 text-left">
            {leftFeatures.map((feat) => {
              const IconComponent = feat.icon;
              return (
                <div key={feat.id} className="group flex items-start gap-3.5 p-3.5 rounded-2xl bg-white lg:bg-transparent border border-slate-200/60 lg:border-transparent hover:bg-white hover:border-slate-200/80 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 border border-sky-200/60 flex items-center justify-center shrink-0 group-hover:bg-sky-100/80 transition-all duration-300">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-sans text-sm sm:text-base font-semibold text-[#1E293B] leading-snug tracking-tight">
                      {feat.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-[13px] text-slate-500 leading-relaxed font-normal">
                      {feat.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Center Visual: Genuine Himalayan Adventure Bike Expedition Photo */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center order-1 lg:order-2 px-1 sm:px-2">
            <div className="relative group max-w-[300px] sm:max-w-sm w-full">
              <div className="relative overflow-hidden rounded-2xl bg-slate-200 border border-slate-200/80 shadow-[0_10px_28px_rgba(15,23,42,0.08)] aspect-[4/5]">
                <img
                  src="/aura-trills-bike-expedition.jpg"
                  alt="Aura Thrills Himalayan Bike and Trek Expeditions"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-103"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-slate-950/10 to-transparent pointer-events-none" />
                
                {/* Soft Floating Trust Pill */}
                <div className="absolute bottom-3 left-3 right-3 bg-white/90 backdrop-blur-md rounded-xl p-2.5 border border-white/70 shadow-sm flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 text-left">
                    <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 border border-sky-200/70 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-800 leading-tight">
                        50% Commission Back
                      </div>
                      <div className="text-[10.5px] text-slate-500 font-normal">
                        Zero-Fraud Verified Partners
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-sky-700 bg-sky-50 px-2 py-0.5 rounded-full border border-sky-200/70 shrink-0">
                    Student First
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right 3 Features */}
          <div className="lg:col-span-4 space-y-3.5 sm:space-y-6 order-3 text-left">
            {rightFeatures.map((feat) => {
              const IconComponent = feat.icon;
              return (
                <div key={feat.id} className="group flex items-start gap-3.5 p-3.5 rounded-2xl bg-white lg:bg-transparent border border-slate-200/60 lg:border-transparent hover:bg-white hover:border-slate-200/80 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 border border-sky-200/60 flex items-center justify-center shrink-0 group-hover:bg-sky-100/80 transition-all duration-300">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-sans text-sm sm:text-base font-semibold text-[#1E293B] leading-snug tracking-tight">
                      {feat.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-[13px] text-slate-500 leading-relaxed font-normal">
                      {feat.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
