import React, { useState } from 'react';
import { Clock, Heart } from 'lucide-react';
import { PACKAGES } from '../data/travelData';
import InteractiveDotsCanvas from './InteractiveDotsCanvas';

export default function Destinations({ onSelectPackage, onOpenPlanner }) {
  const [favorites, setFavorites] = useState({});

  const toggleFavorite = (e, id) => {
    e.stopPropagation();
    setFavorites(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // The Worldwide Journeys packages requested by user
  const WORLDWIDE_PACKAGE_IDS = [
    'pkg-thailand-fullmoon-7d',
    'pkg-vietnam-8d',
    'pkg-bhutan-7d',
    'pkg-bali-7d',
    'pkg-almaty-6d',
    'pkg-london-8d'
  ];

  const displayPackages = PACKAGES.filter(pkg =>
    WORLDWIDE_PACKAGE_IDS.includes(pkg.id)
  ).sort((a, b) => WORLDWIDE_PACKAGE_IDS.indexOf(a.id) - WORLDWIDE_PACKAGE_IDS.indexOf(b.id));

  return (
    <section id="destinations" className="pt-6 sm:pt-8 pb-16 sm:pb-20 bg-white text-[#0F172A] relative overflow-hidden transition-colors duration-500">
      {/* Interactive Dots Canvas */}
      <InteractiveDotsCanvas />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
        {/* Section Header - Only write WORLDWIDE JOURNEYS as requested */}
        <div className="mb-6 sm:mb-8">
          <div className="mb-2">
            <span className="text-xs uppercase tracking-[0.25em] text-slate-700 font-bold">
              INTERNATIONAL PACKAGES & EXPEDITIONS
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#121F2B] tracking-tight uppercase">
            WORLDWIDE JOURNEYS
          </h2>
        </div>

        {/* Clean, Uniform Worldwide Journeys Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {displayPackages.map((pkg) => {
            const isFav = !!favorites[pkg.id];
            const priceFormatted = pkg.startingPriceINR.toLocaleString('en-IN');
            const placeName = pkg.cleanPlaceName || pkg.name;

            return (
              <div
                key={pkg.id}
                onClick={() => onSelectPackage && onSelectPackage(pkg)}
                className="group bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer h-full"
              >
                {/* Photo Header */}
                <div className="relative h-56 w-full overflow-hidden bg-slate-100 shrink-0">
                  <img
                    src={pkg.image}
                    alt={placeName}
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-106"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none"></div>

                  {/* Top Left Badge (if exists) */}
                  {pkg.badge && (
                    <div className="absolute top-3 left-3 z-10">
                      <span className="text-[11px] font-semibold tracking-wide bg-black/65 backdrop-blur-md text-white px-2.5 py-1 rounded-md border border-white/10 shadow-sm">
                        {pkg.badge}
                      </span>
                    </div>
                  )}

                  {/* Top Right Favorite Button */}
                  <div className="absolute top-3 right-3 z-10">
                    <button
                      onClick={(e) => toggleFavorite(e, pkg.id)}
                      className={`p-1.5 rounded-full backdrop-blur-md transition-all cursor-pointer ${
                        isFav
                          ? 'bg-rose-500 text-white'
                          : 'bg-black/40 text-white hover:text-rose-400'
                      }`}
                      aria-label="Save journey"
                    >
                      <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-white' : ''}`} />
                    </button>
                  </div>

                  {/* Bottom Left Duration Badge (⏱ 7D / 6N) */}
                  <div className="absolute bottom-3 left-3 z-10">
                    <span className="text-xs font-bold text-white bg-black/75 backdrop-blur-md px-2.5 py-1 rounded-md flex items-center gap-1.5 border border-white/10 shadow-sm">
                      <Clock className="w-3.5 h-3.5 text-sky-400" />
                      <span>{pkg.duration}</span>
                    </span>
                  </div>
                </div>

                {/* Card Body - Clean, Place Name + Starts From + Price in Middle + 2 Bottom Tabs */}
                <div className="p-5 flex-1 flex flex-col justify-between text-center">
                  <div>
                    {/* 1. Place Name Only (e.g. Thailand, London, Bali, Vietnam, Bhutan, Almaty) */}
                    <h3 className="font-sans text-xl sm:text-2xl font-black text-[#0F172A] group-hover:text-sky-600 transition-colors uppercase tracking-wide">
                      {placeName}
                    </h3>
                  </div>

                  {/* 3. Price in the Middle */}
                  <div className="my-5 py-3 px-3 border-y border-slate-100 bg-slate-50/70 rounded-xl text-center">
                    <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold block mb-0.5">
                      Starting from
                    </span>
                    <div className="font-sans text-2xl sm:text-3xl font-black text-[#0F172A] tracking-tight leading-none">
                      ₹{priceFormatted}
                    </div>
                    <span className="text-[10.5px] text-slate-500 block mt-1">per person</span>
                  </div>

                  {/* 4. Bottom 2 Tabs / Buttons: Enquire & View Itinerary (Cleanly Boxed, No Clipping) */}
                  <div className="grid grid-cols-2 gap-2.5 w-full">
                    <a
                      href={`https://wa.me/918446345207?text=${encodeURIComponent(
                        `Hello Aura Thrills, I would like to enquire about ${placeName} (${pkg.duration}).`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="py-2.5 px-2 rounded-xl border border-slate-300 hover:border-slate-400 hover:bg-slate-100 text-slate-800 font-bold text-xs uppercase tracking-wider transition-all cursor-pointer text-center flex items-center justify-center whitespace-nowrap shadow-sm"
                    >
                      Enquire
                    </a>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectPackage && onSelectPackage(pkg);
                      }}
                      className="py-2.5 px-2 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md hover:shadow-sky-500/25 cursor-pointer text-center flex items-center justify-center whitespace-nowrap"
                    >
                      View Itinerary
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
