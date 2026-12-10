import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, MessageSquarePlus, CheckCircle, Send, X } from 'lucide-react';
import { TESTIMONIALS } from '../data/travelData';
import { saveGuestReview, fetchApprovedReviews } from '../lib/supabase';

function renderRatingStars(ratingValue) {
  const num = Number(ratingValue) || 5;
  return (
    <div className="flex items-center gap-0.5" aria-label={`${num} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((slot) => {
        if (num >= slot) {
          return <Star key={slot} className="w-3.5 h-3.5 text-[#FBBC04] fill-[#FBBC04]" />;
        }
        if (num >= slot - 0.5) {
          return (
            <span key={slot} className="relative inline-block w-3.5 h-3.5">
              <Star className="w-3.5 h-3.5 text-slate-300 fill-slate-200" />
              <span className="absolute inset-y-0 left-0 w-1/2 overflow-hidden">
                <Star className="w-3.5 h-3.5 text-[#FBBC04] fill-[#FBBC04]" />
              </span>
            </span>
          );
        }
        return <Star key={slot} className="w-3.5 h-3.5 text-slate-300 fill-slate-200" />;
      })}
      <span className="ml-1 text-[11px] font-semibold text-slate-700">{num.toFixed(1)}</span>
    </div>
  );
}

export default function Testimonials() {
  const [reviews, setReviews] = useState(TESTIMONIALS);
  const [current, setCurrent] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [submittedFeedback, setSubmittedFeedback] = useState(false);
  const [feedbackForm, setFeedbackForm] = useState({
    name: '',
    email: '',
    rating: 5,
    destination: '',
    comment: ''
  });

  useEffect(() => {
    let mounted = true;
    fetchApprovedReviews().then((approved) => {
      if (!mounted || !approved.length) return;
      const mapped = approved.map((r) => ({
        id: `sb-${r.id}`,
        name: r.name,
        initials: (r.name || 'AT')
          .split(' ')
          .filter(Boolean)
          .map((w) => w[0])
          .slice(0, 2)
          .join('')
          .toUpperCase(),
        location: 'Verified Traveler',
        trip: r.destination || 'Aura Trills Trip',
        rating: Number(r.rating) || 5,
        quote: r.comment
      }));
      setReviews([...mapped, ...TESTIMONIALS]);
    });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!isAutoPlaying || reviews.length === 0) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % reviews.length);
    }, 6500);
    return () => clearInterval(interval);
  }, [isAutoPlaying, reviews.length]);

  const prevSlide = () => {
    setIsAutoPlaying(false);
    setCurrent((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const nextSlide = () => {
    setIsAutoPlaying(false);
    setCurrent((prev) => (prev + 1) % reviews.length);
  };

  // Show 3 compact Google-style cards on desktop, 1 on mobile
  const visibleReviews = [0, 1, 2].map(
    (offset) => reviews[(current + offset) % reviews.length]
  );

  const handleFeedbackSubmit = async (e) => {
    e.preventDefault();
    if (!feedbackForm.name || !feedbackForm.comment) return;
    await saveGuestReview({
      name: feedbackForm.name.trim(),
      email: feedbackForm.email.trim(),
      rating: feedbackForm.rating,
      destination: feedbackForm.destination.trim(),
      comment: feedbackForm.comment.trim()
    });
    setSubmittedFeedback(true);
    setTimeout(() => {
      setSubmittedFeedback(false);
      setShowFeedbackModal(false);
      setFeedbackForm({ name: '', email: '', rating: 5, destination: '', comment: '' });
    }, 2200);
  };

  return (
    <section id="feedback" className="py-10 sm:py-14 bg-[#F8FAFC] text-[#121F2B] border-t border-slate-200/70 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
        {/* Compact Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <h2 className="font-sans text-xl sm:text-2xl md:text-3xl font-bold text-[#121F2B] tracking-tight">
              Real Experiences by Our Travelers
            </h2>
          </div>

          <div className="flex items-center gap-2.5 self-start sm:self-auto">
            <button
              onClick={prevSlide}
              className="w-8 h-8 rounded-full bg-white hover:bg-[#FBBC04] text-slate-700 hover:text-slate-900 border border-slate-200 flex items-center justify-center transition-colors shadow-2xs cursor-pointer"
              aria-label="Previous reviews"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextSlide}
              className="w-8 h-8 rounded-full bg-white hover:bg-[#FBBC04] text-slate-700 hover:text-slate-900 border border-slate-200 flex items-center justify-center transition-colors shadow-2xs cursor-pointer"
              aria-label="Next reviews"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setShowFeedbackModal(true)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 bg-white hover:bg-amber-50 border border-slate-200 hover:border-[#FBBC04] px-3.5 py-1.5 rounded-full transition-colors shadow-2xs cursor-pointer"
            >
              <MessageSquarePlus className="w-3.5 h-3.5 text-amber-600" />
              <span>Write a Review</span>
            </button>
          </div>
        </div>

        {/* Google-Reviews Style Compact Cards (1 on mobile, 3 side-by-side on desktop) */}
        <div
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {visibleReviews.map((review, idx) => (
            <div
              key={`${review.id}-${idx}`}
              className={`${idx > 0 ? 'hidden md:flex' : 'flex'} flex-col justify-between bg-white rounded-xl border border-slate-200/90 p-4 sm:p-5 shadow-2xs hover:shadow-md transition-all duration-300`}
            >
              <div>
                {/* Top Author Row (Google Review style) */}
                <div className="flex items-start justify-between gap-2.5 mb-2.5">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-full bg-[#121F2B] text-[#FBBC04] text-xs font-bold flex items-center justify-center shrink-0 select-none">
                      {review.initials || review.name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-slate-900 truncate">
                        {review.name}
                      </div>
                      <div className="text-[11px] text-slate-500 truncate">
                        {review.location}
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-medium text-emerald-700 bg-emerald-50 border border-emerald-200/70 px-2 py-0.5 rounded-full shrink-0">
                    <CheckCircle className="w-2.5 h-2.5 text-emerald-600" />
                    Verified
                  </span>
                </div>

                {/* Stars + Trip Tag */}
                <div className="flex flex-wrap items-center gap-2 mb-2.5">
                  {renderRatingStars(review.rating)}
                  <span className="text-[11px] font-medium text-slate-500 truncate">
                    • {review.trip}
                  </span>
                </div>

                {/* Compact Review Text */}
                <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed font-normal">
                  "{review.quote}"
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Minimal Slide Dots */}
        <div className="flex items-center justify-center gap-1.5 mt-5">
          {reviews.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setIsAutoPlaying(false);
                setCurrent(idx);
              }}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                current === idx ? 'w-6 bg-[#FBBC04]' : 'w-1.5 bg-slate-300 hover:bg-slate-400'
              }`}
              aria-label={`Go to review ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* FEEDBACK SUBMISSION MODAL */}
      {showFeedbackModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 border border-[var(--theme-border-gold)] shadow-2xl relative text-left">
            <button
              onClick={() => setShowFeedbackModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full text-gray-500 hover:text-black hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {submittedFeedback ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-14 h-14 bg-emerald-50 rounded-full flex items-center justify-center mx-auto text-emerald-600">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h4 className="font-serif text-2xl font-bold text-[#121F2B]">Review Sent for Approval!</h4>
                <p className="text-sm text-[#121F2B]/70">
                  Thank you! Your review has been sent to our team for verification and will appear on the website once approved.
                </p>
              </div>
            ) : (
              <form onSubmit={handleFeedbackSubmit} className="space-y-4">
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-yellow-600 font-semibold">
                    TRAVELER VOICE
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-[#121F2B]">
                    Share Your Aura Trills Experience
                  </h3>
                  <p className="text-xs text-[#121F2B]/70 mt-1">
                    Tell fellow travelers how your trip or trek went with Aura Trills.
                  </p>
                </div>

                {/* Rating selection */}
                <div>
                  <label className="block text-xs font-medium text-[#121F2B] mb-1">Your Rating</label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setFeedbackForm({ ...feedbackForm, rating: star })}
                        className="cursor-pointer"
                      >
                        <Star
                          className={`w-6 h-6 transition-colors ${
                            star <= feedbackForm.rating
                              ? 'text-[#FACC15] fill-[#FACC15]'
                              : 'text-gray-300'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#121F2B] mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Abhay Sharma"
                    value={feedbackForm.name}
                    onChange={(e) => setFeedbackForm({ ...feedbackForm, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm focus:border-[var(--theme-gold)] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#121F2B] mb-1">Destination / Journey Taken</label>
                  <input
                    type="text"
                    placeholder="e.g. Kashmir Private Houseboat or Kedarnath Pilgrimage"
                    value={feedbackForm.destination}
                    onChange={(e) => setFeedbackForm({ ...feedbackForm, destination: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm focus:border-[var(--theme-gold)] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#121F2B] mb-1">Your Review & Comments</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us about the highlights, stays, private guides, or concierge support..."
                    value={feedbackForm.comment}
                    onChange={(e) => setFeedbackForm({ ...feedbackForm, comment: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm focus:border-[var(--theme-gold)] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#121F2B] hover:bg-[#FACC15] hover:text-[#121F2B] text-white font-semibold text-xs uppercase tracking-[0.18em] rounded-lg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Guest Review</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
