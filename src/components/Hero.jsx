import React, { useState, useEffect } from 'react';

const HERO_SCENES = [
  {
    id: 'manali',
    title: 'Manali',
    tag: 'Manali',
    image: '/hero-manali-new.jpg',
    caption: 'Majestic snow-capped Himalayan peaks and evergreen pine forests of Manali under bright azure skies'
  },
  {
    id: 'kedarnath-peaks',
    title: 'Kedarnath',
    tag: 'Kedarnath',
    image: '/hero-kedarnath-new.jpg',
    caption: 'Sacred Kedarnath Temple nestled before towering snow-draped Himalayan summits under crisp morning light'
  },
  {
    id: 'kerala',
    title: 'Kerala',
    tag: 'Kerala',
    image: '/hero-kerala-new.jpg',
    caption: 'Lush aerial coconut palm groves and tranquil emerald backwaters of God’s Own Country'
  }
];

export default function Hero({ onExploreJourneys }) {
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const loaded = true;

  // Quietly warm browser cache for scenes 2 & 3 after initial paint
  useEffect(() => {
    const preloadTimer = setTimeout(() => {
      HERO_SCENES.slice(1).forEach((scene) => {
        const img = new window.Image();
        img.src = scene.image;
      });
    }, 300);
    return () => clearTimeout(preloadTimer);
  }, []);

  const currentScene = HERO_SCENES[activeSceneIndex];

  return (
    <div id="hero" className="bg-[#F7F9FB]">
      {/* Full-Width Tall Majestic Hero Showcase — Crisp HD Vistas with Minimalist Bottom Transition */}
      <section className="relative w-full h-[62vh] min-h-[430px] max-h-[520px] sm:h-[74vh] sm:min-h-[520px] lg:h-[78vh] lg:max-h-[700px] flex flex-col justify-end sm:justify-center overflow-hidden text-white">
        {/* Crisp Full-HD Background Images — Instant First-Paint Render (No Hidden Delay) */}
        <div className="absolute inset-0 z-0 overflow-hidden bg-slate-800">
          {HERO_SCENES.map((scene, idx) => (
            <img
              key={scene.id}
              src={scene.image}
              alt={scene.caption}
              loading={idx === 0 ? 'eager' : 'lazy'}
              decoding={idx === 0 ? 'sync' : 'async'}
              fetchPriority={idx === 0 ? 'high' : 'low'}
              className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ease-out brightness-[1.03] contrast-[1.04] saturate-[1.06] ${
                activeSceneIndex === idx
                  ? 'opacity-100 z-10'
                  : 'opacity-0 z-0 pointer-events-none'
              }`}
            />
          ))}

          {/* Cool, light-balanced scrims preserving HD sky & snow crispness while keeping text clear */}
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-slate-950/25 via-transparent to-transparent z-10 pointer-events-none"></div>
          <div className="absolute inset-y-0 left-0 w-full md:w-1/2 bg-gradient-to-r from-slate-950/50 via-slate-950/20 to-transparent z-10 pointer-events-none"></div>
          <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-slate-950/50 via-slate-950/15 to-transparent z-10 pointer-events-none"></div>
        </div>

        {/* Hero Main Content with Cool Clean Typography & Scene Selector */}
        <div className="relative z-20 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-20 sm:pt-24 pb-8 sm:pb-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end sm:items-center">
            {/* LEFT: Clean, Crisp Headline & Scene Switcher */}
            <div className="lg:col-span-6">
              <div
                className={`relative inline-block transition-all duration-1000 ${
                  loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
                style={{ transitionDelay: '220ms' }}
              >
                <h1 className="font-sans text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.06] text-white drop-shadow-[0_2px_18px_rgba(15,23,42,0.55)]">
                  {currentScene.title}
                </h1>

                {/* Scene Filter Pills */}
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mt-4 mb-1">
                  {HERO_SCENES.map((scene, idx) => (
                    <button
                      key={scene.id}
                      onClick={() => setActiveSceneIndex(idx)}
                      className={`px-3.5 py-1.5 rounded-full text-[10px] sm:text-xs font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                        activeSceneIndex === idx
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'bg-slate-950/35 text-white/90 hover:text-white hover:bg-slate-950/55 border border-white/25 backdrop-blur-sm'
                      }`}
                    >
                      {scene.tag}
                    </button>
                  ))}
                </div>

                {/* Mobile Compact Scene Thumbnails */}
                <div className="mt-4 flex lg:hidden items-center gap-2 overflow-x-auto pb-0.5 no-scrollbar">
                  {HERO_SCENES.map((scene, idx) => (
                    <button
                      key={scene.id}
                      onClick={() => setActiveSceneIndex(idx)}
                      className={`relative w-16 h-14 rounded-xl overflow-hidden shrink-0 border transition-all cursor-pointer ${
                        activeSceneIndex === idx
                          ? 'border-white ring-2 ring-white/75 scale-105'
                          : 'border-white/30 opacity-80'
                      }`}
                    >
                      <img src={scene.image} alt={scene.tag} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                      <span className="absolute bottom-1 left-1 right-1 text-[8px] font-bold text-white uppercase truncate">
                        {scene.tag}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT: Cool Floating HD Preview Cards (Manali, Kedarnath, Kerala) */}
            <div className="hidden lg:flex lg:col-span-6 justify-end items-center gap-3">
              {HERO_SCENES.map((scene, idx) => (
                <div
                  key={scene.id}
                  onClick={() => setActiveSceneIndex(idx)}
                  className={`group relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 shadow-2xl border ${
                    activeSceneIndex === idx
                      ? 'w-28 xl:w-32 h-52 xl:h-56 border-white scale-105 z-20 ring-2 ring-white/50'
                      : 'w-22 xl:w-24 h-42 xl:h-46 border-white/25 opacity-85 hover:opacity-100 hover:scale-100 z-10'
                  }`}
                >
                  <img
                    src={scene.image}
                    alt={scene.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-[1.03] contrast-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent"></div>
                  <div className="absolute bottom-2.5 left-2.5 right-2.5 text-left">
                    <div className="text-[10px] uppercase tracking-wider text-white font-semibold line-clamp-1">
                      {scene.tag}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}