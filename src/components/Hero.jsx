import React, { useState, useEffect, useRef } from 'react';

const HERO_SCENES = [
  {
    id: 'manali',
    title: 'Manali',
    tag: 'Manali',
    showButton: true,
    image: '/hero-manali-new.jpg',
    mobileBackdrop: '/hero-manali-snow-backdrop.jpg',
    caption: 'Majestic snow-capped Himalayan peaks and evergreen pine forests of Manali under bright azure skies'
  },
  {
    id: 'switzerland',
    title: 'Switzerland',
    tag: 'Switzerland',
    showButton: true,
    image: '/hero-switzerland-new.jpg',
    mobileBackdrop: '/hero-switzerland-backdrop.jpg',
    caption: 'Cascading Lauterbrunnen Valley cliffs, classic timber Swiss chalets, and snow-dusted Alps'
  },
  {
    id: 'kerala',
    title: 'Kerala',
    tag: 'Kerala',
    showButton: true,
    image: '/hero-kerala-new.jpg',
    mobileBackdrop: '/hero-green-hill-standing.jpg',
    caption: 'Lush aerial coconut palm groves and tranquil emerald backwaters of God’s Own Country'
  },
  {
    id: 'europe',
    title: 'Europe',
    tag: 'Europe',
    showButton: true,
    image: '/hero-europe-new.jpg',
    mobileBackdrop: '/hero-europe-backdrop.jpg',
    caption: 'Sunlit pastel cliffside villages, alpine lakes, and timeless coastal panoramas across Europe'
  },
  {
    id: 'kedarnath-peaks',
    title: 'Kedarnath',
    tag: 'Kedarnath',
    showButton: false,
    image: '/hero-kedarnath-new.jpg',
    mobileBackdrop: '/memories-himalayan-snow-pass.jpg',
    caption: 'Sacred Kedarnath Temple nestled before towering snow-draped Himalayan summits under crisp morning light'
  }
];

export default function Hero({ onExploreJourneys }) {
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [dragOffsetX, setDragOffsetX] = useState(0);
  const [isHeroVisible, setIsHeroVisible] = useState(true);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(min-width: 768px)').matches : true
  );
  const heroContainerRef = useRef(null);
  const touchStartRef = useRef({ x: 0, y: 0, active: false });
  const loaded = true;

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = (e) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const handleTouchStart = (e) => {
    if (!e.touches || e.touches.length === 0) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
      active: true,
    };
  };

  const handleTouchMove = (e) => {
    if (!touchStartRef.current.active || !e.touches || e.touches.length === 0) return;
    const dx = e.touches[0].clientX - touchStartRef.current.x;
    const dy = e.touches[0].clientY - touchStartRef.current.y;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 6) {
      setDragOffsetX(Math.max(-120, Math.min(120, dx)));
    }
  };

  const handleTouchEnd = () => {
    if (!touchStartRef.current.active) return;
    touchStartRef.current.active = false;
    if (dragOffsetX <= -35) {
      setActiveSceneIndex((prev) => (prev + 1) % HERO_SCENES.length);
    } else if (dragOffsetX >= 35) {
      setActiveSceneIndex((prev) => (prev - 1 + HERO_SCENES.length) % HERO_SCENES.length);
    }
    setDragOffsetX(0);
  };

  // Track Hero viewport visibility so timer pauses cleanly when scrolled down
  useEffect(() => {
    const el = heroContainerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsHeroVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Preload only the NEXT single slide 1200ms after first paint/slide to keep startup super fast
  useEffect(() => {
    const nextTimer = setTimeout(() => {
      const nextScene = HERO_SCENES[(activeSceneIndex + 1) % HERO_SCENES.length];
      const img = new window.Image();
      img.src = nextScene.image;
      if (!isDesktop && nextScene.mobileBackdrop) {
        const bg = new window.Image();
        bg.src = nextScene.mobileBackdrop;
      }
    }, 1200);
    return () => clearTimeout(nextTimer);
  }, [activeSceneIndex, isDesktop]);

  // Automatically slide hero scenes every 3 seconds while visible in viewport
  useEffect(() => {
    if (!isHeroVisible) return;
    const slideTimer = setTimeout(() => {
      setActiveSceneIndex((prev) => (prev + 1) % HERO_SCENES.length);
    }, 3000);
    return () => clearTimeout(slideTimer);
  }, [activeSceneIndex, isHeroVisible]);

  const currentScene = HERO_SCENES[activeSceneIndex];

  return (
    <div ref={heroContainerRef} id="hero" className="bg-[#F7F9FB]">
      {/* Full-Width Tall Majestic Hero Showcase — Responsive across Phone (<768px) and Tablet/Desktop-Site (>=768px) */}
      <section className="relative w-full min-h-[415px] sm:min-h-[460px] md:h-[520px] lg:h-[76vh] md:max-h-[680px] flex flex-col justify-center overflow-hidden text-white">
        {/* Crisp Full-HD Background Images: Complementary Scenic Backdrop on Phone, Full Hero Photo on Tablet/Desktop */}
        <div className="absolute inset-0 z-0 overflow-hidden bg-slate-800">
          {/* Mobile Complementary Atmospheric Backdrop (only mounted on <768px, loads active/next lazily) */}
          {!isDesktop && HERO_SCENES.map((scene, idx) => {
            if (idx !== 0 && idx !== activeSceneIndex && idx !== (activeSceneIndex + 1) % HERO_SCENES.length) return null;
            return (
              <img
                key={`mob-bg-${scene.id}`}
                src={scene.mobileBackdrop || scene.image}
                alt=""
                loading={idx === 0 ? 'eager' : 'lazy'}
                decoding="async"
                sizes="100vw"
                className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ease-out ${
                  activeSceneIndex === idx
                    ? 'opacity-100 z-10'
                    : 'opacity-0 z-0 pointer-events-none'
                }`}
              />
            );
          })}

          {/* Tablet / Desktop Background Images (only mounted on >=768px, loads active cleanly) */}
          {isDesktop && HERO_SCENES.map((scene, idx) => (
            <img
              key={scene.id}
              src={scene.image}
              alt={scene.caption}
              loading={idx === 0 ? 'eager' : 'lazy'}
              decoding={idx === 0 ? 'sync' : 'async'}
              sizes="100vw"
              fetchPriority={idx === 0 ? 'high' : 'low'}
              className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ease-out ${
                activeSceneIndex === idx
                  ? 'opacity-100 z-10'
                  : 'opacity-0 z-0 pointer-events-none'
              }`}
            />
          ))}

          {/* Mobile subtle ambient scrim so bright snow backdrop stays airy & fresh behind the showcase card */}
          <div className="md:hidden absolute inset-0 bg-slate-950/15 z-10 pointer-events-none"></div>

          {/* Minimal edge-only scrims so the HD photography stays vibrant, sharp, and natural */}
          <div className="hidden md:block absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-slate-950/20 via-transparent to-transparent z-10 pointer-events-none"></div>
          <div className="hidden md:block absolute inset-y-0 left-0 w-4/5 md:w-1/2 bg-gradient-to-r from-slate-950/40 via-slate-950/12 to-transparent z-10 pointer-events-none"></div>
          <div className="hidden md:block absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent z-10 pointer-events-none"></div>
        </div>

        {/* Hero Main Content with Cool Clean Typography & Scene Selector */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pt-20 pb-6 sm:pt-24 sm:pb-10 w-full">
          {/* MOBILE VIEW (<768px): Taller High-Quality Framed Showcase Card (Smooth 3s Auto + Finger Swipe) */}
          {!isDesktop && (
          <div className="space-y-3.5">
            <div
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              onTouchCancel={handleTouchEnd}
              className="relative w-full h-[270px] sm:h-[310px] max-w-lg mx-auto rounded-2xl overflow-hidden shadow-[0_18px_45px_rgba(0,0,0,0.45)] border border-white/25 bg-slate-900 touch-pan-y select-none"
            >
              {/* Smooth Horizontal Slide Track */}
              <div
                className={`flex w-full h-full will-change-transform ${
                  dragOffsetX === 0
                    ? 'transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]'
                    : 'transition-none'
                }`}
                style={{ transform: `translateX(calc(-${activeSceneIndex * 100}% + ${dragOffsetX}px))` }}
              >
                {HERO_SCENES.map((scene, idx) => (
                  <div key={`mobile-${scene.id}`} className="w-full h-full shrink-0 relative">
                    <img
                      src={scene.image}
                      alt={scene.caption}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      decoding={idx === 0 ? 'sync' : 'async'}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                ))}
              </div>
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent z-20 pointer-events-none" />
              <div className="absolute bottom-3.5 left-4 right-4 z-30 flex items-end justify-between gap-2">
                <h1 className="font-sans text-xl font-bold uppercase tracking-wide text-white drop-shadow-sm leading-none">
                  {currentScene.title}
                  <span className="sr-only">
                    {' '}— Aura Trills Student Travel Marketplace &amp; Affordable College Trips in India
                  </span>
                </h1>
                <div className="flex items-center gap-1.5">
                  {HERO_SCENES.map((scene, idx) => (
                    <button
                      key={`dot-${scene.id}`}
                      type="button"
                      onClick={() => setActiveSceneIndex(idx)}
                      aria-label={`View ${scene.title}`}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        activeSceneIndex === idx ? 'w-5 bg-white' : 'w-1.5 bg-white/55 hover:bg-white/80'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Clean Scene Switcher Pills Below Card (Manali, Switzerland, Kerala, Europe) */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
              {HERO_SCENES.map((scene, idx) => ({ scene, idx }))
                .filter(({ scene }) => scene.showButton !== false)
                .map(({ scene, idx }) => (
                <button
                  key={`pill-${scene.id}`}
                  type="button"
                  onClick={() => setActiveSceneIndex(idx)}
                  className={`px-3 py-1.5 rounded-full text-[10.5px] font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                    activeSceneIndex === idx
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'bg-slate-950/60 text-white/95 border border-white/25'
                  }`}
                >
                  {scene.tag}
                </button>
              ))}
            </div>
          </div>
          )}

          {/* DESKTOP VIEW (>=768px, includes 980px mobile Desktop-Site mode) */}
          {isDesktop && (
          <div className="grid grid-cols-12 gap-4 lg:gap-6 items-center">
            {/* LEFT: Clean, Crisp Headline & Scene Switcher */}
            <div className="col-span-5">
              <div
                className={`relative inline-block transition-all duration-1000 ${
                  loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
                style={{ transitionDelay: '220ms' }}
              >
                <h1 className="font-sans text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight leading-[1.06] text-white drop-shadow-[0_2px_18px_rgba(15,23,42,0.55)]">
                  {currentScene.title}
                  <span className="sr-only">
                    {' '}— Aura Trills Student Travel Marketplace &amp; Affordable College Trips in India
                  </span>
                </h1>

                {/* Scene Filter Pills (Manali, Switzerland, Kerala, Europe) */}
                <div className="flex flex-wrap items-center gap-1.5 lg:gap-2 mt-4 mb-1">
                  {HERO_SCENES.map((scene, idx) => ({ scene, idx }))
                    .filter(({ scene }) => scene.showButton !== false)
                    .map(({ scene, idx }) => (
                    <button
                      key={scene.id}
                      onClick={() => setActiveSceneIndex(idx)}
                      className={`px-3 lg:px-3.5 py-1.5 rounded-full text-[11px] lg:text-xs font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                        activeSceneIndex === idx
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'bg-slate-950/55 text-white/95 hover:text-white hover:bg-slate-950/75 border border-white/25'
                      }`}
                    >
                      {scene.tag}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT: Cool Floating HD Preview Cards (Manali, Switzerland, Kerala, Europe; Kedarnath remains slide-only) */}
            <div className="col-span-7 flex justify-end items-center gap-2.5 lg:gap-3">
              {HERO_SCENES.map((scene, idx) => ({ scene, idx }))
                .filter(({ scene }) => scene.showButton !== false)
                .map(({ scene, idx }) => (
                <div
                  key={scene.id}
                  onClick={() => setActiveSceneIndex(idx)}
                  className={`group relative shrink-0 rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 shadow-2xl bg-slate-900 border border-white/20 ${
                    activeSceneIndex === idx
                      ? 'w-20 lg:w-28 xl:w-[128px] h-40 lg:h-48 xl:h-52 scale-105 z-20 opacity-100'
                      : 'w-[72px] lg:w-24 xl:w-[104px] h-32 lg:h-36 xl:h-42 opacity-85 hover:opacity-100 hover:scale-100 z-10'
                  }`}
                >
                  <img
                    src={scene.image}
                    alt={scene.title}
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent"></div>
                  <div className="absolute bottom-2.5 left-2 right-2 text-left">
                    <div className="text-[9px] lg:text-[9.5px] xl:text-[10px] uppercase tracking-wide text-white font-semibold truncate">
                      {scene.tag}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          )}
        </div>
      </section>
    </div>
  );
}