import React, { useState, useEffect } from 'react';
import { X, Download, User, Phone, Calendar, CheckCircle2, ShieldCheck } from 'lucide-react';
import { AGENCY_NAME } from '../data/travelData';
import { saveBrochureLead } from '../lib/supabase';

export default function DownloadBrochureModal({ packageItem, isOpen, onClose }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [age, setAge] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !packageItem) return null;

  const handleDownloadSubmit = async (e) => {
    e.preventDefault();
    setDownloading(true);

    await saveBrochureLead({
      packageId: packageItem.id,
      packageName: packageItem.name,
      destination: packageItem.destination,
      guestName: name.trim(),
      phone: phone.trim(),
      age
    });

    // Generate formatted printable travel dossier content
    const dossierContent = `
================================================================================
                           ${AGENCY_NAME.toUpperCase()}
                     HAUTE EXPEDITIONS & PRIVATE SANCTUARIES
                  OFFICIAL CURATED TRAVEL DOSSIER & ITINERARY
================================================================================

PREPARED EXCLUSIVELY FOR:
  Guest Name    : ${name.toUpperCase()}
  Guest Age     : ${age} Years Old
  Contact Mobile: ${phone}
  Date Generated: ${new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
  Reference Code: AT-EXP-${Math.floor(100000 + Math.random() * 900000)}

--------------------------------------------------------------------------------
JOURNEY OVERVIEW
--------------------------------------------------------------------------------
Destination    : ${packageItem.destination}
Package Name   : ${packageItem.name}
Duration       : ${packageItem.duration}
Investment     : Starting from ₹${packageItem.startingPriceINR.toLocaleString('en-IN')} per guest
Rating         : ${packageItem.rating} ★ (${packageItem.reviewsCount} verified reviews)

SUMMARY:
${packageItem.shortDescription}

--------------------------------------------------------------------------------
EXCLUSIVE INCLUSIONS & AMENITIES
--------------------------------------------------------------------------------
${packageItem.inclusions.map((inc, i) => `[✓] 0${i + 1}. ${inc}`).join('\n')}

--------------------------------------------------------------------------------
DETAILED DAY-BY-DAY ITINERARY
--------------------------------------------------------------------------------
${packageItem.itinerary.map(item => `
* ${item.day.toUpperCase()} — ${item.title.toUpperCase()}
  ${item.description}
`).join('\n')}

--------------------------------------------------------------------------------
THE AURA TRILLS ASSURANCE & CONCIERGE ACCESS
--------------------------------------------------------------------------------
- 24/7 Dedicated On-Ground Private Liaison
- Complimentary Itinerary Customization up to 21 Days prior to departure
- Hand-vetted premium accommodations and verified logistics
- Transparent pricing and 100% verified operations

--------------------------------------------------------------------------------
RESERVATIONS & PRIVATE INQUIRIES
--------------------------------------------------------------------------------
Direct Concierge Desk: +91-8446345207
WhatsApp Concierge   : https://wa.me/918446345207
Official Website     : https://auratrills.com
Confidential Email   : curator@auratrills.com

© 2026 ${AGENCY_NAME}. All rights reserved.
================================================================================
`;

    // Trigger browser file download
    const blob = new Blob([dossierContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${AGENCY_NAME.replace(/\s+/g, '_')}_${packageItem.name.replace(/\s+/g, '_')}_Itinerary_Dossier.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setDownloading(false);
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div className="relative w-full max-w-lg bg-white rounded-3xl border border-slate-200/90 shadow-2xl overflow-hidden text-slate-900 p-7 sm:p-9">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 flex items-center justify-center transition-all cursor-pointer shadow-xs"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            {/* Modal Header */}
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-sky-600 font-bold mb-2">
              <Download className="w-4 h-4 text-sky-600" />
              <span>OFFICIAL ITINERARY DOSSIER</span>
            </div>
            
            <h3 className="font-serif text-2xl sm:text-3xl font-black text-slate-950 mb-1 leading-tight">
              Download Package Itinerary
            </h3>

            <div className="text-xs text-sky-600 font-bold mb-3">
              {packageItem.destination} • {packageItem.name} ({packageItem.duration})
            </div>

            <p className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed mb-6">
              Please enter your details below. You will immediately receive the complete printable day-by-day travel plan, hotel portfolio, and pricing inclusions.
            </p>

            {/* Form */}
            <form onSubmit={handleDownloadSubmit} className="space-y-4">
              {/* Full Name */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3.5 top-3.5 text-sky-500" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Vikramaditya Rathore"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-3.5 py-3 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-100 focus:outline-none transition-all font-medium"
                  />
                </div>
              </div>

              {/* Mobile / Phone Number */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Mobile / WhatsApp Number *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 absolute left-3.5 top-3.5 text-sky-500" />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210 / Country Code"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-3.5 py-3 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-100 focus:outline-none transition-all font-medium"
                  />
                </div>
              </div>

              {/* Age */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Your Age *
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 absolute left-3.5 top-3.5 text-sky-500" />
                  <input
                    type="number"
                    required
                    min="16"
                    max="110"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    placeholder="e.g. 32"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-3.5 py-3 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-100 focus:outline-none transition-all font-medium"
                  />
                </div>
              </div>

              {/* Privacy Assurance */}
              <div className="flex items-center gap-2 text-xs text-slate-500 pt-1">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Strict confidentiality guaranteed. Your details remain 100% private.</span>
              </div>

              {/* Submit & Download Button */}
              <button
                type="submit"
                disabled={downloading}
                className="w-full py-3.5 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-bold text-xs uppercase tracking-[0.2em] rounded-xl transition-all shadow-lg hover:shadow-sky-500/25 hover:-translate-y-0.5 cursor-pointer flex items-center justify-center gap-2 mt-4"
              >
                <Download className="w-4 h-4" />
                <span>{downloading ? 'Preparing Dossier...' : 'Download Itinerary Dossier Now'}</span>
              </button>
            </form>
          </div>
        ) : (
          /* SUCCESS CONFIRMATION */
          <div className="text-center py-6 animate-fade-in space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mx-auto mb-2 shadow-xs">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="text-[10px] uppercase tracking-[0.25em] text-emerald-700 font-extrabold">
              DOSSIER GENERATED & DOWNLOADED
            </div>

            <h4 className="font-serif text-2xl font-black text-slate-900">
              Prepared for {name} ({age} Yrs)
            </h4>

            <p className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed max-w-sm mx-auto">
              Your official travel itinerary for <strong className="text-slate-900">{packageItem.name}</strong> has been downloaded to your device. Our senior travel curator can also reach you on {phone}.
            </p>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-left text-xs text-slate-700 space-y-1.5 my-4">
              <div className="flex justify-between">
                <span className="text-slate-500">Guest:</span>
                <span className="text-slate-900 font-bold">{name} (Age: {age})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Mobile:</span>
                <span className="text-slate-900 font-bold">{phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Journey:</span>
                <span className="text-slate-900 font-bold">{packageItem.name}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={handleDownloadSubmit}
                className="flex-1 py-3 px-4 rounded-xl border border-slate-300 hover:border-slate-400 text-slate-800 font-bold text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5 hover:bg-slate-50"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Again</span>
              </button>
              <button
                onClick={onClose}
                className="flex-1 py-3 px-4 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md cursor-pointer"
              >
                Close & Explore
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
