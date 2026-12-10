import React, { useState } from 'react';
import { Compass, Phone, Mail, MessageCircle, ArrowRight, Check } from 'lucide-react';
import { AGENCY_NAME, AGENCY_TAGLINE } from '../data/travelData';
import { saveNewsletterSubscriber } from '../lib/supabase';

export default function Footer({ onNavigate, onTalkToExpert, onOpenPlanner }) {
  const [emailInput, setEmailInput] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (emailInput) {
      const cleaned = emailInput.trim();
      setSubscribed(true);
      setEmailInput('');
      await saveNewsletterSubscriber({ email: cleaned });
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-[#EEF6FD] text-[#0F172A] border-t border-sky-200 pt-16 sm:pt-20 pb-24 sm:pb-12 relative overflow-hidden transition-colors duration-500">
      {/* Decorative Light Blue Accent Top Line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-sky-400 to-transparent opacity-80"></div>

      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 sm:gap-12 pb-14 border-b border-sky-200/90">
          {/* Brand Info & Newsletter (Col 5) */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-full border border-slate-200 overflow-hidden flex items-center justify-center bg-white shadow-sm p-1.5 shrink-0">
                <img
                  src="/aura-trills-emblem.png"
                  alt="Aura Trills Agency Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  className="tracking-[0.12em] text-xl sm:text-2xl font-bold uppercase text-[#070B14]"
                >
                  AURA TRILLS
                </span>
                <span className="text-[8.5px] tracking-[0.26em] uppercase text-[#7A1E2E] font-bold mt-1">
                  CURATED EXPEDITIONS
                </span>
              </div>
            </div>

            <p className="font-serif italic text-base sm:text-lg text-slate-700 font-normal">
              "{AGENCY_TAGLINE}"
            </p>

            <p className="text-xs text-slate-600 font-normal leading-relaxed max-w-sm">
              We plan verified holidays, Himalayan treks, and custom itineraries across India for families, friends, couples, and students—combining comfortable stays with reliable on-ground support.
            </p>

            {/* Newsletter Subscription */}
            <div className="pt-2">
              <div className="text-[10.5px] uppercase tracking-[0.2em] text-blue-700 font-bold mb-1.5">
                TRIP UPDATES &amp; OFFERS
              </div>
              <p className="text-xs text-slate-600 mb-3 font-normal">
                Get seasonal package deals, upcoming trek batch dates, and curated family &amp; group trip alerts in your inbox.
              </p>
              {subscribed ? (
                <div className="flex items-center gap-2 text-xs text-emerald-800 bg-emerald-50 p-3 rounded-xl border border-emerald-200">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span className="font-medium">Thank you! You have been subscribed to Aura Trills trip updates &amp; offers.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex items-center gap-2">
                  <input
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="Enter your email address..."
                    className="flex-1 bg-white border border-sky-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none shadow-sm"
                  />
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-sm"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Column 1: EXPLORE (Col 3) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs uppercase tracking-[0.25em] text-blue-700 font-bold mb-5">
              EXPLORE
            </h4>
            <ul className="space-y-3 text-xs tracking-wider uppercase text-slate-700 font-medium">
              <li>
                <button
                  onClick={() => onNavigate('packages')}
                  className="hover:text-blue-600 transition-colors cursor-pointer text-left"
                >
                  Curated Packages
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('treks-camping')}
                  className="hover:text-blue-600 transition-colors cursor-pointer text-left"
                >
                  Treks &amp; Camping
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-blue-600 transition-colors cursor-pointer text-left"
                >
                  About Aura Trills
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('feedback')}
                  className="hover:text-blue-600 transition-colors cursor-pointer text-left"
                >
                  Guest Reviews & Feedback
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenPlanner}
                  className="hover:text-blue-800 text-blue-600 transition-colors cursor-pointer text-left font-bold"
                >
                  Personal Trip Atelier →
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: CONCIERGE & WHATSAPP (Col 4) */}
          <div className="lg:col-span-4">
            <h4 className="text-xs uppercase tracking-[0.25em] text-blue-700 font-bold mb-5">
              DIRECT CONCIERGE
            </h4>
            <div className="space-y-4 text-xs text-slate-700">
              <div>
                <div className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Direct Telephone</div>
                <a href="tel:+918446345207" className="font-serif text-base font-bold text-slate-900 hover:text-blue-600 transition-colors mt-0.5 block">
                  +91-8446345207
                </a>
                <div className="text-[10px] text-slate-500">24/7 Dedicated Concierge Desk</div>
              </div>

              <div>
                <div className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Support &amp; Booking Email</div>
                <a
                  href="mailto:concierge@auratrills.com"
                  className="text-slate-900 hover:text-blue-600 font-medium transition-colors"
                >
                  concierge@auratrills.com
                </a>
              </div>

              <div>
                <div className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Direct WhatsApp</div>
                <a
                  href={`https://wa.me/918446345207?text=${encodeURIComponent('Hello Aura Trills! I am exploring your website and want to plan a trip. Please share your package options and details.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-emerald-700 hover:text-emerald-800 font-bold transition-colors mt-1"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-600" />
                  <span>Chat with Concierge on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Accreditations */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4 text-center sm:text-left">
          <div>
            © 2026 AURA TRILLS LUXURY EXPEDITIONS. All rights reserved.
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[10px] sm:text-[11px] tracking-wider uppercase text-slate-500 font-medium">
            <span>Virtuoso Member #AUR902</span>
            <span>•</span>
            <span>IATA Accredited</span>
            <span>•</span>
            <span>ATOL Protected</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
