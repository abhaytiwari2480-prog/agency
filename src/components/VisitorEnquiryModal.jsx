import React, { useState } from 'react';
import { X, CheckCircle2, MapPin, Users, Phone, User } from 'lucide-react';
import { AGENCY_NAME } from '../data/travelData';
import { saveVisitorEnquiry } from '../lib/supabase';

export default function VisitorEnquiryModal({ isOpen, onClose }) {
  const [name, setName] = useState('');
  const [destination, setDestination] = useState('');
  const [peopleCount, setPeopleCount] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !destination.trim() || !peopleCount || !phone.trim() || submitting) return;
    setSubmitting(true);

    try {
      const existing = JSON.parse(localStorage.getItem('aura_visitor_enquiries') || '[]');
      existing.push({
        name: name.trim(),
        destination: destination.trim(),
        peopleCount,
        phone: phone.trim(),
        submittedAt: new Date().toISOString()
      });
      localStorage.setItem('aura_visitor_enquiries', JSON.stringify(existing));
      sessionStorage.setItem('aura_enquiry_dismissed', '1');
    } catch {
      // ignore storage errors in private browsing
    }

    await saveVisitorEnquiry({
      name: name.trim(),
      destination: destination.trim(),
      peopleCount,
      phone: phone.trim()
    });

    setSubmitting(false);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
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
        className="relative w-full max-w-md bg-white rounded-2xl border border-slate-200/90 shadow-2xl overflow-hidden text-slate-800 p-6 sm:p-7 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={handleDismiss}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        {!submitted ? (
          <div>
            <div className="mb-5 text-left pr-6">
              <span className="text-[10.5px] uppercase tracking-[0.2em] text-sky-600 font-semibold block mb-1">
                {AGENCY_NAME}
              </span>
              <h3 className="font-sans text-xl sm:text-2xl font-bold text-slate-800 tracking-tight leading-snug">
                Plan Your Next Trip
              </h3>
              <p className="text-xs text-slate-500 mt-1 font-normal">
                Share your quick trip details & get best verified prices for families, friends, couples & students.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5 text-left">
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600 mb-1 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-sky-600" />
                  <span>Name</span>
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-100 focus:outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600 mb-1 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-sky-600" />
                  <span>Destination</span>
                </label>
                <input
                  type="text"
                  required
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="Where do you want to go? (e.g. Manali, Spiti)"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-100 focus:outline-none transition-all"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600 mb-1 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-sky-600" />
                    <span>No. of People</span>
                  </label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={peopleCount}
                    onChange={(e) => setPeopleCount(e.target.value)}
                    placeholder="e.g. 4"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-100 focus:outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600 mb-1 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-sky-600" />
                    <span>Phone Number</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 9876543210"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-100 focus:outline-none transition-all"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full mt-2 py-3 bg-sky-600 hover:bg-sky-700 disabled:opacity-60 text-white font-semibold text-xs uppercase tracking-[0.16em] rounded-xl transition-all shadow-sm cursor-pointer"
              >
                {submitting ? 'Submitting...' : 'Submit'}
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center py-6 space-y-2.5">
            <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h4 className="font-sans text-xl font-bold text-slate-800">Thank You!</h4>
            <p className="text-xs sm:text-sm text-slate-500 max-w-xs mx-auto leading-relaxed">
              We’ve received your request for <strong className="text-slate-700">{destination}</strong> ({peopleCount} {Number(peopleCount) === 1 ? 'person' : 'people'}). Our team will reach out on <strong className="text-slate-700">{phone}</strong> shortly.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
