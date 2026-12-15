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
    objectPosition: '50% 65%',
    imageFilter: 'brightness(1.08) contrast(1.08) saturate(1.14)',
    backdropFilter: 'brightness(1.07) contrast(1.04)',
    caption: 'Sunlit Varkala coastal cliffs, coconut palm groves, beachside cafes, and Arabian Sea waves in Kerala'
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

export default function Hero() {
  const [activeSceneIndex, setActiveSceneIndex] = useState(1); // Start with Switzerland for 5s on initial open
  const [dragOffsetX, setDragOffsetX] = useState(0);
  const [isHeroVisible, setIsHeroVisible] = useState(true);
  const heroContainerRef = useRef(null);
  const touchStartRef = useRef({ x: 0, y: 0, active: false });
  const isFirstCycleRef = useRef(true);

  const selectScene = (targetIndex) => {
    isFirstCycleRef.current = false;
    setActiveSceneIndex(targetIndex);
  };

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
      isFirstCycleRef.current = false;
      setActiveSceneIndex((prev) => (prev + 1) % HERO_SCENES.length);
    } else if (dragOffsetX >= 35) {
      isFirstCycleRef.current = false;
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
      const nextIdx =
        isFirstCycleRef.current && activeSceneIndex === 1
          ? 0
          : (activeSceneIndex + 1) % HERO_SCENES.length;
      const nextScene = HERO_SCENES[nextIdx];
      const img = new window.Image();
      img.src = nextScene.image;
      if (nextScene.mobileBackdrop) {
        const bg = new window.Image();
        bg.src = nextScene.mobileBackdrop;
      }
    }, 1200);
    return () => clearTimeout(nextTimer);
  }, [activeSceneIndex]);

  // First-time load: show Switzerland for 5s, then transition to Manali and advance every 3s thereafter
  useEffect(() => {
    if (!isHeroVisible) return;
    const isInitialSwitzerland = isFirstCycleRef.current && activeSceneIndex === 1;
    const delayMs = isInitialSwitzerland ? 5000 : 3000;
    const slideTimer = setTimeout(() => {
      if (isInitialSwitzerland) {
        isFirstCycleRef.current = false;
        setActiveSceneIndex(0);
      } else {
        isFirstCycleRef.current = false;
        setActiveSceneIndex((prev) => (prev + 1) % HERO_SCENES.length);
      }
    }, delayMs);
    return () => clearTimeout(slideTimer);
  }, [activeSceneIndex, isHeroVisible]);

  const currentScene = HERO_SCENES[activeSceneIndex];

  return (
    <div ref={heroContainerRef} id="hero" className="bg-[#F7F9FB]">
      {/* Unified Framed Hero Showcase (Complementary Backdrop + Framed Showcase Box on Phone & Laptop) */}
      <section className="relative w-full min-h-[415px] sm:min-h-[460px] md:h-[570px] lg:h-[78vh] md:max-h-[670px] flex flex-col justify-center overflow-hidden text-white">
        {/* Complementary Scenic Backdrop Layer across all viewports */}
        <div className="absolute inset-0 z-0 overflow-hidden bg-slate-800">
          {HERO_SCENES.map((scene, idx) => {
            if (idx !== 0 && idx !== activeSceneIndex && idx !== (activeSceneIndex + 1) % HERO_SCENES.length) {
              return null;
            }
            return (
              <img
                key={`hero-bg-${scene.id}`}
                src={scene.mobileBackdrop || scene.image}
                alt=""
                loading={idx === 1 ? 'eager' : 'lazy'}
                decoding="async"
                sizes="100vw"
                style={scene.backdropFilter ? { filter: scene.backdropFilter } : undefined}
                className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ease-out ${
                  activeSceneIndex === idx
                    ? 'opacity-100 z-10'
                    : 'opacity-0 z-0 pointer-events-none'
                }`}
              />
            );
          })}

          {/* Subtle ambient scrim so backdrop stays bright & airy while framing the center showcase box */}
          <div
            className={`absolute inset-0 z-10 pointer-events-none transition-colors duration-700 ${
              currentScene.id === 'kerala' ? 'bg-slate-950/10' : 'bg-slate-950/20'
            }`}
          ></div>
          <div className="hidden md:block absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-slate-950/25 via-transparent to-transparent z-10 pointer-events-none"></div>
          <div className="hidden md:block absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent z-10 pointer-events-none"></div>
        </div>

        {/* Hero Main Content: Centered Framed Card Box + Scene Switcher Pills */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pt-20 pb-6 sm:pt-24 sm:pb-8 md:pt-28 md:pb-8 w-full">
          <div className="space-y-3.5 md:space-y-4">
            <div
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              onTouchCancel={handleTouchEnd}
              className="relative w-full h-[270px] sm:h-[310px] md:h-[360px] lg:h-[420px] xl:h-[450px] max-w-lg md:max-w-[740px] lg:max-w-[860px] mx-auto rounded-2xl md:rounded-[22px] overflow-hidden shadow-[0_18px_45px_rgba(0,0,0,0.45)] md:shadow-[0_24px_60px_rgba(0,0,0,0.48)] border border-white/25 bg-slate-900 touch-pan-y select-none"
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
                  <div key={`showcase-${scene.id}`} className="w-full h-full shrink-0 relative">
                    <img
                      src={scene.image}
                      alt={scene.caption}
                      loading={idx === 1 ? 'eager' : 'lazy'}
                      decoding={idx === 1 ? 'sync' : 'async'}
                      fetchPriority={idx === 1 ? 'high' : 'low'}
                      sizes="(max-width: 767px) 512px, 860px"
                      style={
                        scene.objectPosition || scene.imageFilter
                          ? {
                              ...(scene.objectPosition ? { objectPosition: scene.objectPosition } : {}),
                              ...(scene.imageFilter ? { filter: scene.imageFilter } : {}),
                            }
                          : undefined
                      }
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                ))}
              </div>
              <div
                className={`absolute inset-x-0 bottom-0 h-24 md:h-28 bg-gradient-to-t to-transparent z-20 pointer-events-none transition-colors duration-500 ${
                  currentScene.id === 'kerala'
                    ? 'from-slate-950/45 via-slate-950/10'
                    : 'from-slate-950/75 via-slate-950/20'
                }`}
              />
              <div className="absolute bottom-3.5 left-4 right-4 md:bottom-5 md:left-6 md:right-6 z-30 flex items-end justify-between gap-2">
                <h1 className="font-sans text-xl sm:text-2xl md:text-3xl font-bold uppercase tracking-wide text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.55)] leading-none">
                  {currentScene.title}
                  <span className="sr-only">
                    {' '}— Aura Thrills Student Travel Marketplace &amp; Affordable College Trips in India
                  </span>
                </h1>
                <div className="flex items-center gap-1.5 md:gap-2">
                  {HERO_SCENES.map((scene, idx) => (
                    <button
                      key={`dot-${scene.id}`}
                      type="button"
                      onClick={() => selectScene(idx)}
                      aria-label={`View ${scene.title}`}
                      className={`h-1.5 md:h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        activeSceneIndex === idx
                          ? 'w-5 md:w-7 bg-white'
                          : 'w-1.5 md:w-2 bg-white/55 hover:bg-white/80'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Clean Scene Switcher Pills Below Card (Manali, Switzerland, Kerala, Europe) */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 md:gap-2.5">
              {HERO_SCENES.map((scene, idx) => ({ scene, idx }))
                .filter(({ scene }) => scene.showButton !== false)
                .map(({ scene, idx }) => (
                <button
                  key={`pill-${scene.id}`}
                  type="button"
                  onClick={() => setActiveSceneIndex(idx)}
                  className={`px-3 md:px-4 py-1.5 rounded-full text-[10.5px] md:text-xs font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                    activeSceneIndex === idx
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'bg-slate-950/60 hover:bg-slate-950/80 text-white/95 border border-white/25'
                  }`}
                >
                  {scene.tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}