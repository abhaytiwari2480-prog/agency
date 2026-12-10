import React, { useState, useEffect } from 'react';
import { X, Search, MapPin, Compass, BookOpen, ArrowRight } from 'lucide-react';
import { DESTINATIONS, PACKAGES, ARTICLES } from '../data/travelData';

export default function SearchModal({
  isOpen,
  onClose,
  onSelectDestination,
  onSelectPackage,
  onSelectArticle,
  onOpenPlanner
}) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = query.toLowerCase().trim();

  const matchingDestinations = DESTINATIONS
    .map(d => {
      const name = d.name.toLowerCase();
      const country = (d.country || '').toLowerCase();
      const headline = (d.headline || '').toLowerCase();
      const tagline = (d.tagline || '').toLowerCase();

      let score = 0;
      if (!q) score = 1;
      else if (name === q) score = 5;
      else if (name.startsWith(q)) score = 4;
      else if (name.includes(q)) score = 3;
      else if (headline.includes(q) || tagline.includes(q)) score = 2;
      else if (country.includes(q)) score = 1;

      return { d, score };
    })
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(item => item.d);

  const matchingPackages = PACKAGES.filter(
    p => p.name.toLowerCase().includes(q) || p.destination.toLowerCase().includes(q) || p.shortDescription.toLowerCase().includes(q)
  );

  const matchingArticles = ARTICLES.filter(
    a => a.title.toLowerCase().includes(q) || a.subtitle.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q)
  );

  const displayedDestinations = q ? matchingDestinations : matchingDestinations.slice(0, 3);
  const displayedPackages = q ? matchingPackages : [];

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-sm flex items-start justify-center p-4 sm:p-6 pt-20 animate-fade-in">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl border border-slate-200/90 shadow-2xl overflow-hidden text-slate-900">
        {/* Search Input Bar */}
        <div className="p-4 sm:p-5 border-b border-slate-200/80 flex items-center gap-3 bg-[#F9FAFB]">
          <Search className="w-5 h-5 text-[#0369A1] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search destinations (Coorg, Udaipur, Manali, Treks)..."
            className="w-full bg-transparent text-slate-900 placeholder-slate-400 focus:outline-none text-sm sm:text-base font-medium"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs font-medium text-slate-500 hover:text-slate-800 px-2 py-1 rounded-lg hover:bg-slate-200/70 transition-colors cursor-pointer"
            >
              Clear
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200 transition-colors cursor-pointer"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results Container */}
        <div className="p-5 sm:p-6 max-h-[68vh] overflow-y-auto space-y-6">
          {!q && (
            <div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-[#0369A1] font-semibold mb-3">
                POPULAR SEARCHES
              </div>
              <div className="flex flex-wrap gap-2">
                {['Manali', 'Coorg', 'Udaipur'].map((term) => (
                  <button
                    key={term}
                    onClick={() => setQuery(term)}
                    className="text-xs px-4 py-1.5 rounded-full bg-sky-50/80 text-[#0369A1] hover:bg-[#0369A1] hover:text-white border border-sky-200/80 font-medium transition-all cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}

          {displayedDestinations.length > 0 && (
            <div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-[#0369A1] font-semibold mb-3 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                <span>{q ? `Destinations (${displayedDestinations.length})` : 'Suggested Destinations'}</span>
              </div>
              <div className="space-y-2">
                {displayedDestinations.map(d => (
                  <div
                    key={d.id}
                    onClick={() => {
                      onClose();
                      onSelectDestination(d);
                    }}
                    className="p-3.5 rounded-2xl bg-[#F8FAFC] hover:bg-sky-50/70 border border-slate-200/80 hover:border-[#0369A1]/40 transition-all cursor-pointer flex items-center justify-between group"
                  >
                    <div>
                      <div className="font-sans text-base text-slate-900 font-semibold">{d.name}</div>
                      <div className="text-xs text-slate-500 font-normal">
                        {d.duration ? `${d.country} • ${d.duration}` : d.country}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#0369A1] group-hover:translate-x-0.5 transition-transform" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {displayedPackages.length > 0 && (
            <div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-[#0369A1] font-semibold mb-3 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5" />
                <span>Curated Packages ({displayedPackages.length})</span>
              </div>
              <div className="space-y-2">
                {displayedPackages.map(pkg => (
                  <div
                    key={pkg.id}
                    onClick={() => {
                      onClose();
                      onSelectPackage(pkg);
                    }}
                    className="p-3.5 rounded-2xl bg-[#F8FAFC] hover:bg-sky-50/70 border border-slate-200/80 hover:border-[#0369A1]/40 transition-all cursor-pointer flex items-center justify-between group"
                  >
                    <div>
                      <div className="font-sans text-base text-slate-900 font-semibold">{pkg.name}</div>
                      <div className="text-xs text-[#0369A1] font-medium">
                        {pkg.destination} • Starting ₹{pkg.startingPriceINR.toLocaleString('en-IN')}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#0369A1] group-hover:translate-x-0.5 transition-transform" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {q && displayedDestinations.length === 0 && displayedPackages.length === 0 && (
            <div className="text-center py-8 space-y-3">
              <p className="text-sm text-slate-500">No direct match for "{query.trim()}" — customize a custom itinerary instead.</p>
              <button
                type="button"
                onClick={() => onOpenPlanner && onOpenPlanner(query.trim())}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Request Custom Trip
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
