import React, { useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  MapPin,
} from 'lucide-react';
import { DESTINATIONS } from '../data/travelData';

export default function TripPlanner({ initialStyle = '', currency = 'INR' }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    destinationType: 'india',
    destinationsSelected: ['Kashmir'],
    travelMonth: 'September 2026',
    duration: '6-9 Days',
    travelersCount: '2 Adults (Couple / Honeymoon)',
    travelStyle: initialStyle || 'Ultra-Luxury & Pampering',
    budgetTier: '₹2,00,000 - ₹4,00,000 per person',
    specialRequests: 'Prefer private villa with plunge pool, private butler, and evening sunset cruises.',
    fullName: '',
    email: '',
    phone: '',
    consultationPreference: 'WhatsApp Concierge'
  });

  const totalSteps = 6;

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      setSubmitted(true);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const toggleDestination = (name) => {
    setFormData(prev => {
      const exists = prev.destinationsSelected.includes(name);
      if (exists) {
        return {
          ...prev,
          destinationsSelected: prev.destinationsSelected.filter(d => d !== name)
        };
      } else {
        return {
          ...prev,
          destinationsSelected: [...prev.destinationsSelected, name]
        };
      }
    });
  };

  return (
    <section id="trip-planner" className="py-24 sm:py-32 bg-[var(--theme-primary-dark)] text-white relative overflow-hidden transition-colors duration-500">
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-[var(--theme-gold)]/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-[var(--theme-secondary-dark)]/40 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-6 sm:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-6 h-px bg-[var(--theme-gold)]"></span>
            <span className="text-xs uppercase tracking-[0.25em] text-[var(--theme-gold)] font-semibold">
              BESPOKE EXPEDITION ATELIER
            </span>
            <span className="w-6 h-px bg-[var(--theme-gold)]"></span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal text-white tracking-tight">
            LET'S DESIGN YOUR JOURNEY
          </h2>
          <p className="text-[var(--theme-light-secondary)] text-base sm:text-lg mt-4 font-light leading-relaxed">
            Step through our interactive questionnaire. A dedicated private journey curator will handcraft your bespoke proposal within 24 hours.
          </p>
        </div>

        {/* Card Container */}
        <div className="bg-[var(--theme-secondary-dark)]/85 rounded-3xl border border-[var(--theme-border-gold)] p-8 sm:p-12 shadow-2xl backdrop-blur-xl relative">
          {!submitted ? (
            <div>
              {/* Progress Bar & Indicators */}
              <div className="mb-10">
                <div className="flex items-center justify-between text-xs tracking-wider uppercase text-[var(--theme-light-secondary)] mb-3">
                  <span className="font-medium text-[var(--theme-gold)]">
                    Step 0{currentStep} of 0{totalSteps}
                  </span>
                  <span>
                    {currentStep === 1 && "Destination Selection"}
                    {currentStep === 2 && "Travel Dates & Duration"}
                    {currentStep === 3 && "Number of Travelers"}
                    {currentStep === 4 && "Preferred Travel Style"}
                    {currentStep === 5 && "Investment Tier"}
                    {currentStep === 6 && "Special Requests & Details"}
                  </span>
                </div>

                <div className="w-full bg-[var(--theme-primary-dark)] h-2 rounded-full overflow-hidden border border-[var(--theme-border-gold)]/30">
                  <div
                    className="bg-gradient-to-r from-[var(--theme-gold-light)] to-[var(--theme-gold)] h-full transition-all duration-500 ease-out"
                    style={{ width: `${(currentStep / totalSteps) * 100}%` }}
                  ></div>
                </div>

                <div className="hidden sm:flex justify-between items-center mt-4 px-2">
                  {[1, 2, 3, 4, 5, 6].map((s) => (
                    <div key={s} className="flex items-center gap-2">
                      <div
                        className={`w-7 h-7 rounded-full text-xs flex items-center justify-center font-serif transition-all ${
                          currentStep === s
                            ? 'bg-[var(--theme-gold)] text-[var(--theme-primary-dark)] font-bold ring-4 ring-[var(--theme-gold)]/20'
                            : currentStep > s
                            ? 'bg-[var(--theme-primary-dark)] text-[var(--theme-gold)] border border-[var(--theme-gold)]'
                            : 'bg-[var(--theme-primary-dark)]/50 text-[var(--theme-light-secondary)]/40 border border-white/5'
                        }`}
                      >
                        {currentStep > s ? '✓' : `0${s}`}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* STEP 1 */}
              {currentStep === 1 && (
                <div className="animate-fade-in space-y-6">
                  <div>
                    <h3 className="font-serif text-3xl font-normal text-white mb-2">
                      Where would you like to escape?
                    </h3>
                    <p className="text-sm text-[var(--theme-light-secondary)] font-light">
                      Select one or multiple destinations for your bespoke journey.
                    </p>
                  </div>

                  <div className="flex gap-4 border-b border-white/10 pb-4">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, destinationType: 'india' })}
                      className={`text-xs uppercase tracking-[0.2em] pb-1 cursor-pointer transition-colors ${
                        formData.destinationType === 'india'
                          ? 'text-[var(--theme-gold)] border-b-2 border-[var(--theme-gold)] font-semibold'
                          : 'text-[var(--theme-light-secondary)] hover:text-white'
                      }`}
                    >
                      India Escapes
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, destinationType: 'international' })}
                      className={`text-xs uppercase tracking-[0.2em] pb-1 cursor-pointer transition-colors ${
                        formData.destinationType === 'international'
                          ? 'text-[var(--theme-gold)] border-b-2 border-[var(--theme-gold)] font-semibold'
                          : 'text-[var(--theme-light-secondary)] hover:text-white'
                      }`}
                    >
                      International Wonders
                    </button>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {DESTINATIONS.filter(d => d.region === formData.destinationType).map((d) => {
                      const isSelected = formData.destinationsSelected.includes(d.name);
                      return (
                        <div
                          key={d.id}
                          onClick={() => toggleDestination(d.name)}
                          className={`p-4 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                            isSelected
                              ? 'bg-[var(--theme-primary-dark)] border-[var(--theme-gold)] text-white shadow-lg'
                              : 'bg-[var(--theme-primary-dark)]/50 border-white/10 text-[var(--theme-light-secondary)] hover:border-[var(--theme-gold)]/40'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <MapPin className={`w-4 h-4 ${isSelected ? 'text-[var(--theme-gold)]' : 'text-[var(--theme-light-secondary)]'}`} />
                            <span className="font-serif text-lg">{d.name}</span>
                          </div>
                          <div className={`w-5 h-5 rounded-full border flex items-center justify-center text-[10px] ${
                            isSelected ? 'bg-[var(--theme-gold)] border-[var(--theme-gold)] text-[var(--theme-primary-dark)]' : 'border-white/20'
                          }`}>
                            {isSelected && '✓'}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 2 */}
              {currentStep === 2 && (
                <div className="animate-fade-in space-y-6">
                  <div>
                    <h3 className="font-serif text-3xl font-normal text-white mb-2">
                      When do you plan to travel?
                    </h3>
                    <p className="text-sm text-[var(--theme-light-secondary)] font-light">
                      Select your ideal timing and estimated duration.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[var(--theme-gold)] font-medium mb-2">
                        Preferred Window / Month
                      </label>
                      <select
                        value={formData.travelMonth}
                        onChange={(e) => setFormData({ ...formData, travelMonth: e.target.value })}
                        className="w-full bg-[var(--theme-primary-dark)] text-white border border-white/15 rounded-xl p-3.5 focus:border-[var(--theme-gold)] focus:outline-none cursor-pointer"
                      >
                        <option value="Immediate (Next 30 Days)">Immediate (Next 30 Days)</option>
                        <option value="November 2026">November 2026</option>
                        <option value="December 2026 (Festive / New Year)">December 2026 (Festive / New Year)</option>
                        <option value="January - March 2027">January – March 2027 (Winter / Spring)</option>
                        <option value="April - June 2027">April – June 2027 (Summer Escapes)</option>
                        <option value="Flexible / Dates to be finalized">Flexible / Dates to be finalized</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[var(--theme-gold)] font-medium mb-2">
                        Journey Length
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {['3-5 Days', '6-9 Days', '10-14 Days', '15+ Days'].map((dur) => (
                          <button
                            key={dur}
                            type="button"
                            onClick={() => setFormData({ ...formData, duration: dur })}
                            className={`py-3 px-3 rounded-xl border text-xs tracking-wider transition-all cursor-pointer ${
                              formData.duration === dur
                                ? 'bg-[var(--theme-primary-dark)] border-[var(--theme-gold)] text-[var(--theme-gold)] font-semibold'
                                : 'bg-[var(--theme-primary-dark)]/50 border-white/10 text-[var(--theme-light-secondary)] hover:border-white/30'
                            }`}
                          >
                            {dur}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3 */}
              {currentStep === 3 && (
                <div className="animate-fade-in space-y-6">
                  <div>
                    <h3 className="font-serif text-3xl font-normal text-white mb-2">
                      Who will be traveling?
                    </h3>
                    <p className="text-sm text-[var(--theme-light-secondary)] font-light">
                      We tailor suites, private aircraft configurations, and logistics to your party.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { title: "Solo Voyager", desc: "Mindful exploration & personal sanctuary" },
                      { title: "2 Adults (Couple / Honeymoon)", desc: "Secluded suites, candlelit dining & romantic perks" },
                      { title: "Family with Children", desc: "Multi-bedroom villas, kid-friendly excursions & safety" },
                      { title: "Private Group (4+ Guests)", desc: "Private yacht / estate buyouts & bespoke group concierge" }
                    ].map((item) => (
                      <div
                        key={item.title}
                        onClick={() => setFormData({ ...formData, travelersCount: item.title })}
                        className={`p-5 rounded-xl border cursor-pointer transition-all ${
                          formData.travelersCount === item.title
                            ? 'bg-[var(--theme-primary-dark)] border-[var(--theme-gold)] shadow-xl text-white'
                            : 'bg-[var(--theme-primary-dark)]/50 border-white/10 text-[var(--theme-light-secondary)] hover:border-[var(--theme-gold)]/40'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-serif text-xl">{item.title}</h4>
                          <span className={`w-4 h-4 rounded-full border ${
                            formData.travelersCount === item.title ? 'bg-[var(--theme-gold)] border-[var(--theme-gold)]' : 'border-white/30'
                          }`}></span>
                        </div>
                        <p className="text-xs text-[var(--theme-light-secondary)]/80 font-light">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 4 */}
              {currentStep === 4 && (
                <div className="animate-fade-in space-y-6">
                  <div>
                    <h3 className="font-serif text-3xl font-normal text-white mb-2">
                      What is your travel rhythm?
                    </h3>
                    <p className="text-sm text-[var(--theme-light-secondary)] font-light">
                      Choose the primary atmosphere for your itinerary.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { title: "Ultra-Luxury & Pampering", desc: "Presidential suites, private butlers, fine dining" },
                      { title: "Culture & Living Heritage", desc: "Private palace access, historians, artisan guild trails" },
                      { title: "Adventure & Untamed Frontiers", desc: "Heli-skiing, wildlife tracking safaris, alpine chalets" },
                      { title: "Wellness, Calm & Restoration", desc: "Ayurvedic retreats, mountain yoga, silent spas" }
                    ].map((st) => (
                      <div
                        key={st.title}
                        onClick={() => setFormData({ ...formData, travelStyle: st.title })}
                        className={`p-5 rounded-xl border cursor-pointer transition-all ${
                          formData.travelStyle === st.title
                            ? 'bg-[var(--theme-primary-dark)] border-[var(--theme-gold)] shadow-xl text-white'
                            : 'bg-[var(--theme-primary-dark)]/50 border-white/10 text-[var(--theme-light-secondary)] hover:border-[var(--theme-gold)]/40'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-serif text-xl">{st.title}</h4>
                          <span className={`w-4 h-4 rounded-full border ${
                            formData.travelStyle === st.title ? 'bg-[var(--theme-gold)] border-[var(--theme-gold)]' : 'border-white/30'
                          }`}></span>
                        </div>
                        <p className="text-xs text-[var(--theme-light-secondary)]/80 font-light">{st.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 5 */}
              {currentStep === 5 && (
                <div className="animate-fade-in space-y-6">
                  <div>
                    <h3 className="font-serif text-3xl font-normal text-white mb-2">
                      Investment & Exclusivity Tier
                    </h3>
                    <p className="text-sm text-[var(--theme-light-secondary)] font-light">
                      Guides property selections and transit types.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                      {
                        tier: "Connoisseur",
                        amount: currency === 'INR' ? "₹1,50,000 - ₹3,00,000" : "$1,800 - $3,500",
                        desc: "5-star luxury heritage properties, private chauffeur, curated excursions"
                      },
                      {
                        tier: "Haute Collection",
                        amount: currency === 'INR' ? "₹3,00,000 - ₹6,00,000" : "$3,500 - $7,000",
                        desc: "Signature villa suites, private speedboats/helis, master chef tastings"
                      },
                      {
                        tier: "Royal Bespoke",
                        amount: currency === 'INR' ? "₹6,00,000+ / Unlimited" : "$7,000+ / Unlimited",
                        desc: "Private island buyouts, private air charters, after-hours monuments"
                      }
                    ].map((b) => (
                      <div
                        key={b.tier}
                        onClick={() => setFormData({ ...formData, budgetTier: `${b.tier} (${b.amount})` })}
                        className={`p-6 rounded-xl border cursor-pointer transition-all flex flex-col justify-between ${
                          formData.budgetTier.includes(b.tier)
                            ? 'bg-[var(--theme-primary-dark)] border-[var(--theme-gold)] shadow-xl text-white'
                            : 'bg-[var(--theme-primary-dark)]/50 border-white/10 text-[var(--theme-light-secondary)] hover:border-[var(--theme-gold)]/40'
                        }`}
                      >
                        <div>
                          <div className="text-[10px] uppercase tracking-widest text-[var(--theme-gold)] font-semibold mb-1">
                            {b.tier}
                          </div>
                          <div className="font-serif text-xl font-bold text-white mb-3">
                            {b.amount}
                          </div>
                          <p className="text-xs text-[var(--theme-light-secondary)]/80 font-light leading-relaxed">
                            {b.desc}
                          </p>
                        </div>
                        <div className="mt-4 pt-3 border-t border-white/10 text-[10px] text-[var(--theme-gold)]">
                          Per Traveler
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 6 */}
              {currentStep === 6 && (
                <div className="animate-fade-in space-y-6">
                  <div>
                    <h3 className="font-serif text-3xl font-normal text-white mb-2">
                      Special requests & Concierge delivery
                    </h3>
                    <p className="text-sm text-[var(--theme-light-secondary)] font-light">
                      Where should our Private Journey Specialist send your personalized proposal?
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[var(--theme-gold)] font-medium mb-1.5">
                        Special Requests or Preferences
                      </label>
                      <textarea
                        rows={3}
                        value={formData.specialRequests}
                        onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                        className="w-full bg-[var(--theme-primary-dark)] text-white border border-white/15 rounded-xl p-3.5 focus:border-[var(--theme-gold)] focus:outline-none text-sm leading-relaxed"
                        placeholder="e.g. Celebrating 10th anniversary, prefer lakefront suites, require organic meals..."
                      ></textarea>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs uppercase tracking-wider text-[var(--theme-light-secondary)] font-medium mb-1.5">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          className="w-full bg-[var(--theme-primary-dark)] text-white border border-white/15 rounded-xl p-3.5 focus:border-[var(--theme-gold)] focus:outline-none text-sm"
                          placeholder="Lord / Lady / Mr. / Ms. Alexander"
                        />
                      </div>
                      <div>
                        <label className="block text-xs uppercase tracking-wider text-[var(--theme-light-secondary)] font-medium mb-1.5">
                          Private Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full bg-[var(--theme-primary-dark)] text-white border border-white/15 rounded-xl p-3.5 focus:border-[var(--theme-gold)] focus:outline-none text-sm"
                          placeholder="client@sanctuary.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs uppercase tracking-wider text-[var(--theme-light-secondary)] font-medium mb-1.5">
                          Phone / WhatsApp with Country Code
                        </label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full bg-[var(--theme-primary-dark)] text-white border border-white/15 rounded-xl p-3.5 focus:border-[var(--theme-gold)] focus:outline-none text-sm"
                          placeholder="+1 (555) 000-0000 or +91 98..."
                        />
                      </div>
                      <div>
                        <label className="block text-xs uppercase tracking-wider text-[var(--theme-light-secondary)] font-medium mb-1.5">
                          Preferred Consultation Channel
                        </label>
                        <select
                          value={formData.consultationPreference}
                          onChange={(e) => setFormData({ ...formData, consultationPreference: e.target.value })}
                          className="w-full bg-[var(--theme-primary-dark)] text-white border border-white/15 rounded-xl p-3.5 focus:border-[var(--theme-gold)] focus:outline-none text-sm cursor-pointer"
                        >
                          <option value="WhatsApp Concierge">WhatsApp Concierge (Discreet & Fast)</option>
                          <option value="Scheduled Private Phone Call">Scheduled Private Phone Call</option>
                          <option value="Encrypted Email Itinerary PDF">Encrypted Email Itinerary PDF</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Actions */}
              <div className="mt-10 pt-6 border-t border-white/10 flex items-center justify-between">
                {currentStep > 1 ? (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] py-3 px-6 rounded-md border border-white/20 text-[var(--theme-light-secondary)] hover:text-white hover:border-[var(--theme-gold)] transition-all cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                ) : (
                  <div></div>
                )}

                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold py-3.5 px-8 rounded-md bg-[var(--theme-gold)] hover:bg-[var(--theme-gold-light)] text-[var(--theme-primary-dark)] transition-all shadow-xl hover:-translate-y-0.5 cursor-pointer"
                >
                  <span>{currentStep === totalSteps ? 'SEND MY TRAVEL REQUEST →' : 'Continue'}</span>
                  {currentStep !== totalSteps && <ArrowRight className="w-4 h-4" />}
                </button>
              </div>
            </div>
          ) : (
            /* CONFIRMATION SCREEN */
            <div className="animate-fade-in text-center py-8">
              <div className="w-16 h-16 rounded-full bg-[var(--theme-gold)]/20 border border-[var(--theme-gold)] flex items-center justify-center text-[var(--theme-gold)] mx-auto mb-6">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="text-xs uppercase tracking-[0.3em] text-[var(--theme-gold)] font-semibold mb-2">
                REQUEST CONFIRMED • REF #AUR-2026-8942
              </div>

              <h3 className="font-serif text-4xl sm:text-5xl font-normal text-white mb-4">
                YOUR JOURNEY STARTS HERE.
              </h3>

              <p className="text-base text-[var(--theme-light-secondary)] font-light max-w-xl mx-auto mb-8 leading-relaxed">
                Thank you{formData.fullName ? `, ${formData.fullName}` : ''}. Your bespoke travel inquiry has been routed to our Senior Private Journey Curator. A tailor-made dossier with accommodations and day-by-day routing will be delivered via {formData.consultationPreference} within 3 hours.
              </p>

              {/* Dossier Summary Box */}
              <div className="bg-[var(--theme-primary-dark)] rounded-2xl p-6 max-w-xl mx-auto border border-[var(--theme-border-gold)] text-left mb-8 text-xs text-[var(--theme-light-secondary)] space-y-2.5">
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-[var(--theme-gold)] uppercase tracking-wider">Destinations:</span>
                  <span className="font-semibold text-white">{formData.destinationsSelected.join(', ') || 'Custom Circuit'}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-[var(--theme-gold)] uppercase tracking-wider">Window & Duration:</span>
                  <span className="text-white">{formData.travelMonth} • {formData.duration}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-[var(--theme-gold)] uppercase tracking-wider">Party:</span>
                  <span className="text-white">{formData.travelersCount}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-[var(--theme-gold)] uppercase tracking-wider">Style & Tier:</span>
                  <span className="text-white">{formData.travelStyle} • {formData.budgetTier}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--theme-gold)] uppercase tracking-wider">Delivery:</span>
                  <span className="text-white">{formData.email || 'Via Concierge WhatsApp'}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setCurrentStep(1);
                  }}
                  className="py-3 px-6 rounded-md border border-[var(--theme-border-gold)] text-[var(--theme-gold)] hover:text-white hover:border-white text-xs uppercase tracking-[0.2em] transition-all cursor-pointer"
                >
                  Plan Another Journey
                </button>
                <a
                  href="https://wa.me/918446345207?text=Hello%20Aura%20Thrills%20Concierge%2C%20I%20have%20submitted%20my%20custom%20trip%20planning%20request"
                  target="_blank"
                  rel="noreferrer"
                  className="py-3 px-8 rounded-md bg-[var(--theme-gold)] text-[var(--theme-primary-dark)] font-semibold text-xs uppercase tracking-[0.2em] hover:bg-[var(--theme-gold-light)] transition-all shadow-lg"
                >
                  Open WhatsApp Concierge Now →
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
