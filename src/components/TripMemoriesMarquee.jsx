import React, { useState, useEffect, useRef } from 'react';
import { Camera, MapPin, Users, Heart, Sparkles, X, ChevronRight } from 'lucide-react';

const TRIP_MEMORIES_ROW_1 = [
  {
    id: 'mem-1',
    title: 'Himalayan Ridge Summit Squad',
    location: 'Kunzum Top / Spiti Ridge (14,931 ft)',
    batch: 'Batch #48 • Himalayan Summit',
    travelers: '18 Explorers',
    image: '/memories-spiti-group-summit.jpg',
    caption: 'Standing triumphantly at 15,000 ft with hands raised towards snow-clad peaks under infinite clear blue skies.'
  },
  {
    id: 'mem-2',
    title: 'Ladakh Trans-Himalayan Highway',
    location: 'Leh–Manali Highway (13,000 ft)',
    batch: 'Batch #52 • Ladakh Circuit',
    travelers: '16 Road Voyagers',
    image: '/memories-ladakh-snow-highway.png',
    caption: 'Cruising down empty high-altitude tarmac cutting through mineral-tinted peaks and fresh winter snow.'
  },
  {
    id: 'mem-3',
    title: 'Twilight Woodland Hideaway',
    location: 'Pristine Lake Edge Sanctuary',
    batch: 'Batch #38 • Nature Retreat',
    travelers: '12 Nature Lovers',
    image: '/memories-forest-cabin-lake.png',
    caption: 'A cozy glowing cabin nestled in ancient green pine woods right beside the tranquil evening waters.'
  },
  {
    id: 'mem-4',
    title: 'Heritage Toy Train in Snow',
    location: 'Shimla Snow Pass, Himachal',
    batch: 'Batch #37 • Winter Wonderland',
    travelers: '20 Travelers',
    image: '/memories-shimla-toy-train-snow.jpg',
    caption: 'The legendary red mountain train rolling through snow-blanketed deodar pine forests and alpine village cottages.'
  },
  {
    id: 'mem-5',
    title: 'Solang Valley Snow Glider',
    location: 'Solang Valley (8,500 ft)',
    batch: 'Batch #54 • Snow Expedition',
    travelers: '26 Adventurers',
    image: '/memories-solang-paragliding.png',
    caption: 'Gliding over snow-carpeted Himalayan valleys with open blue skies and friends cheering from below.'
  },
  {
    id: 'mem-6',
    title: 'Living Root Bridge Canopy',
    location: 'Cherrapunji, Meghalaya',
    batch: 'Batch #39 • Northeast Special',
    travelers: '15 Explorers',
    image: '/meghalaya.jpg',
    caption: 'Crossing the iconic bio-engineered double-decker living root bridges spanning pristine cascading waterfalls.'
  }
];

const TRIP_MEMORIES_ROW_2 = [
  {
    id: 'mem-7',
    title: 'Rohtang High Mountain Pass',
    location: 'Rohtang Pass (13,058 ft)',
    batch: 'Batch #45 • Pass Crossing',
    travelers: '20 Explorers',
    image: '/memories-himalayan-snow-pass.jpg',
    caption: 'Carving through colossal snow banks on high Himalayan passes with panoramic views of Pir Panjal.'
  },
  {
    id: 'mem-8',
    title: 'Lakeside Eco-Chalet Escape',
    location: 'Serene Shoreline Retreat',
    batch: 'Batch #40 • Lakeside Haven',
    travelers: '14 Travelers',
    image: '/memories-lakeside-pebble-shore.png',
    caption: 'Unwinding along peaceful pebble shores with wooden chalets perched amidst lush green tree canopies.'
  },
  {
    id: 'mem-9',
    title: 'Spiti River Pebble Gathering',
    location: 'Spiti Valley River Basin',
    batch: 'Batch #48 • Trans-Himalayan',
    travelers: '18 Explorers',
    image: '/memories-spiti-river-group.jpg',
    caption: 'Gathered together on the stone shores of crystal turquoise glacial waters under rugged snow-capped peaks.'
  },
  {
    id: 'mem-10',
    title: 'Alpine Valley Solitude',
    location: 'Upper Manali Snow Trail',
    batch: 'Batch #50 • Solo Trekker Special',
    travelers: '14 Solo Trekkers',
    image: '/memories-solang-snow-trekker.jpg',
    caption: 'Standing in fresh powder snow overlooking quiet winter settlements and misty mountain slopes.'
  },
  {
    id: 'mem-11',
    title: 'Kinnaur Valley Panorama',
    location: 'Kalpa Apple Orchards',
    batch: 'Batch #42 • Kinnaur Circuit',
    travelers: '16 Travelers',
    image: '/memories-kinnaur-himalayan-village.png',
    caption: 'Vibrant hillside homes with emerald and rose roofs overlooking majestic rocky Himalayan mountain ridges.'
  },
  {
    id: 'mem-12',
    title: 'Key Monastery Sunset Sentinel',
    location: 'Key Gompa, Spiti Valley (13,668 ft)',
    batch: 'Batch #44 • Cold Desert Circuit',
    travelers: '16 Spiti Voyagers',
    image: '/spiti-key-monastery.jpg',
    caption: 'Watching the golden evening light wash over the ancient 1,000-year-old cliffside monastery perched majestically above the Spiti river valley.'
  }
];

export default function TripMemoriesMarquee() {
  const [selectedMemory, setSelectedMemory] = useState(null);
  const [isInView, setIsInView] = useState(true);
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Duplicate arrays for seamless infinite marquee loop
  const row1Doubled = [...TRIP_MEMORIES_ROW_1, ...TRIP_MEMORIES_ROW_1];
  const row2Doubled = [...TRIP_MEMORIES_ROW_2, ...TRIP_MEMORIES_ROW_2];

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-6 sm:py-8 md:py-10 bg-[#0D1822] text-white relative overflow-hidden border-t border-white/10"
    >
      <span id="why-us" className="absolute -top-20"></span>
      {/* Subtle Ambient Radial Tint (GPU blur-free for zero scroll lag) */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] h-[320px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, rgba(198,161,91,0.08) 0%, transparent 70%)' }}
      ></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 mb-4 sm:mb-6 relative z-10 text-center">
        {/* Label Badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-[var(--theme-border-gold)] text-[var(--theme-gold)] text-[10px] uppercase tracking-[0.22em] font-semibold mb-2">
          <Camera className="w-3.5 h-3.5" />
          <span>AURA THRILLS TRIP MEMORIES & REAL GROUPS</span>
        </div>

        {/* Section Title */}
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-1.5">
          Memories That Stay Long After
        </h2>
      </div>

      {/* MARQUEE ROW 1: Scrolling Left */}
      <div className="relative w-full overflow-hidden mb-3 sm:mb-3.5 py-1">
        {/* Left & Right Fade Vignettes */}
        <div className="absolute left-0 inset-y-0 w-16 sm:w-32 bg-gradient-to-r from-[#0D1822] to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 inset-y-0 w-16 sm:w-32 bg-gradient-to-l from-[#0D1822] to-transparent z-10 pointer-events-none"></div>

        <div
          className="animate-marquee-left flex gap-3.5 sm:gap-4"
          style={{ animationPlayState: isInView ? 'running' : 'paused' }}
        >
          {row1Doubled.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              onClick={() => setSelectedMemory(item)}
              className="group relative w-56 sm:w-64 h-48 sm:h-52 rounded-2xl overflow-hidden cursor-pointer shadow-lg border border-white/10 hover:border-[var(--theme-gold)] transition-colors duration-300 shrink-0 bg-slate-900"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover object-center"
                loading="lazy"
                decoding="async"
              />
            </div>
          ))}
        </div>
      </div>

      {/* MARQUEE ROW 2: Scrolling Right */}
      <div className="relative w-full overflow-hidden py-1">
        <div className="absolute left-0 inset-y-0 w-16 sm:w-32 bg-gradient-to-r from-[#0D1822] to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 inset-y-0 w-16 sm:w-32 bg-gradient-to-l from-[#0D1822] to-transparent z-10 pointer-events-none"></div>

        <div
          className="animate-marquee-right flex gap-3.5 sm:gap-4"
          style={{ animationPlayState: isInView ? 'running' : 'paused' }}
        >
          {row2Doubled.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              onClick={() => setSelectedMemory(item)}
              className="group relative w-56 sm:w-64 h-48 sm:h-52 rounded-2xl overflow-hidden cursor-pointer shadow-lg border border-white/10 hover:border-[var(--theme-gold)] transition-colors duration-300 shrink-0 bg-slate-900"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover object-center"
                loading="lazy"
                decoding="async"
              />
            </div>
          ))}
        </div>
      </div>

      {/* FULL STORY MODAL */}
      {selectedMemory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-fade-in">
          <div className="relative max-w-xl w-full bg-[#121F2B] rounded-2xl border border-[var(--theme-border-gold)] overflow-hidden shadow-2xl text-left">
            <button
              onClick={() => setSelectedMemory(null)}
              className="absolute top-3.5 right-3.5 z-20 p-2 rounded-full bg-black/60 text-white hover:bg-black/90 transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative h-64 sm:h-72">
              <img
                src={selectedMemory.image}
                alt={selectedMemory.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121F2B] via-transparent to-black/30"></div>
              <div className="absolute top-3.5 left-3.5">
                <span className="text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[var(--theme-gold)] border border-[var(--theme-border-gold)]">
                  {selectedMemory.batch}
                </span>
              </div>
            </div>

            <div className="p-5 sm:p-6 space-y-3">
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[var(--theme-gold)] font-semibold">
                <MapPin className="w-3.5 h-3.5" />
                <span>{selectedMemory.location}</span>
                <span>•</span>
                <Users className="w-3.5 h-3.5 ml-1" />
                <span>{selectedMemory.travelers}</span>
              </div>

              <h3 className="font-sans text-xl sm:text-2xl font-bold text-white">
                {selectedMemory.title}
              </h3>

              <p className="text-xs sm:text-sm text-white/80 font-light leading-relaxed">
                "{selectedMemory.caption}"
              </p>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-white/60">
                <span>Verified Aura Thrills Group Journey</span>
                <span className="text-[var(--theme-gold)] font-medium flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Unfiltered Real Memory</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
