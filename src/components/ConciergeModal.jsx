import React, { useState, useEffect } from 'react';
import { X, MessageCircle, CheckCircle2, Sparkles, Globe, MapPin, Calendar, Users } from 'lucide-react';
import { AGENCY_NAME } from '../data/travelData';
import { saveCustomTripRequest } from '../lib/supabase';

export default function ConciergeModal({ isOpen, onClose, initialDestination = '', mode = 'package' }) {
  const isTrekMode = mode === 'trek';
  const [tripScope, setTripScope] = useState('national');
  const [destination, setDestination] = useState(typeof initialDestination === 'string' ? initialDestination : '');
  const [dates, setDates] = useState('');
  const [groupSize, setGroupSize] = useState('');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setDestination(typeof initialDestination === 'string' ? initialDestination : '');
      setSent(false);
    }
  }, [isOpen, initialDestination, mode]);

  if (!isOpen) return null;

  const filledLines = [
    destination.trim() ? `• ${isTrekMode ? 'Trek / Route' : 'Package / Destination'}: ${destination.trim()}` : '',
    groupSize.trim() ? `• Number of People: ${groupSize.trim()}` : '',
    dates.trim() ? `• Travel Date & Days: ${dates.trim()}` : '',
    name.trim() ? `• Name: ${name.trim()}` : ''
  ].filter(Boolean);

  const whatsappText = encodeURIComponent(
    isTrekMode
      ? `Hello Aura Trills! I want to customize a Trek & Camping trip.${filledLines.length ? `\n\n${filledLines.join('\n')}` : ''}`
      : `Hello Aura Trills! I want to customize a package.${filledLines.length ? `\n\n${filledLines.join('\n')}` : ''}`
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    await saveCustomTripRequest({
      mode: isTrekMode ? 'trek' : 'package',
      tripScope: isTrekMode ? 'trek' : tripScope,
      destination: destination.trim(),
      dates: dates.trim(),
      groupSize: groupSize.trim(),
      name: name.trim(),
      contact: contact.trim()
    });
    setSubmitting(false);
    setSent(true);
    setTimeout(() => {
      setTimeout(onClose, 2500);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-lg bg-white rounded-3xl border border-slate-200/90 shadow-2xl overflow-hidden text-slate-900 p-6 sm:p-8 my-auto">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 flex items-center justify-center transition-all cursor-pointer shadow-xs"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {!sent ? (
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-sky-600 font-bold mb-1.5">
              <Sparkles className="w-3.5 h-3.5 text-sky-600" />
              <span>{isTrekMode ? 'CUSTOMIZE TREKS & CAMPS' : 'CUSTOMIZE PACKAGES'}</span>
            </div>
            <h3 className="font-sans text-xl sm:text-2xl font-extrabold text-slate-950 mb-4 leading-tight tracking-tight">
              {isTrekMode ? 'Customize All Treks' : 'Customize Any National or International Package'}
            </h3>

            {/* National vs International Toggle (Package mode only) */}
            {!isTrekMode && (
              <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl mb-4">
                <button
                  type="button"
                  onClick={() => setTripScope('national')}
                  className={`py-2 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    tripScope === 'national'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <MapPin className="w-3.5 h-3.5 text-sky-600" />
                  <span>National (India)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTripScope('international')}
                  className={`py-2 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    tripScope === 'international'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <Globe className="w-3.5 h-3.5 text-emerald-600" />
                  <span>International</span>
                </button>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                  {isTrekMode
                    ? 'Trek / Campsite / Route'
                    : tripScope === 'national'
                    ? 'Indian Destination / Route'
                    : 'International Country / City'}
                </label>
                <input
                  type="text"
                  required
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder={
                    isTrekMode
                      ? 'e.g. Hampta Pass, Kedarkantha, Chopta, Triund, Valley of Flowers...'
                      : tripScope === 'national'
                      ? 'e.g. Manali, Spiti, Ladakh, Coorg, Kerala...'
                      : 'e.g. Bali, Vietnam, Dubai, Thailand, Europe...'
                  }
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-sky-500 focus:ring-2 focus:ring-sky-100 focus:outline-none transition-all font-medium"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1 flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-sky-600" />
                    <span>Dates & Duration</span>
                  </label>
                  <input
                    type="text"
                    value={dates}
                    onChange={(e) => setDates(e.target.value)}
                    placeholder="e.g. 15 Jan, 5 Days"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-sky-500 focus:outline-none font-medium"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1 flex items-center gap-1">
                    <Users className="w-3 h-3 text-sky-600" />
                    <span>Travelers / Group</span>
                  </label>
                  <input
                    type="text"
                    value={groupSize}
                    onChange={(e) => setGroupSize(e.target.value)}
                    placeholder="e.g. 4 Family Members or 6 Friends"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-sky-500 focus:outline-none font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-sky-500 focus:outline-none font-medium"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">WhatsApp / Phone</label>
                  <input
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-sky-500 focus:outline-none font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                <a
                  href={`https://wa.me/918446345207?text=${whatsappText}`}
                  target="_blank"
                  rel="noreferrer"
                  className="py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white transition-all flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send on WhatsApp</span>
                </a>

                <button
                  type="submit"
                  disabled={submitting}
                  className="py-3 px-4 bg-[#0F172A] hover:bg-sky-600 disabled:opacity-60 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md cursor-pointer"
                >
                  {submitting ? 'Saving...' : 'Request Custom Quote'}
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="text-center py-8 animate-fade-in space-y-3">
            <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mx-auto mb-3 shadow-xs">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h4 className="font-sans text-2xl font-extrabold text-slate-900">Custom Request Received</h4>
            <p className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed max-w-sm mx-auto">
              Our team will share your customized {isTrekMode ? 'trek & camping' : tripScope} itinerary for <strong className="text-slate-900">{destination || 'your trip'}</strong> on <strong className="text-slate-900">{contact}</strong> shortly. Thank you for choosing {AGENCY_NAME}!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
