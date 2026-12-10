import React, { useEffect } from 'react';
import { X, Clock, User, ArrowRight } from 'lucide-react';

export default function ArticleModal({ article, onClose, onOpenPlanner }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!article) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex justify-center items-start p-4 sm:p-6 pt-16 sm:pt-20 pb-20 animate-fade-in">
      <div className="relative w-full max-w-3xl bg-[#121F2B] rounded-3xl border border-[var(--theme-border-gold)] shadow-2xl overflow-hidden text-white my-4">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-30 w-10 h-10 rounded-full bg-black/70 hover:bg-black/95 backdrop-blur-md border border-white/20 hover:border-[var(--theme-gold)] text-white hover:text-[var(--theme-gold)] flex items-center justify-center transition-all cursor-pointer shadow-lg"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative h-80 sm:h-96">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--theme-light-bg)] via-black/20 to-transparent"></div>
          <div className="absolute top-6 left-6 bg-[var(--theme-primary-dark)]/90 backdrop-blur-md text-[var(--theme-gold)] text-[10px] uppercase tracking-[0.2em] font-semibold px-3.5 py-1.5 rounded-full border border-[var(--theme-border-gold)]">
            {article.category}
          </div>
        </div>

        <div className="p-8 sm:p-12 space-y-6">
          <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--theme-primary-dark)]/70 uppercase tracking-widest pb-4 border-b border-[var(--theme-border-gold)]/40">
            <div className="flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-[var(--theme-gold)]" />
              <span>{article.author}</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[var(--theme-gold)]" />
              <span>{article.readTime}</span>
            </div>
          </div>

          <div>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[var(--theme-primary-dark)] leading-tight mb-2">
              {article.title}
            </h1>
            <p className="font-serif italic text-xl text-[var(--theme-secondary-dark)] font-light">
              {article.subtitle}
            </p>
          </div>

          <div className="text-base text-[var(--theme-primary-dark)]/90 font-light leading-relaxed space-y-4 pt-2">
            {article.content.split('\n\n').map((paragraph, index) => (
              <p key={index} className="leading-loose">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-8 p-6 rounded-2xl bg-[var(--theme-primary-dark)] text-white border border-[var(--theme-border-gold)] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-[var(--theme-gold)] font-semibold mb-1">
                EXPERIENCE THIS REGION
              </div>
              <h4 className="font-serif text-xl font-normal">
                Ready to craft your private expedition?
              </h4>
            </div>
            <button
              onClick={() => {
                onClose();
                onOpenPlanner(article.title);
              }}
              className="shrink-0 bg-[var(--theme-gold)] hover:bg-[var(--theme-gold-light)] text-[var(--theme-primary-dark)] font-semibold text-xs uppercase tracking-[0.18em] py-3 px-6 rounded-md transition-all shadow-md cursor-pointer flex items-center gap-2"
            >
              <span>Design Custom Journey</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
