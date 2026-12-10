import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, MessageSquarePlus, CheckCircle, ThumbsUp, Send, X } from 'lucide-react';
import { TESTIMONIALS } from '../data/travelData';
import { saveGuestReview } from '../lib/supabase';

export default function Testimonials() {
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
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const prevSlide = () => {
    setIsAutoPlaying(false);
    setCurrent((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const nextSlide = () => {
    setIsAutoPlaying(false);
    setCurrent((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const activeTestimonial = TESTIMONIALS[current];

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
    <section id="feedback" className="py-14 sm:py-24 bg-white text-[#121F2B] relative overflow-hidden transition-colors duration-500">
      {/* Decorative Oversized Quote Icon Backdrop */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 text-yellow-400/15 pointer-events-none select-none font-serif text-[220px] sm:text-[320px] leading-none">
        “
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-6 h-[2px] bg-[#FACC15]"></span>
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-yellow-600 font-bold">
              GUEST EXPERIENCES &amp; FEEDBACK
            </span>
            <span className="w-6 h-[2px] bg-[#FACC15]"></span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal text-[#121F2B] tracking-tight">
            STORIES FROM OUR TRAVELERS
          </h2>
          <p className="text-[#121F2B]/75 text-sm sm:text-lg mt-3 sm:mt-4 font-light leading-relaxed">
            Honest experiences shared by students, families, and friends who traveled across India with Aura Trills.
          </p>

          <div className="mt-4 sm:mt-5 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-[#FACC15] fill-[#FACC15]" />
              ))}
            </div>
            <span className="text-sm font-semibold text-[#121F2B]">4.9 / 5.0</span>
            <span className="text-xs text-[#121F2B]/60">• 340+ Verified Indian Travelers</span>
          </div>
        </div>

        {/* Testimonial Showcase Card */}
        <div
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
          className="bg-slate-50/90 rounded-2xl sm:rounded-3xl border border-slate-200 p-6 sm:p-14 relative shadow-xl transition-all duration-500"
        >
          {/* Star Rating */}
          <div className="flex items-center justify-center gap-1.5 mb-5 sm:mb-8">
            {[...Array(activeTestimonial.rating)].map((_, i) => (
              <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 text-[#FACC15] fill-[#FACC15]" />
            ))}
          </div>

          {/* Traveler Quote */}
          <div className="relative mb-7 sm:mb-10 text-center">
            <p className="text-base sm:text-xl md:text-2xl text-[#121F2B] font-normal leading-relaxed max-w-3xl mx-auto transition-opacity duration-300">
              "{activeTestimonial.quote}"
            </p>
          </div>

          {/* Traveler Details */}
          <div className="flex flex-col items-center text-center">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#121F2B] text-[#FACC15] font-serif text-lg sm:text-xl font-bold flex items-center justify-center border-2 border-[#FACC15] mb-3 shadow-md select-none">
              {activeTestimonial.initials || activeTestimonial.name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase()}
            </div>
            <div className="font-serif text-xl font-bold text-[#121F2B]">
              {activeTestimonial.name}
            </div>
            <div className="text-xs uppercase tracking-[0.2em] text-[#121F2B]/60 mt-0.5">
              {activeTestimonial.location}
            </div>
            <div className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-emerald-800 mt-2.5 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200/80">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
              <span>Verified Journey:</span>
              <span className="font-semibold text-slate-900">{activeTestimonial.trip}</span>
            </div>
          </div>

          {/* Carousel Arrows */}
          <div className="flex items-center justify-between absolute top-1/2 left-4 right-4 -translate-y-1/2 pointer-events-none">
            <button
              onClick={prevSlide}
              className="pointer-events-auto w-11 h-11 rounded-full bg-white hover:bg-[#FACC15] text-[#121F2B] border border-[#121F2B]/10 flex items-center justify-center transition-all shadow-md -translate-x-2 sm:-translate-x-6 cursor-pointer"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              className="pointer-events-auto w-11 h-11 rounded-full bg-white hover:bg-[#FACC15] text-[#121F2B] border border-[#121F2B]/10 flex items-center justify-center transition-all shadow-md translate-x-2 sm:translate-x-6 cursor-pointer"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Indicators & Share Feedback Trigger */}
          <div className="flex flex-col sm:flex-row items-center justify-between mt-10 pt-6 border-t border-[#121F2B]/10 gap-4">
            <div className="flex items-center space-x-2">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setIsAutoPlaying(false);
                    setCurrent(idx);
                  }}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    current === idx ? 'w-8 bg-[#FACC15]' : 'w-2 bg-[#121F2B]/20 hover:bg-[#121F2B]/40'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            {/* Leave Feedback CTA */}
            <button
              onClick={() => setShowFeedbackModal(true)}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-yellow-600 hover:text-[#121F2B] transition-colors cursor-pointer"
            >
              <MessageSquarePlus className="w-4 h-4" />
              <span>Share Your Experience / Submit Review</span>
            </button>
          </div>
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
                <h4 className="font-serif text-2xl font-bold text-[#121F2B]">Thank You for Your Feedback!</h4>
                <p className="text-sm text-[#121F2B]/70">
                  Your review has been submitted to the Aura Trills team. Thank you for traveling with us!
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
