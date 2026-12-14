import React from 'react';
import { Clock, ArrowRight, BookOpen } from 'lucide-react';
import { ARTICLES } from '../data/travelData';

export default function TravelJournal({ onSelectArticle }) {
  const featuredArticle = ARTICLES[0];
  const sideArticles = ARTICLES.slice(1, 5);

  return (
    <section id="journal" className="py-24 sm:py-32 bg-[var(--theme-light-bg)] text-[var(--theme-primary-dark)] relative transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-8 h-px bg-[var(--theme-gold)]"></span>
              <span className="text-xs uppercase tracking-[0.25em] text-[var(--theme-gold)] font-semibold">
                EDITORIAL ESSAYS & GUIDES
              </span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal text-[var(--theme-primary-dark)] tracking-tight">
              THE TRAVEL JOURNAL
            </h2>
            <p className="text-[var(--theme-primary-dark)]/80 text-base sm:text-lg max-w-xl mt-4 font-light leading-relaxed">
              Dispatches from the field. Perspectives on culture, architecture, rare wildlife, and the philosophy of meaningful movement.
            </p>
          </div>

          <div className="text-xs uppercase tracking-[0.2em] text-[var(--theme-gold)] font-semibold flex items-center gap-2">
            <BookOpen className="w-4 h-4" />
            <span>Curated by Aura Thrills Editorial Board</span>
          </div>
        </div>

        {/* Magazine Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Large Hero Feature (Col 7) */}
          <div
            onClick={() => onSelectArticle(featuredArticle)}
            className="lg:col-span-7 group bg-white rounded-2xl overflow-hidden border border-[var(--theme-border-gold)]/60 hover:border-[var(--theme-gold)] transition-all duration-500 shadow-md hover:shadow-2xl hover:-translate-y-1.5 cursor-pointer flex flex-col justify-between"
          >
            <div className="relative h-[340px] sm:h-[420px] overflow-hidden">
              <img
                src={featuredArticle.image}
                alt={featuredArticle.title}
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108"
              />
              <div className="absolute top-4 left-4 bg-[var(--theme-primary-dark)]/90 backdrop-blur-md text-[var(--theme-gold)] text-[10px] uppercase tracking-[0.2em] font-semibold px-3 py-1 rounded-full border border-[var(--theme-border-gold)]">
                {featuredArticle.category}
              </div>
              <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md text-white text-xs px-3 py-1 rounded-full flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[var(--theme-gold)]" />
                <span>{featuredArticle.readTime}</span>
              </div>
            </div>

            <div className="p-8 sm:p-10 flex-1 flex flex-col justify-between">
              <div>
                <div className="text-[11px] uppercase tracking-[0.2em] text-[var(--theme-gold)] font-semibold mb-2">
                  Featured Story • {featuredArticle.author}
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl text-[var(--theme-primary-dark)] font-normal mb-3 group-hover:text-[var(--theme-gold)] transition-colors leading-snug">
                  {featuredArticle.title}
                </h3>
                <div className="font-serif italic text-lg text-[var(--theme-secondary-dark)] mb-4">
                  {featuredArticle.subtitle}
                </div>
                <p className="text-sm text-[var(--theme-primary-dark)]/80 font-light leading-relaxed line-clamp-3">
                  {featuredArticle.excerpt}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[var(--theme-border-gold)]/40 flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[var(--theme-primary-dark)] group-hover:text-[var(--theme-gold)] transition-colors">
                  Read Full Feature
                </span>
                <ArrowRight className="w-4 h-4 text-[var(--theme-gold)] transition-transform duration-300 group-hover:translate-x-2" />
              </div>
            </div>
          </div>

          {/* Secondary Editorial Articles Stack (Col 5) */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            {sideArticles.map((article) => (
              <div
                key={article.id}
                onClick={() => onSelectArticle(article)}
                className="group bg-white rounded-xl p-5 border border-[var(--theme-border-gold)]/60 hover:border-[var(--theme-gold)] transition-all duration-300 shadow-sm hover:shadow-lg cursor-pointer flex gap-5 items-center"
              >
                <div className="w-28 sm:w-36 h-28 sm:h-32 rounded-lg overflow-hidden shrink-0 relative">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute bottom-1 right-1 bg-black/60 text-white text-[9px] px-1.5 py-0.5 rounded">
                    {article.readTime}
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="text-[10px] uppercase tracking-[0.2em] text-[var(--theme-gold)] font-semibold mb-1 truncate">
                    {article.category}
                  </div>
                  <h4 className="font-serif text-lg sm:text-xl font-normal text-[var(--theme-primary-dark)] group-hover:text-[var(--theme-gold)] transition-colors line-clamp-2 leading-snug mb-1">
                    {article.title}
                  </h4>
                  <p className="text-xs text-[var(--theme-primary-dark)]/75 font-light line-clamp-2 leading-relaxed">
                    {article.excerpt}
                  </p>
                  <div className="mt-2 inline-flex items-center gap-1 text-[11px] uppercase tracking-wider text-[var(--theme-primary-dark)] font-semibold group-hover:text-[var(--theme-gold)] transition-colors">
                    <span>Read Essay</span>
                    <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
