import React from 'react';
import { 
  ShieldCheck, 
  GraduationCap, 
  Star, 
  MessageCircle, 
  Sparkles, 
  CheckCircle2,
  Users
} from 'lucide-react';

export default function TrustAndApproach({ onOpenPlanner }) {
  const trustPoints = [
    {
      title: '12,000+ Young Explorers Guided',
      desc: 'Trusted by college students, solo adventurers, and friend circles across India.',
      icon: Users,
    },
    {
      title: 'Certified Mountain Captains',
      desc: 'Every trip led by mountaineering-certified locals with first aid and altitude expertise.',
      icon: ShieldCheck,
    },
    {
      title: 'Extra Student Concessions',
      desc: 'Special budget-friendly rates and flexible booking policies with valid college IDs.',
      icon: GraduationCap,
    },
    {
      title: '4.96 / 5 Verified Ratings',
      desc: 'Exceptional reviews on safety, stay hygiene, wholesome meals, and warm hospitality.',
      icon: Star,
    },
  ];

  return (
    <section id="trust-approach" className="py-16 sm:py-24 bg-[#FAFDFB] text-[#0F172A] relative overflow-hidden border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* LEFT: Authentic Himalayan Camping Photo (Different from user reference, authentic & inspiring) */}
          <div className="lg:col-span-6 relative">
            <div className="relative group">
              {/* Artistic Background Soft Glow */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-emerald-200/40 via-sky-200/30 to-amber-200/30 rounded-3xl blur-2xl opacity-70 group-hover:opacity-100 transition-opacity duration-700" />
              
              {/* Photo Frame with Elegant Rounded Mask */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-emerald-900/10 bg-slate-900 aspect-[4/3] sm:aspect-[16/11]">
                <img
                  src="https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=1200&q=85"
                  alt="Young travelers camping in the Himalayas with Aura Thrills"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                
                {/* Subtle Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10 pointer-events-none" />

                {/* Floating On-Photo Badge */}
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 bg-white/95 backdrop-blur-md rounded-2xl p-3.5 sm:p-4 border border-white/60 shadow-lg flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-sm font-bold text-sm">
                      4.9★
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm font-bold text-slate-900">
                        Top Rated Himalayan Travel Community
                      </div>
                      <div className="text-[11px] text-slate-500 font-medium">
                        Based on 500+ student & traveler verified stories
                      </div>
                    </div>
                  </div>
                  <span className="hidden sm:inline-flex text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200/80">
                    Verified Safe
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Our Approach & Trust Building Content */}
          <div className="lg:col-span-6 space-y-6 text-left">
            
            {/* Small Top Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-300/80 text-amber-800 text-[11px] font-bold tracking-widest uppercase shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>OUR APPROACH & TRUST PROMISE</span>
            </div>

            {/* Main Headline */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#132B20] tracking-tight leading-[1.12]">
              Go Beyond Travel. <br className="hidden sm:inline" />
              Experience the Real Himalayas.
            </h2>

            {/* Paragraph */}
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-normal">
              We design experience-first journeys led by locals who call these mountains home. Small groups, safe planning, transparent pricing, and real connections — so you don’t just travel, you feel it.
            </p>

            {/* Iconic Dark Green Trust Box (Exact match to Image 3) */}
            <div className="bg-[#1C4E3A] rounded-2xl p-5 sm:p-6 text-white shadow-xl border border-emerald-800 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
              <div className="text-4xl sm:text-5xl font-black text-amber-400 tracking-tight shrink-0 drop-shadow-sm font-sans">
                100%
              </div>
              <div className="border-t sm:border-t-0 sm:border-l border-emerald-600/60 pt-3 sm:pt-0 sm:pl-6 text-left">
                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight leading-snug">
                  Safety You Can Trust
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-emerald-100/90 leading-relaxed font-normal">
                  Small groups, certified expert guides, vetted high-altitude drivers, and well-planned itineraries on every single journey.
                </p>
              </div>
            </div>

            {/* 4 Trust Points Grid for Customers & Students */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {trustPoints.map((pt, idx) => {
                const Icon = pt.icon;
                return (
                  <div 
                    key={idx}
                    className="p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-xs flex items-start gap-3 hover:border-emerald-300 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-100">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm font-bold text-[#132B20]">
                        {pt.title}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                        {pt.desc}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Action CTA Row */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="https://wa.me/918446345207?text=Hello%20Aura%20Thrills,%20I%20want%20to%20plan%20a%20safe%20and%20memorable%20Himalayan%20trip%20with%20your%20team."
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md hover:-translate-y-0.5 flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Talk To Mountain Expert</span>
              </a>

              <button
                onClick={onOpenPlanner}
                className="px-6 py-3 rounded-xl bg-[#0F172A] hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md hover:-translate-y-0.5 cursor-pointer"
              >
                Plan Your Journey →
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
