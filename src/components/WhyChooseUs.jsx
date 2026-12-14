import React from 'react';
import { 
  Sparkles, 
  Users, 
  HeartHandshake, 
  Camera, 
  GraduationCap, 
  Percent, 
  ShieldCheck, 
  Gift, 
  Stethoscope, 
  Smile, 
  ArrowRight,
  Flame
} from 'lucide-react';

export default function WhyChooseUs() {
  const pillars = [
    {
      num: '01',
      title: 'Shared Moments, Amplified Joy',
      description: 'Every adventure is better when shared. Group travel turns ordinary trips into extraordinary memories that linger long after you\'re home.',
      icon: Smile,
      badgeColor: 'bg-emerald-500/15 text-emerald-600 border-emerald-500/30'
    },
    {
      num: '02',
      title: 'Connections That Go Deeper',
      description: 'Our journeys bring people together. Each traveler becomes part of a story — creating bonds that feel like they were always meant to be.',
      icon: HeartHandshake,
      badgeColor: 'bg-blue-500/15 text-blue-600 border-blue-500/30'
    },
    {
      num: '03',
      title: 'Memories That Stay Long After',
      description: 'It\'s not just about where you go. Stories, friendships, and experiences that live on well beyond the trip itself.',
      icon: Camera,
      badgeColor: 'bg-amber-500/15 text-amber-600 border-amber-500/30'
    }
  ];

  const uniquePerks = [
    {
      icon: GraduationCap,
      tag: 'STUDENT EXCLUSIVE',
      title: 'Student Surprise & Youth Privileges',
      description: 'Flat 10% instant discount with college ID, complimentary thermal flask & trek pack, free summit photo certificate, and surprise bonfire celebrations.',
      badge: 'Student Special'
    },
    {
      icon: Percent,
      tag: 'SAVINGS PERK',
      title: 'Extra Group & Early-Bird Discounts',
      description: 'Flat ₹3,000 to ₹5,000 off per booking for groups of 3+ or early-bird bookings, plus zero cancellation fee before 30 days.',
      badge: 'Group Discount'
    },
    {
      icon: Users,
      tag: 'NO EXTRA CHARGE',
      title: '100% Solo-Friendly (Zero Single Supplement)',
      description: 'Verified room-sharing options and solo-friendly cohorts so solo travelers connect, make friends, and never pay forced extra fees.',
      badge: 'Solo Friendly'
    },
    {
      icon: Camera,
      tag: 'FREE MEMORIES',
      title: 'Complimentary 4K Drone & GoPro Content',
      description: 'Professional high-altitude drone shots and reels edited and gifted to you after the journey so your memories are cinematic and unforgettable.',
      badge: '4K Footage Included'
    },
    {
      icon: Stethoscope,
      tag: 'SAFETY FIRST',
      title: 'Certified Captains with Oxygen & First-Aid',
      description: 'Every high-altitude expedition is accompanied by certified mountain leaders carrying portable medical oxygen cylinders and wilderness medical kits.',
      badge: 'Safety Certified'
    },
    {
      icon: Gift,
      tag: 'WELCOME SURPRISE',
      title: 'Aura Thrills Welcome Hamper & Keepsake',
      description: 'Custom insulated mountain bottle, thermal headwear, energy packs, and handcrafted local artisan keepsake presented upon arrival.',
      badge: 'Free Welcome Kit'
    }
  ];

  return (
    <section id="why-us" className="py-24 sm:py-32 bg-[#121F2B] text-white relative overflow-hidden transition-colors duration-500">
      {/* Background Ambient Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[var(--theme-gold)]/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-900/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 sm:px-12 relative z-10">
        {/* SECTION 1: Header (Matching User Screenshot 4) */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-[11px] uppercase tracking-[0.28em] text-[var(--theme-gold)] font-bold mb-3 flex items-center justify-center gap-2">
            <span className="w-6 h-px bg-[var(--theme-gold)]"></span>
            <span>WHY TRAVEL WITH AURA THRILLS</span>
            <span className="w-6 h-px bg-[var(--theme-gold)]"></span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-tight">
            Experiences that Last <span className="text-[var(--theme-gold)]">Beyond the Trip</span>
          </h2>
        </div>

        {/* 3 Pillar Cards (01, 02, 03 - Exact Layout from Screenshot 4) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.num}
                className="group relative bg-[#182736]/90 hover:bg-[#1E3144] rounded-2xl p-8 border border-white/10 hover:border-[var(--theme-gold)] transition-all duration-500 shadow-xl hover:-translate-y-1.5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs uppercase tracking-widest text-[var(--theme-gold)] font-semibold">
                      {item.num}
                    </span>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${item.badgeColor}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="font-sans text-xl font-bold text-white mb-3 group-hover:text-[var(--theme-gold)] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-sm text-white/70 font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* 4 Impact Stats Strip (Exact Layout from Screenshot 4) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 py-10 border-y border-white/10 mb-24">
          <div className="text-left">
            <div className="font-sans text-4xl sm:text-5xl font-extrabold text-white">100%</div>
            <div className="text-sm font-bold text-white mt-1">Hassle-Free</div>
            <div className="text-xs text-white/60 font-light mt-0.5">Every detail handled for you</div>
          </div>

          <div className="text-left">
            <div className="font-sans text-4xl sm:text-5xl font-extrabold text-white">5+</div>
            <div className="text-sm font-bold text-white mt-1">Years Planning</div>
            <div className="text-xs text-white/60 font-light mt-0.5">Expert-crafted journeys</div>
          </div>

          <div className="text-left">
            <div className="font-sans text-4xl sm:text-5xl font-extrabold text-white">70%</div>
            <div className="text-sm font-bold text-white mt-1">Return Rate</div>
            <div className="text-xs text-white/60 font-light mt-0.5">Travelers who come back</div>
          </div>

          <div className="text-left">
            <div className="font-sans text-4xl sm:text-5xl font-extrabold text-white">10k+</div>
            <div className="text-sm font-bold text-white mt-1">Friendships Made</div>
            <div className="text-xs text-white/60 font-light mt-0.5">Lifelong bonds on every trip</div>
          </div>
        </div>

        {/* SECTION 2: WHAT MAKES AURA THRILLS UNIQUE (Special Discounts, Student Surprise & Exclusive Perks) */}
        <div className="mt-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[var(--theme-gold)] font-bold mb-2">
                <Sparkles className="w-4 h-4" />
                <span>EXCLUSIVELY WITH AURA THRILLS</span>
              </div>
              <h3 className="font-sans text-3xl sm:text-4xl font-bold text-white">
                Unique Advantages You Won’t Find Anywhere Else
              </h3>
            </div>
            <div className="text-sm text-white/70 max-w-md font-light">
              From our famous Student Surprise Packs to Group Perks and complimentary 4K drone cinematography.
            </div>
          </div>

          {/* 6 Unique Perks Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {uniquePerks.map((perk, i) => {
              const Icon = perk.icon;
              return (
                <div
                  key={i}
                  className="bg-[#182736]/70 hover:bg-[#1E3144] rounded-2xl p-6 border border-white/10 hover:border-[var(--theme-gold)]/70 transition-all duration-300 shadow-lg flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-[var(--theme-gold)]/15 border border-[var(--theme-gold)]/30 flex items-center justify-center text-[var(--theme-gold)] group-hover:scale-105 transition-transform">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full bg-white/5 text-[var(--theme-gold)] border border-white/10">
                        {perk.badge}
                      </span>
                    </div>

                    <div className="text-[10px] uppercase tracking-widest text-white/50 font-semibold mb-1">
                      {perk.tag}
                    </div>

                    <h4 className="font-sans text-lg font-bold text-white mb-2 group-hover:text-[var(--theme-gold)] transition-colors">
                      {perk.title}
                    </h4>

                    <p className="text-xs text-white/70 font-light leading-relaxed">
                      {perk.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-white/10 flex items-center text-[11px] text-[var(--theme-gold)] font-semibold gap-1.5">
                    <span>Included on Every Journey</span>
                    <Sparkles className="w-3 h-3" />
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
