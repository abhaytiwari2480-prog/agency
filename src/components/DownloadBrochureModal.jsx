import React, { useState, useEffect } from 'react';
import { X, Download, User, Phone, Users, CheckCircle2, ShieldCheck, Package, MessageCircle } from 'lucide-react';
import { saveBrochureLead } from '../lib/supabase';
import { sanitizeDigits, isValidTenDigitPhone, PHONE_ERROR_MESSAGE } from '../lib/validation';

export default function DownloadBrochureModal({ packageItem, isOpen, onClose }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [peopleCount, setPeopleCount] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [submittedInfo, setSubmittedInfo] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setName('');
      setPhone('');
      setPeopleCount('');
      setPhoneError('');
      setSubmittedInfo(null);
      setSubmitted(false);
      setSubmitting(false);
    }
  }, [isOpen, packageItem?.id]);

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
    if (!name.trim() || !peopleCount || submitting) return;
    if (!isValidTenDigitPhone(phone)) {
      setPhoneError(PHONE_ERROR_MESSAGE);
      return;
    }
    setPhoneError('');
    setSubmitting(true);

    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanPeople = peopleCount;

    await saveBrochureLead({
      packageId: packageItem.id,
      packageName: packageItem.name,
      destination: packageItem.destination,
      guestName: cleanName,
      phone: cleanPhone,
      peopleCount: cleanPeople
    });

    setSubmittedInfo({ name: cleanName, phone: cleanPhone, peopleCount: cleanPeople });
    setName('');
    setPhone('');
    setPeopleCount('');
    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-[80] overflow-y-auto bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-white rounded-3xl border border-slate-200/90 shadow-2xl overflow-hidden text-slate-900 p-6 sm:p-8 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 sm:top-5 sm:right-5 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 flex items-center justify-center transition-all cursor-pointer shadow-xs"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            {/* Modal Header */}
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-sky-600 font-bold mb-1.5">
              <Download className="w-3.5 h-3.5 text-sky-600" />
              <span>ITINERARY PDF REQUEST</span>
            </div>

            <h3 className="font-sans text-xl sm:text-2xl font-extrabold text-slate-950 mb-3 leading-tight pr-8">
              Get Package Itinerary PDF on WhatsApp
            </h3>

            {/* Auto-Selected Package Badge */}
            <div className="mb-4 p-3 rounded-xl bg-sky-50/80 border border-sky-200/80 flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-sky-100 text-sky-700 flex items-center justify-center shrink-0">
                <Package className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] uppercase tracking-wider text-sky-700 font-bold block">
                  Selected Package (Auto-Selected)
                </span>
                <div className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                  {packageItem.name} {packageItem.duration ? `(${packageItem.duration})` : ''}
                </div>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleDownloadSubmit} autoComplete="off" className="space-y-3.5">
              {/* Full Name */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Your Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3.5 top-3 text-sky-500" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-100 focus:outline-none transition-all font-medium"
                  />
                </div>
              </div>

              {/* Number of People (Digits Only) */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Number of People *
                </label>
                <div className="relative">
                  <Users className="w-4 h-4 absolute left-3.5 top-3 text-sky-500" />
                  <input
                    type="text"
                    inputMode="numeric"
                    required
                    value={peopleCount}
                    onChange={(e) => setPeopleCount(sanitizeDigits(e.target.value))}
                    placeholder="e.g. 4"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-100 focus:outline-none transition-all font-medium"
                  />
                </div>
              </div>

              {/* WhatsApp Number (10+ Digits Required) */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                  WhatsApp Number *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 absolute left-3.5 top-3 text-emerald-600" />
                  <input
                    type="tel"
                    inputMode="numeric"
                    required
                    value={phone}
                    onChange={(e) => {
                      const clean = sanitizeDigits(e.target.value).slice(0, 12);
                      setPhone(clean);
                      if (phoneError && clean.length >= 10) setPhoneError('');
                    }}
                    placeholder="10-digit WhatsApp number"
                    className={`w-full bg-slate-50 border rounded-xl pl-10 pr-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none transition-all font-medium ${
                      phoneError ? 'border-rose-500 focus:border-rose-500 focus:ring-2 focus:ring-rose-100' : 'border-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-100'
                    }`}
                  />
                </div>
                {phoneError && (
                  <p className="mt-1 text-[11px] font-medium text-rose-600">{phoneError}</p>
                )}
              </div>

              {/* Privacy Assurance */}
              <div className="flex items-center gap-2 text-xs text-slate-500 pt-0.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Your itinerary PDF will be shared directly on your WhatsApp number.</span>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 disabled:opacity-60 text-white font-bold text-xs uppercase tracking-[0.18em] rounded-xl transition-all shadow-lg cursor-pointer flex items-center justify-center gap-2 mt-2"
              >
                <Download className="w-4 h-4" />
                <span>{submitting ? 'Submitting...' : 'Send Me Itinerary PDF'}</span>
              </button>
            </form>
          </div>
        ) : (
          /* SUCCESS CONFIRMATION */
          <div className="text-center py-5 animate-fade-in space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mx-auto shadow-xs">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="text-[10px] uppercase tracking-[0.22em] text-emerald-700 font-extrabold">
              REQUEST CONFIRMED
            </div>

            <h4 className="font-sans text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
              Thank You, {submittedInfo?.name}!
            </h4>

            <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed max-w-sm mx-auto">
              You will soon get your itinerary PDF for <strong className="text-slate-900">{packageItem.name}</strong> on your WhatsApp number <strong className="text-emerald-700">{submittedInfo?.phone}</strong>.
            </p>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-left text-xs text-slate-700 space-y-1.5">
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">Package:</span>
                <span className="text-slate-900 font-bold text-right">{packageItem.name}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">Name:</span>
                <span className="text-slate-900 font-bold">{submittedInfo?.name}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">Number of People:</span>
                <span className="text-slate-900 font-bold">{submittedInfo?.peopleCount} Person(s)</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">WhatsApp No:</span>
                <span className="text-slate-900 font-bold">{submittedInfo?.phone}</span>
              </div>
            </div>

            <div className="pt-1 flex flex-col sm:flex-row gap-2.5 justify-center">
              <a
                href={`https://wa.me/918446345207?text=${encodeURIComponent(
                  `Hello Aura Trills! Please share the itinerary PDF for *${packageItem.name}* (${submittedInfo?.peopleCount} Person(s)).`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
              <button
                onClick={onClose}
                className="py-2.5 px-6 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
