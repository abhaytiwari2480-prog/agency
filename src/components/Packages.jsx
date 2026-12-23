import React, { useState } from 'react';
import { DESTINATIONS, PACKAGES } from '../data/travelData';
import InteractiveDotsCanvas from './InteractiveDotsCanvas';
import { 
  ArrowUpRight, 
  GraduationCap, 
  Globe, 
  MessageCircle,
  SlidersHorizontal,
  Search,
  X,
  Gamepad2
} from 'lucide-react';

const PACKAGE_CATEGORY_TABS = [
  {
    id: 'all',
    label: 'Famous Packages',
    destIds: [
      'manali', 'kerala', 'spiti', 'ladakh',
      'kashmir', 'goa',
      'ooty', 'darjeeling', 'rishikesh', 'varanasi', 'shimla', 'konkan'
    ]
  },
  {
    id: 'north',
    label: 'North India',
    destIds: ['manali', 'spiti', 'kashmir', 'ladakh', 'shimla', 'rishikesh', 'varanasi']
  },
  {
    id: 'west-central',
    label: 'West & Central',
    destIds: ['goa', 'udaipur', 'konkan', 'pachmarhi']
  },
  {
    id: 'south',
    label: 'South India',
    destIds: ['kerala', 'coorg', 'ooty']
  },
  {
    id: 'east-northeast',
    label: 'East & Northeast',
    destIds: ['meghalaya', 'darjeeling']
  }
];

const POPULAR_PACKAGES_CONFIG = [
  {
    pkgId: 'pkg-manali-kasol-6d',
    title: 'Manali, Kasol & Kullu',
    durationBadge: '6D / 5N',
    priceINR: 7999,
    badge: 'Best Seller'
  },
  {
    pkgId: 'pkg-goa-4d',
    title: 'Go Goa',
    durationBadge: '4D / 3N',
    priceINR: 10999,
    badge: ''
  },
  {
    pkgId: 'pkg-kerala-4n5d',
    title: 'Heavenly Kerala',
    durationBadge: '5D / 4N',
    priceINR: 13999,
    badge: ''
  },
  {
    pkgId: 'pkg-manali-kasol-amritsar-7d',
    title: 'Manali, Kasol & Amritsar',
    durationBadge: '7D / 6N',
    priceINR: 11999,
    badge: ''
  }
];

export default function Packages({ onSelectDestination, onSelectPackage, onOpenPlanner }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const getTripCount = (destId) => {
    return PACKAGES.filter(p => p.destinationId === destId).length;
  };

  const currentTab = PACKAGE_CATEGORY_TABS.find(t => t.id === activeCategory) || PACKAGE_CATEGORY_TABS[0];
  const trimmedQuery = searchQuery.trim().toLowerCase();

  // When searching, search across ALL destinations (including regional & niche ones like Coorg, Udaipur, etc.)
  // and place exact/prefix name matches first at the top.
  const filteredDestinations = trimmedQuery
    ? DESTINATIONS
        .map((dest) => {
          const name = dest.name.toLowerCase();
          const tagline = (dest.tagline || '').toLowerCase();
          const headline = (dest.headline || '').toLowerCase();
          const desc = (dest.description || '').toLowerCase();
          const country = (dest.country || '').toLowerCase();

          let score = 0;
          if (name === trimmedQuery) score = 5;
          else if (name.startsWith(trimmedQuery)) score = 4;
          else if (name.includes(trimmedQuery)) score = 3;
          else if (headline.includes(trimmedQuery) || tagline.includes(trimmedQuery)) score = 2;
          else if (desc.includes(trimmedQuery) || country.includes(trimmedQuery)) score = 1;

          return { dest, score };
        })
        .filter((item) => item.score > 0)
        .sort((a, b) => b.score - a.score)
        .map((item) => item.dest)
    : DESTINATIONS.filter(dest =>
        dest.region === 'india' && currentTab.destIds.includes(dest.id)
      ).sort((a, b) => currentTab.destIds.indexOf(a.id) - currentTab.destIds.indexOf(b.id));

  return (
    <section id="packages" className="pt-6 sm:pt-8 pb-6 sm:pb-8 bg-[#F9FAFB] text-[#111827] relative overflow-visible transition-colors duration-500">
      {/* Interactive Mouse-Reactive Animated Dots Canvas */}
      <InteractiveDotsCanvas />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 relative z-20">
        
        {/* Minimalist Unified Utility Bar — Soft Restrained Color Accents (Sage Emerald + Coastal Sky + Squad Arena Indigo) */}
        <div className="mb-8 sm:mb-10 bg-white rounded-2xl border border-slate-200/85 shadow-[0_8px_28px_rgba(15,23,42,0.05)] grid grid-cols-1 md:grid-cols-2 overflow-hidden">
          
          {/* Action 1: Student Discount */}
          <a
            href={`https://wa.me/918446345207?text=${encodeURIComponent(
              'Hello Aura Thrills! I want to know more about the Student Discount on your packages.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="order-1 border-b md:border-r border-slate-200/75 group px-4 py-3.5 sm:px-6 sm:py-4 bg-emerald-50/35 hover:bg-emerald-50/75 transition-colors flex items-center justify-between gap-2.5 sm:gap-4"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-full bg-emerald-100/80 text-emerald-700 border border-emerald-200/60 flex items-center justify-center shrink-0 group-hover:bg-emerald-600 group-hover:text-white group-hover:border-emerald-600 transition-colors">
                <GraduationCap className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.14em] text-emerald-700 block">
                  College &amp; Student Exclusive
                </span>
                <h2 className="font-sans text-xs sm:text-sm font-semibold text-slate-900 tracking-tight leading-snug">
                  Get Extra Student Discount Up to ₹5,000
                </h2>
              </div>
            </div>
            <span className="shrink-0 inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-medium tracking-wide shadow-2xs transition-colors whitespace-nowrap">
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </span>
          </a>

          {/* Action 2: Customize Any Package */}
          <button
            type="button"
            onClick={() => onOpenPlanner && onOpenPlanner()}
            className="order-3 md:order-2 md:border-b border-slate-200/75 group px-4 py-3.5 sm:px-6 sm:py-4 bg-sky-50/35 hover:bg-sky-50/75 transition-colors flex items-center justify-between gap-2.5 sm:gap-4 cursor-pointer text-left"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-full bg-sky-100/80 text-[#0369A1] border border-sky-200/60 flex items-center justify-center shrink-0 group-hover:bg-[#0369A1] group-hover:text-white group-hover:border-[#0369A1] transition-colors">
                <Globe className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#0369A1] block">
                  India &amp; Worldwide
                </span>
                <h2 className="font-sans text-xs sm:text-sm font-semibold text-slate-900 tracking-tight leading-snug">
                  Customize Any Package
                </h2>
                <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">
                  Trip not listed on website? Customize for any destination.
                </p>
              </div>
            </div>
            <span className="shrink-0 inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 rounded-full bg-[#0F172A] group-hover:bg-[#0369A1] text-white text-[11px] font-medium tracking-wide shadow-2xs transition-colors whitespace-nowrap">
              <SlidersHorizontal className="w-3 h-3" />
              <span>Customize</span>
            </span>
          </button>

          {/* Action 3: Booked Group Game Arena & Leaderboard Bonus Discount */}
          <a
            href={`https://wa.me/918446345207?text=${encodeURIComponent(
              'Hello Aura Thrills! I want to play games with my group and win extra discounts!'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="order-2 md:order-3 md:col-span-2 border-b md:border-b-0 border-slate-200/75 group px-4 py-3.5 sm:px-6 sm:py-4 bg-indigo-50/35 hover:bg-indigo-50/75 transition-colors flex items-center justify-between gap-2.5 sm:gap-4"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-full bg-indigo-100/80 text-indigo-700 border border-indigo-200/60 flex items-center justify-center shrink-0 group-hover:bg-indigo-600 group-hover:text-white group-hover:border-indigo-600 transition-colors">
                <Gamepad2 className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.14em] text-indigo-700 block">
                  Squad Game Arena &bull; After Slot Token
                </span>
                <h2 className="font-sans text-xs sm:text-sm font-semibold text-slate-900 tracking-tight leading-snug">
                  Play Games with Your Group &amp; Win Extra Discounts!
                </h2>
                <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">
                  Book your slot token to unlock live group games &mdash; lead the scoreboard &amp; grab bonus discounts over student offers!
                </p>
              </div>
            </div>
            <span className="shrink-0 inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 rounded-full bg-indigo-600 group-hover:bg-indigo-700 text-white text-[11px] font-medium tracking-wide shadow-2xs transition-colors whitespace-nowrap">
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Play &amp; Win</span>
            </span>
          </a>

        </div>

        {/* Popular Packages Compact Horizontal Slider Strip */}
        <div className="mb-8 sm:mb-10">
          <div className="flex items-center justify-between mb-3 sm:mb-4">
            <h2 className="font-sans text-lg sm:text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
              Popular Packages
            </h2>
            <span className="lg:hidden text-[11px] font-medium text-slate-400">
              Slide to view →
            </span>
          </div>

          <div className="flex lg:grid lg:grid-cols-4 gap-3 sm:gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-1 -mx-1 px-1">
            {POPULAR_PACKAGES_CONFIG.map((item) => {
              const matchedPkg = PACKAGES.find((p) => p.id === item.pkgId);
              if (!matchedPkg) return null;

              return (
                <div
                  key={item.pkgId}
                  onClick={() => onSelectPackage && onSelectPackage(matchedPkg)}
                  className="group snap-start shrink-0 w-[76%] sm:w-[46%] md:w-[32%] lg:w-auto bg-white rounded-xl border border-slate-200/85 overflow-hidden shadow-[0_3px_12px_rgba(15,23,42,0.05)] hover:shadow-[0_10px_24px_rgba(15,23,42,0.09)] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer flex flex-col"
                >
                  {/* Cover Image with Duration & Best Seller Badges (Taller on phone for clarity) */}
                  <div className="relative h-44 sm:h-40 md:h-36 w-full overflow-hidden bg-slate-200">
                    <img
                      src={
                        matchedPkg.image.includes('images.unsplash.com')
                          ? matchedPkg.image.replace('w=1600', 'w=800').replace('q=90', 'q=85')
                          : matchedPkg.image
                      }
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-slate-950/45 to-transparent pointer-events-none" />

                    {/* Top-Left: Duration on Cover */}
                    <span className="absolute top-2.5 left-2.5 bg-slate-950/75 text-white text-[10px] font-semibold px-2.5 py-0.5 rounded-full tracking-wide">
                      {item.durationBadge}
                    </span>

                    {/* Top-Right: Best Seller Badge (Manali ₹7,999) */}
                    {item.badge && (
                      <span className="absolute top-2.5 right-2.5 bg-amber-400 text-slate-950 text-[10px] font-bold uppercase tracking-wide px-2.5 py-0.5 rounded-full shadow-xs">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  {/* Clean Professional Title, Bold Large Price & Action Buttons */}
                  <div className="p-3.5 sm:p-4 flex flex-col justify-between gap-3 flex-1">
                    <div>
                      <h3 className="font-sans text-[15px] sm:text-base font-bold text-slate-900 tracking-tight leading-snug line-clamp-1">
                        {item.title}
                      </h3>
                      <div className="mt-1.5 flex items-baseline gap-1.5">
                        <span className="font-sans text-lg sm:text-xl font-extrabold text-slate-950 tabular-nums leading-none">
                          ₹{item.priceINR.toLocaleString('en-IN')}
                        </span>
                        <span className="text-[11px] text-slate-500 font-medium">
                          per person
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-2.5 border-t border-slate-100">
                      <a
                        href={`https://wa.me/918446345207?text=${encodeURIComponent(
                          `Hello Aura Thrills! I would like to enquire about the ${item.title} (₹${item.priceINR.toLocaleString('en-IN')}) package.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="py-2 px-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 hover:border-slate-400 text-slate-800 text-[11px] sm:text-xs font-semibold text-center transition-colors whitespace-nowrap"
                      >
                        Enquire
                      </a>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectPackage && onSelectPackage(matchedPkg);
                        }}
                        className="py-2 px-2 rounded-lg bg-[#0F172A] hover:bg-[#0369A1] text-white text-[11px] sm:text-xs font-semibold text-center transition-colors cursor-pointer whitespace-nowrap"
                      >
                        View Package
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Minimalist Editorial Header + Pill Search + Underline Tabs */}
        <div className="mb-6 space-y-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#0369A1] block mb-1">
                Curated Destinations
              </span>
              <h2 className="font-sans text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
                Explore Packages Across India
              </h2>
            </div>

            {/* Clean Rounded Pill Search Input */}
            <div className="relative w-full md:w-72 lg:w-80 shrink-0">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Coorg, Udaipur, Ooty..."
                aria-label="Search destinations"
                className="w-full pl-9 pr-8 py-2 rounded-full bg-white border border-slate-200/90 focus:border-[#0369A1] focus:outline-none focus:ring-2 focus:ring-[#0369A1]/15 text-xs text-slate-800 placeholder-slate-400 shadow-2xs transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>

          <div className="border-b border-slate-200/80">
            <div className="flex items-center gap-6 sm:gap-8 overflow-x-auto no-scrollbar -mb-px">
              {PACKAGE_CATEGORY_TABS.map((tab) => {
                const isActive = !trimmedQuery && activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setSearchQuery('');
                      setActiveCategory(tab.id);
                    }}
                    className={`shrink-0 py-2.5 border-b-2 text-[13px] sm:text-sm tracking-tight transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                      isActive
                        ? 'border-[#0369A1] text-[#0369A1] font-extrabold'
                        : 'border-transparent text-slate-800 hover:text-slate-950 hover:border-slate-400 font-bold'
                    }`}
                  >
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {trimmedQuery && (
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>
                Showing top matches for <strong className="text-slate-900">"{searchQuery.trim()}"</strong> ({filteredDestinations.length})
              </span>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-slate-900 hover:underline font-medium cursor-pointer"
              >
                Reset
              </button>
            </div>
          )}
        </div>

        {/* Destination Photo Cards Grid: Calm 4:3 proportions — 2 cards/row on phone, 3 cards/row on laptop */}
        {filteredDestinations.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200/80 p-8 text-center">
            <p className="text-sm text-slate-600 mb-3">
              No destination folder found for "{searchQuery.trim()}". We can still arrange a custom trip here!
            </p>
            <button
              type="button"
              onClick={() => onOpenPlanner && onOpenPlanner(searchQuery.trim())}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              Request Custom Trip
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-3 gap-3.5 sm:gap-5 lg:gap-6">
          {filteredDestinations.map((dest) => {
            const tripCount = getTripCount(dest.id);

            return (
              <div
                key={dest.id}
                onClick={() => onSelectDestination(dest)}
                className={`group relative rounded-xl sm:rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-0.5 aspect-[4/3] border ${
                  dest.image
                    ? 'shadow-[0_3px_14px_rgba(15,23,42,0.06)] hover:shadow-[0_12px_28px_rgba(15,23,42,0.1)] bg-slate-200 border-slate-200/70'
                    : 'shadow-[0_2px_10px_rgba(15,23,42,0.03)] hover:shadow-[0_10px_24px_rgba(15,23,42,0.07)] bg-[#F8FAFC] border-slate-200/90'
                }`}
              >
                {dest.image && (
                  <>
                    {/* Full-bleed Crisp Native-Resolution Photo */}
                    <img
                      src={dest.image}
                      alt={dest.name}
                      loading="lazy"
                      decoding="async"
                      sizes="(max-width: 640px) 50vw, 33vw"
                      style={
                        dest.id === 'kerala'
                          ? { filter: 'brightness(1.08) contrast(1.05) saturate(1.08)' }
                          : undefined
                      }
                      className="w-full h-full object-cover object-center"
                      onError={(e) => {
                        if (dest.id === 'meghalaya') {
                          e.currentTarget.src = '/meghalaya.jpg';
                        } else if (dest.id === 'ladakh') {
                          e.currentTarget.src = '/ladakh.jpg';
                        } else if (dest.id === 'spiti') {
                          e.currentTarget.src = '/spiti-valley-new.jpg';
                        } else if (dest.id === 'kerala') {
                          e.currentTarget.src = '/kerala-new.jpg';
                        }
                      }}
                    />

                    {/* Soft Scrim for Text Legibility Without Darkening Photo */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-t to-transparent transition-opacity duration-300 pointer-events-none ${
                        dest.id === 'kerala'
                          ? 'from-slate-950/45 via-transparent group-hover:from-slate-950/55'
                          : 'from-slate-950/65 via-slate-950/15 group-hover:from-slate-950/75'
                      }`}
                    ></div>
                  </>
                )}

                {/* Top Right: Soft Frosted-Glass Pill (Easy on the Eyes) */}
                <div className="absolute top-2 right-2 sm:top-3 sm:right-3 z-10">
                  <span className={`text-[8.5px] sm:text-[10px] font-semibold tracking-wider uppercase px-2 sm:px-2.5 py-0.5 rounded-full border ${
                    dest.image
                      ? 'bg-white/95 text-slate-700 border-white/70 shadow-2xs'
                      : 'bg-white text-slate-600 border-slate-200/90'
                  }`}>
                    {tripCount > 0
                      ? `${tripCount} ${tripCount === 1 ? 'Trip' : 'Trips'}`
                      : 'Custom'}
                  </span>
                </div>

                {/* Bottom Row: Clean Balanced Destination Name + Subtle Glass Arrow */}
                <div className="absolute bottom-0 left-0 right-0 p-2.5 sm:p-4 z-10 flex items-end justify-between gap-1.5 sm:gap-2">
                  <h3 className={`font-sans text-xs sm:text-base md:text-lg font-semibold uppercase tracking-wider leading-tight group-hover:translate-x-0.5 transition-transform ${
                    dest.image ? 'text-white/95 drop-shadow-sm' : 'text-slate-800'
                  }`}>
                    {dest.name}
                  </h3>

                  <div className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full border flex items-center justify-center shrink-0 transition-all ${
                    dest.image
                      ? 'bg-slate-900/45 border-white/35 text-white group-hover:bg-slate-900/65'
                      : 'bg-slate-100 border-slate-200 text-slate-600 group-hover:bg-sky-50 group-hover:text-sky-600'
                  }`}>
                    <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        )}
      </div>
    </section>
  );
}
