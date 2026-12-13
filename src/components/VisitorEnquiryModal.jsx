import React, { useState, useEffect } from 'react';
import { X, CheckCircle2 } from 'lucide-react';

const QUICK_DESTINATIONS = ['Manali', 'Kedarnath', 'Kerala', 'Spiti', 'Ladakh', 'Goa'];
import { saveVisitorEnquiry } from '../lib/supabase';
import { sanitizeDigits, isValidTenDigitPhone, PHONE_ERROR_MESSAGE } from '../lib/validation';

export default function VisitorEnquiryModal({ isOpen, onClose }) {
  const [name, setName] = useState('');
  const [destination, setDestination] = useState('');
  const [peopleCount, setPeopleCount] = useState('');
  const [phone, setPhone] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [submittedInfo, setSubmittedInfo] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setName('');
      setDestination('');
      setPeopleCount('');
      setPhone('');
      setPhoneError('');
      setSubmittedInfo(null);
      setSubmitted(false);
      setSubmitting(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !destination.trim() || !peopleCount || submitting) return;
    if (!isValidTenDigitPhone(phone)) {
      setPhoneError(PHONE_ERROR_MESSAGE);
      return;
    }
    setPhoneError('');
    setSubmitting(true);

    const cleanName = name.trim();
    const cleanDest = destination.trim();
    const cleanPhone = phone.trim();
    const cleanPeople = peopleCount;

    try {
      sessionStorage.setItem('aura_enquiry_dismissed', '1');
    } catch {
      // ignore storage errors in private browsing
    }

    await saveVisitorEnquiry({
      name: cleanName,
      destination: cleanDest,
      peopleCount: cleanPeople,
      phone: cleanPhone
    });

    setSubmittedInfo({ destination: cleanDest, peopleCount: cleanPeople, phone: cleanPhone });
    setName('');
    setDestination('');
    setPeopleCount('');
    setPhone('');
    setSubmitting(false);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setSubmittedInfo(null);
      onClose();
    }, 2400);
  };

  const handleDismiss = () => {
    try {
      sessionStorage.setItem('aura_enquiry_dismissed', '1');
    } catch {
      // ignore
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in overflow-y-auto"
      onClick={handleDismiss}
    >
      <div
        className="relative w-full max-w-md sm:max-w-[480px] bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden text-slate-800 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {!submitted ? (
          <div className="p-6 sm:p-7 text-left">
            {/* Clean Human Editorial Modal Header */}
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100">
              <div>
                <h3 className="font-sans text-xl sm:text-[22px] font-bold text-slate-900 tracking-tight leading-snug">
                  Plan Your Trip
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-500 mt-1">
                  Tell us a few details and our travel desk will get back to you.
                </p>
              </div>
              <button
                onClick={handleDismiss}
                className="w-8 h-8 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Subtle clean 2-step / brand accent bar */}
            <div className="w-14 h-[2.5px] bg-[#0284C7] rounded-full -mt-[1.5px] mb-5" />

            <form onSubmit={handleSubmit} autoComplete="off" className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0284C7] focus:outline-none transition-colors font-normal"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Destination
                </label>
                <input
                  type="text"
                  required
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="Where do you want to go? (e.g. Manali, Spiti)"
                  className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0284C7] focus:outline-none transition-colors font-normal"
                />
                <div className="flex flex-wrap items-center gap-1.5 mt-2">
                  {QUICK_DESTINATIONS.map((place) => {
                    const isPicked = destination.trim().toLowerCase() === place.toLowerCase();
                    return (
                      <button
                        key={place}
                        type="button"
                        onClick={() => setDestination(place)}
                        className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer border ${
                          isPicked
                            ? 'bg-slate-900 border-slate-900 text-white'
                            : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-400 hover:text-slate-900'
                        }`}
                      >
                        {place}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    No. of people
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    required
                    value={peopleCount}
                    onChange={(e) => setPeopleCount(sanitizeDigits(e.target.value))}
                    placeholder="e.g. 4"
                    className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0284C7] focus:outline-none transition-colors font-normal"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Mobile number
                  </label>
                  <div
                    className={`flex items-center bg-white border rounded-lg overflow-hidden transition-colors ${
                      phoneError
                        ? 'border-rose-500 focus-within:border-rose-500'
                        : 'border-slate-300 focus-within:border-[#0284C7]'
                    }`}
                  >
                    <span className="px-3 py-2.5 text-sm font-medium text-slate-600 border-r border-slate-200 bg-slate-50 select-none">
                      +91
                    </span>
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
                      placeholder="10-digit number"
                      className="w-full bg-transparent px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none font-normal"
                    />
                  </div>
                  {phoneError && (
                    <p className="mt-1 text-xs font-medium text-rose-600">{phoneError}</p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full mt-2 py-3 px-5 bg-[#0284C7] hover:bg-[#0369A1] disabled:opacity-60 text-white font-semibold text-sm rounded-lg transition-colors cursor-pointer"
              >
                {submitting ? 'Submitting...' : 'Continue'}
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center p-8 space-y-3 relative">
            <button
              onClick={handleDismiss}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center cursor-pointer"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h4 className="font-sans text-xl font-bold text-slate-800">Thank You!</h4>
            <p className="text-xs sm:text-sm text-slate-500 max-w-xs mx-auto leading-relaxed">
              We’ve sent your request for <strong className="text-slate-700">{submittedInfo?.destination}</strong> ({submittedInfo?.peopleCount} {Number(submittedInfo?.peopleCount) === 1 ? 'person' : 'people'}). Our team will reach out on <strong className="text-slate-700">{submittedInfo?.phone}</strong> shortly.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
