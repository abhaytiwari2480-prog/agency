import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, MessageCircle, Search } from 'lucide-react';

export default function Navbar({
  activeSection,
  setActiveSection,
  onOpenSearch,
  onOpenPlanner,
  onSelectDestination
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, []);

  const scrollTo = (id) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 85;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
          isScrolled ? 'py-2.5 px-4 sm:px-8' : 'py-3 sm:py-4 px-4 sm:px-8'
        }`}
      >
        <div
          className={`max-w-7xl mx-auto transition-all duration-500 bg-white/95 backdrop-blur-2xl rounded-2xl px-4 sm:px-6 py-2 sm:py-2.5 flex items-center justify-between border border-slate-200/90 text-[#0F172A] ${
            isScrolled
              ? 'shadow-[0_12px_40px_rgba(15,23,42,0.10)]'
              : 'shadow-[0_6px_24px_rgba(15,23,42,0.06)]'
          }`}
        >
          {/* LEFT: Brand Logo (AURA TRILLS - Crisp Circular Crest & Balanced Wordmark) */}
          <div
            onClick={() => scrollTo('hero')}
            className={`cursor-pointer group flex items-center space-x-3 transition-all duration-700 ${
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
            }`}
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden flex items-center justify-center transition-transform duration-300 group-hover:scale-105 shadow-2xs p-1.5 border shrink-0 bg-white border-slate-200/90">
              <img
                src="/aura-trills-emblem.png"
                alt="Aura Trills Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col leading-none">
              <span
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                className="text-base sm:text-xl font-bold tracking-[0.12em] uppercase text-[#070B14] drop-shadow-[0_1px_0_rgba(15,23,42,0.05)]"
              >
                AURA TRILLS
              </span>
              <span className="text-[8px] sm:text-[8.5px] tracking-[0.26em] uppercase font-bold mt-1 text-[#7A1E2E]">
                CURATED EXPEDITIONS
              </span>
            </div>
          </div>

          {/* CENTER: Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-7">
            <button
              onClick={() => scrollTo('hero')}
              className={`text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 nav-link-underline cursor-pointer ${
                activeSection === 'hero'
                  ? 'text-slate-900 active font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              } ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'}`}
              style={{ transitionDelay: '100ms' }}
            >
              Home
            </button>

            <button
              onClick={() => scrollTo('packages')}
              className={`text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 nav-link-underline cursor-pointer ${
                activeSection === 'packages'
                  ? 'text-slate-900 active font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              } ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'}`}
              style={{ transitionDelay: '180ms' }}
            >
              Destinations
            </button>

            <button
              onClick={() => scrollTo('treks-camping')}
              className={`text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 nav-link-underline cursor-pointer ${
                activeSection === 'treks-camping'
                  ? 'text-slate-900 active font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              } ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'}`}
              style={{ transitionDelay: '260ms' }}
            >
              Treks
            </button>

            <button
              onClick={() => scrollTo('about')}
              className={`text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 nav-link-underline cursor-pointer ${
                activeSection === 'about'
                  ? 'text-slate-900 active font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              } ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'}`}
              style={{ transitionDelay: '340ms' }}
            >
              About
            </button>

            <button
              onClick={() => scrollTo('feedback')}
              className={`text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 nav-link-underline cursor-pointer ${
                activeSection === 'feedback'
                  ? 'text-slate-900 active font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              } ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'}`}
              style={{ transitionDelay: '420ms' }}
            >
              Reviews
            </button>
          </nav>

          {/* RIGHT: Search Button & Mobile Menu Toggle */}
          <div
            className={`flex items-center gap-2 transition-all duration-700 ${
              loaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
            }`}
          >
            <button
              onClick={onOpenSearch}
              aria-label="Search destinations"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer border bg-slate-100/90 hover:bg-slate-200/80 text-slate-700 border-slate-200/80"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Search</span>
            </button>

            {/* Mobile Menu Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-1.5 sm:p-2 transition-colors focus:outline-none cursor-pointer text-slate-800 hover:text-black"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE MENU */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#121F2B] text-white flex flex-col justify-between p-8 pt-28 overflow-y-auto animate-fade-in lg:hidden">
          <div className="space-y-6">
            <div className="text-[10px] tracking-[0.3em] uppercase text-[var(--theme-gold)] font-semibold">
              NAVIGATION
            </div>
            <div className="flex flex-col space-y-4">
              <button
                onClick={() => scrollTo('hero')}
                className="text-left font-serif text-2xl text-white hover:text-[var(--theme-gold)] transition-colors"
              >
                01. Home
              </button>
              <button
                onClick={() => scrollTo('packages')}
                className="text-left font-serif text-2xl text-white hover:text-[var(--theme-gold)] transition-colors"
              >
                02. Curated Destinations
              </button>
              <button
                onClick={() => scrollTo('treks-camping')}
                className="text-left font-serif text-2xl text-white hover:text-[var(--theme-gold)] transition-colors"
              >
                03. Treks &amp; Camping
              </button>
              <button
                onClick={() => scrollTo('about')}
                className="text-left font-serif text-2xl text-white hover:text-[var(--theme-gold)] transition-colors"
              >
                04. About Aura Trills
              </button>
              <button
                onClick={() => scrollTo('feedback')}
                className="text-left font-serif text-2xl text-white hover:text-[var(--theme-gold)] transition-colors"
              >
                05. Guest Reviews & Feedback
              </button>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 space-y-3">
            <a
              href={`https://wa.me/918446345207?text=${encodeURIComponent('Hello Aura Trills! I am exploring your website and want to plan a trip. Please share your package options and details.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full border border-white/20 bg-white/5 text-white font-semibold py-3 px-6 rounded-xl text-xs flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>Direct WhatsApp: +91-8446345207</span>
            </a>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenPlanner();
              }}
              className="w-full bg-white text-[#0F172A] font-bold py-3 px-6 rounded-xl uppercase tracking-[0.18em] text-xs flex items-center justify-center gap-2 shadow-lg"
            >
              <span>Design My Journey</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
