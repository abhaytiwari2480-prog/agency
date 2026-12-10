import React, { useEffect } from 'react';
import { X, ArrowRight, Clock, Star, MapPin, CheckCircle2, Sparkles, ShieldCheck } from 'lucide-react';

export default function PackageFolderModal({ folder, onClose, onSelectPackage }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!folder) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex justify-center items-center p-4 sm:p-6 pt-16 sm:pt-20 pb-20 animate-fade-in">
      <div className="relative w-full max-w-3xl bg-[#0F1D2B] rounded-3xl border border-sky-500/40 shadow-2xl overflow-hidden text-white my-4">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-30 w-10 h-10 rounded-full bg-black/70 hover:bg-black/95 backdrop-blur-md border border-white/20 hover:border-sky-400 text-white hover:text-sky-300 flex items-center justify-center transition-all cursor-pointer shadow-lg"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="relative p-6 sm:p-8 bg-gradient-to-b from-[#16293D] to-[#0F1D2B] border-b border-white/10">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] bg-sky-500/20 text-sky-300 border border-sky-400/30 px-3 py-1 rounded-full">
              {folder.destination} CURATED EXPEDITIONS
            </span>
            <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
              {folder.packages.length} Curated {folder.packages.length === 1 ? 'Package' : 'Packages'} Available
            </span>
          </div>
          <h2 className="font-serif text-2xl sm:text-4xl font-normal text-white mt-1">
            Choose Your {folder.destination} Journey
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 font-light mt-1.5 max-w-xl leading-relaxed">
            Select the itinerary that best fits your travel schedule. Tap any package below to explore full day-wise itinerary, stays, dates, and live pricing.
          </p>
        </div>

        {/* Packages Selection List / Grid */}
        <div className="p-6 sm:p-8 space-y-4 max-h-[65vh] overflow-y-auto">
          {folder.packages.map((pkg, idx) => {
            const priceFormatted = `₹${pkg.startingPriceINR.toLocaleString('en-IN')}`;
            const originalPriceFormatted = pkg.originalPriceINR
              ? `₹${pkg.originalPriceINR.toLocaleString('en-IN')}`
              : `₹${(Math.round((pkg.startingPriceINR * 1.15) / 100) * 100).toLocaleString('en-IN')}`;

            return (
              <div
                key={pkg.id}
                onClick={() => {
                  onClose();
                  onSelectPackage(pkg);
                }}
                className="group p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-[#172A3C] to-[#122232] border border-slate-700/80 hover:border-sky-400/90 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-sky-500/15 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                {/* Left Info Column */}
                <div className="flex-1 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-blue-600/30 text-sky-200 border border-sky-400/40 px-2.5 py-0.5 rounded-md">
                      {pkg.badge || 'Curated'}
                    </span>
                    <span className="flex items-center gap-1 text-[11px] font-semibold text-slate-300 bg-white/5 px-2.5 py-0.5 rounded-md border border-white/10">
                      <Clock className="w-3 h-3 text-sky-400" />
                      <span>{pkg.duration}</span>
                    </span>
                    <span className="flex items-center gap-1 text-[11px] font-semibold text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded-md border border-amber-500/20">
                      <Star className="w-3 h-3 fill-amber-300 text-amber-300" />
                      <span>{pkg.rating} ({pkg.reviewsCount})</span>
                    </span>
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-white group-hover:text-sky-300 transition-colors">
                    {pkg.name}
                  </h3>

                  {pkg.route && (
                    <div className="text-[11px] text-sky-300 font-medium truncate bg-sky-950/70 border border-sky-800/40 px-3 py-1 rounded-lg">
                      {pkg.route.join(' → ')}
                    </div>
                  )}

                  <p className="text-xs text-slate-300 font-light line-clamp-2 leading-relaxed">
                    {pkg.shortDescription}
                  </p>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-[11px] text-slate-300">
                    {pkg.inclusions && pkg.inclusions.slice(0, 2).map((inc, i) => (
                      <div key={i} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span className="truncate max-w-xs">{inc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Price & Select Button */}
                <div className="flex md:flex-col items-center md:items-end justify-between md:justify-center gap-3 pt-3 md:pt-0 border-t md:border-t-0 border-white/10 shrink-0">
                  <div className="text-left md:text-right">
                    <span className="text-[10px] uppercase tracking-wider text-slate-400 block">Starting from</span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-xs text-slate-400 line-through">{originalPriceFormatted}</span>
                      <span className="font-serif text-2xl text-sky-300 font-extrabold">{priceFormatted}</span>
                    </div>
                    <span className="text-[10px] text-slate-400">per person</span>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onClose();
                      onSelectPackage(pkg);
                    }}
                    className="py-2.5 px-5 bg-gradient-to-r from-sky-500 via-cyan-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg shadow-sky-500/25 flex items-center gap-2 group-hover:scale-105 cursor-pointer whitespace-nowrap"
                  >
                    <span>Explore Itinerary</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer info */}
        <div className="p-4 sm:p-5 bg-black/40 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Guaranteed fixed departure dates & personalized road captain</span>
          </div>
          <button
            onClick={onClose}
            className="text-xs uppercase tracking-wider text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            Close ✕
          </button>
        </div>
      </div>
    </div>
  );
}
