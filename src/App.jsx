import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Packages from './components/Packages';
import TreksAndCamping from './components/TreksAndCamping';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import WhatsAppFloatingButton from './components/WhatsAppFloatingButton';

// Code-split heavy below-the-fold marquee/reviews & modals so initial load stays ultra-fast
const TripMemoriesMarquee = lazy(() => import('./components/TripMemoriesMarquee'));
const Testimonials = lazy(() => import('./components/Testimonials'));

// Code-split modals so initial page load & mobile paint stay fast
const DestinationModal = lazy(() => import('./components/DestinationModal'));
const PackageModal = lazy(() => import('./components/PackageModal'));
const ArticleModal = lazy(() => import('./components/ArticleModal'));
const SearchModal = lazy(() => import('./components/SearchModal'));
const ConciergeModal = lazy(() => import('./components/ConciergeModal'));
const DownloadBrochureModal = lazy(() => import('./components/DownloadBrochureModal'));
const VisitorEnquiryModal = lazy(() => import('./components/VisitorEnquiryModal'));

// Data & SEO
import { DESTINATIONS, PACKAGES } from './data/travelData';
import { applySeoMetadata } from './lib/seo';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  
  // Theme State: defaults to 'luminous' (Bright, non-red luxury palette)
  const [currentTheme, setCurrentTheme] = useState('luminous');

  // Modal States
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [returnDestination, setReturnDestination] = useState(null);
  const destinationScrollRef = useRef({});
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [downloadPackage, setDownloadPackage] = useState(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isConciergeOpen, setIsConciergeOpen] = useState(false);
  const [isVisitorEnquiryOpen, setIsVisitorEnquiryOpen] = useState(false);
  const [plannerInitialStyle, setPlannerInitialStyle] = useState('');
  const [plannerMode, setPlannerMode] = useState('package');

  const hasOpenOverlay = Boolean(
    selectedDestination ||
      selectedPackage ||
      downloadPackage ||
      selectedArticle ||
      isSearchOpen ||
      isConciergeOpen ||
      isVisitorEnquiryOpen
  );
  const pushedOverlayHistoryRef = useRef(false);
  const handleBackNavigationRef = useRef(null);

  handleBackNavigationRef.current = () => {
    if (downloadPackage) {
      setDownloadPackage(null);
    } else if (selectedPackage) {
      setSelectedPackage(null);
      if (returnDestination) {
        setSelectedDestination(returnDestination);
        setReturnDestination(null);
        // Keep history entry active for the restored destination folder
        window.history.pushState({ auraOverlay: true }, '', window.location.href);
        pushedOverlayHistoryRef.current = true;
      }
    } else if (selectedDestination) {
      if (selectedDestination.id) destinationScrollRef.current[selectedDestination.id] = 0;
      setSelectedDestination(null);
    } else if (isConciergeOpen) {
      setIsConciergeOpen(false);
    } else if (isSearchOpen) {
      setIsSearchOpen(false);
    } else if (selectedArticle) {
      setSelectedArticle(null);
    } else if (isVisitorEnquiryOpen) {
      setIsVisitorEnquiryOpen(false);
    }
  };

  // Handle mobile/browser Back button so closing folders/modals does not exit the website
  useEffect(() => {
    if (hasOpenOverlay && !pushedOverlayHistoryRef.current) {
      window.history.pushState({ auraOverlay: true }, '', window.location.href);
      pushedOverlayHistoryRef.current = true;
    } else if (!hasOpenOverlay && pushedOverlayHistoryRef.current) {
      pushedOverlayHistoryRef.current = false;
      if (window.history.state?.auraOverlay) {
        window.history.back();
      }
    }
  }, [hasOpenOverlay]);

  useEffect(() => {
    const onPopState = () => {
      if (pushedOverlayHistoryRef.current) {
        pushedOverlayHistoryRef.current = false;
        handleBackNavigationRef.current?.();
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Auto-open quick visitor enquiry form 15 seconds after opening website
  useEffect(() => {
    try {
      if (sessionStorage.getItem('aura_enquiry_dismissed') === '1') return;
    } catch {
      // ignore
    }
    const timer = setTimeout(() => {
      setIsVisitorEnquiryOpen(true);
    }, 15000);
    return () => clearTimeout(timer);
  }, []);

  // Sync initial view if opened via deep-link query URL (?destination=... or ?package=...)
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const pkgId = params.get('package');
      const destId = params.get('destination');
      if (pkgId) {
        const matchedPkg = PACKAGES.find((p) => p.id === pkgId);
        if (matchedPkg) setSelectedPackage(matchedPkg);
      } else if (destId) {
        const matchedDest = DESTINATIONS.find((d) => d.id === destId);
        if (matchedDest) setSelectedDestination(matchedDest);
      }
    } catch {
      // ignore invalid URL params
    }
  }, []);

  // Dynamically update page title, meta description, canonical URL, and Open Graph tags
  useEffect(() => {
    const seo = applySeoMetadata({
      activeSection,
      selectedDestination,
      selectedPackage,
      selectedArticle,
    });
    if (!seo) return;
    try {
      if ((selectedPackage || selectedDestination) && seo.queryPath) {
        const current = `${window.location.pathname}${window.location.search}`;
        if (current !== seo.queryPath) {
          window.history.replaceState(window.history.state, '', seo.queryPath);
        }
      } else if (
        !hasOpenOverlay &&
        !window.history.state?.auraOverlay &&
        (window.location.search.includes('destination=') || window.location.search.includes('package='))
      ) {
        window.history.replaceState(window.history.state, '', '/');
      }
    } catch {
      // ignore history errors
    }
  }, [activeSection, selectedDestination, selectedPackage, selectedArticle, hasOpenOverlay]);

  // Apply theme data attribute to document root
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', currentTheme);
  }, [currentTheme]);

  // Zero-reflow IntersectionObserver scroll spy to update active section in navbar
  useEffect(() => {
    const sections = ['hero', 'packages', 'treks-camping', 'about', 'feedback'];
    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: 0.01 }
    );

    const attachObservers = () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      });
    };

    attachObservers();
    const lazyAttachTimer = setTimeout(attachObservers, 600);

    return () => {
      clearTimeout(lazyAttachTimer);
      observer.disconnect();
    };
  }, []);

  const handleOpenPlanner = (initialStyle = '', mode = 'package') => {
    setPlannerInitialStyle(typeof initialStyle === 'string' ? initialStyle : '');
    setPlannerMode(mode === 'trek' ? 'trek' : 'package');
    setIsConciergeOpen(true);
  };

  const handleExploreJourneys = () => {
    const element = document.getElementById('packages');
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#0F172A] selection:bg-blue-500/20 selection:text-blue-900 transition-colors duration-500">
      {/* Premium Navigation */}
      <Navbar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenPlanner={() => handleOpenPlanner()}
        onSelectDestination={(dest) => setSelectedDestination(dest)}
      />

      {/* 1. Hero Section (Bright light aesthetic, male traveler on green summit, updated headline, bottom search box) */}
      <Hero
        onExploreJourneys={handleExploreJourneys}
        onPlanTrip={() => handleOpenPlanner()}
        onSelectDestination={(dest) => setSelectedDestination(dest)}
        destinations={DESTINATIONS}
      />

      {/* 2. Curated Destinations Section */}
      <Packages
        onSelectDestination={(dest) => setSelectedDestination(dest)}
        onSelectPackage={(pkg) => setSelectedPackage(pkg)}
        onOpenPlanner={handleOpenPlanner}
      />

      {/* 3-6. Below-the-fold sections lazy-loaded after initial hero paint */}
      <Suspense fallback={null}>
        <TreksAndCamping
          onSelectDestination={(dest) => setSelectedDestination(dest)}
          onOpenPlanner={handleOpenPlanner}
        />
        <TripMemoriesMarquee />
        <Testimonials />
        <FinalCTA
          onPlanJourney={() => handleOpenPlanner()}
          onTalkToExpert={() => setIsConciergeOpen(true)}
        />
        <Footer
          onNavigate={(id) => {
            const el = document.getElementById(id);
            if (el) {
              el.scrollIntoView({ behavior: 'smooth' });
            }
          }}
          onOpenPlanner={() => handleOpenPlanner()}
        />
      </Suspense>

      {/* 11. Always-Visible Floating WhatsApp Chat Button with Pulse Animation */}
      <WhatsAppFloatingButton
        phoneNumber="918446345207"
        defaultMessage="Hello Aura Thrills! I am exploring your website and want to plan a trip. Please share your package options and details."
      />

      {/* INTERACTIVE MODALS (Code-split & lazy-loaded on demand) */}
      <Suspense fallback={null}>
      {selectedDestination && (
        <DestinationModal
          destination={selectedDestination}
          initialScrollTop={destinationScrollRef.current[selectedDestination.id] || 0}
          onClose={() => {
            if (selectedDestination?.id) {
              destinationScrollRef.current[selectedDestination.id] = 0;
            }
            setSelectedDestination(null);
            setReturnDestination(null);
          }}
          onSelectPackage={(pkg, scrollTop = 0) => {
            if (selectedDestination?.id) {
              destinationScrollRef.current[selectedDestination.id] = scrollTop;
            }
            setReturnDestination(selectedDestination);
            setSelectedDestination(null);
            setSelectedPackage(pkg);
          }}
          onOpenPlanner={(destName) => {
            const trekIds = ['hampta-pass', 'kedarkantha', 'chopta-tungnath', 'triund', 'valley-of-flowers'];
            const mode = trekIds.includes(selectedDestination?.id) ? 'trek' : 'package';
            setReturnDestination(null);
            setSelectedDestination(null);
            handleOpenPlanner(destName, mode);
          }}
        />
      )}

      {selectedPackage && (
        <PackageModal
          packageItem={selectedPackage}
          onBack={
            returnDestination
              ? () => {
                  setSelectedPackage(null);
                  setSelectedDestination(returnDestination);
                  setReturnDestination(null);
                }
              : undefined
          }
          onClose={() => {
            setSelectedPackage(null);
            setReturnDestination(null);
          }}
          onDownloadPackage={(pkg) => setDownloadPackage(pkg)}
          onOpenPlanner={(pkgName) => {
            setSelectedPackage(null);
            setReturnDestination(null);
            handleOpenPlanner(pkgName);
          }}
        />
      )}

      {/* Package Brochure / Itinerary Download Modal with Lead Capture (Name, People, WhatsApp) */}
      {!!downloadPackage && (
        <DownloadBrochureModal
          packageItem={downloadPackage}
          isOpen={!!downloadPackage}
          onClose={() => setDownloadPackage(null)}
        />
      )}

      {selectedArticle && (
        <ArticleModal
          article={selectedArticle}
          onClose={() => setSelectedArticle(null)}
          onOpenPlanner={(topic) => {
            setSelectedArticle(null);
            handleOpenPlanner(topic);
          }}
        />
      )}

      {/* Global Interactive Search Modal */}
      {isSearchOpen && (
        <SearchModal
          isOpen={isSearchOpen}
          onClose={() => setIsSearchOpen(false)}
          onSelectDestination={(dest) => {
            setIsSearchOpen(false);
            setSelectedDestination(dest);
          }}
          onSelectPackage={(pkg) => {
            setIsSearchOpen(false);
            setSelectedPackage(pkg);
          }}
          onSelectArticle={(article) => {
            setIsSearchOpen(false);
            setSelectedArticle(article);
          }}
          onOpenPlanner={(query) => {
            setIsSearchOpen(false);
            handleOpenPlanner(query);
          }}
        />
      )}

      {/* Direct Concierge / Customize Packages Modal */}
      {isConciergeOpen && (
        <ConciergeModal
          isOpen={isConciergeOpen}
          onClose={() => setIsConciergeOpen(false)}
          initialDestination={plannerInitialStyle}
          mode={plannerMode}
        />
      )}

      {/* 15-Second Automatic Visitor Enquiry Popup */}
      {isVisitorEnquiryOpen && (
        <VisitorEnquiryModal
          isOpen={isVisitorEnquiryOpen}
          onClose={() => setIsVisitorEnquiryOpen(false)}
        />
      )}
      </Suspense>
    </div>
  );
}
