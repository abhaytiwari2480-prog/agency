import React, { useState } from 'react';
import { X, Phone, Lock, ArrowRight, ShieldCheck, CheckCircle2, User } from 'lucide-react';

export default function LoginModal({ isOpen, onClose }) {
  const [phone, setPhone] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [loggedIn, setLoggedIn] = useState(false);

  if (!isOpen) return null;

  const handleSendOtp = (e) => {
    e.preventDefault();
    if (phone.length >= 10) {
      setOtpSent(true);
    }
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (otp.length >= 4) {
      setLoggedIn(true);
      setTimeout(() => {
        onClose();
        setLoggedIn(false);
        setOtpSent(false);
        setPhone('');
        setOtp('');
      }, 1500);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-md bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 sm:p-8 text-[#0F172A] overflow-hidden">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        {loggedIn ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#0F172A]">Welcome to Aura Thrills</h3>
            <p className="text-sm text-slate-600">Logged in successfully. Redirecting you to your concierge portal...</p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F172A]">
                Sign In
              </h3>
            </div>

            {!otpSent ? (
              <form onSubmit={handleSendOtp} className="space-y-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-semibold text-slate-700 mb-1.5">
                    Mobile Number
                  </label>
                  <div className="flex items-center gap-2 px-3.5 py-3 rounded-xl border border-slate-200 bg-slate-50 focus-within:border-slate-800 focus-within:ring-2 focus-within:ring-slate-200 transition-all">
                    <span className="text-xs font-bold text-slate-500">+91</span>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      placeholder="Enter 10-digit mobile number"
                      required
                      className="w-full bg-transparent text-sm text-slate-900 font-medium focus:outline-none placeholder:text-slate-400"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-4 rounded-xl bg-[#FF080F] hover:bg-[#D60007] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Get Verification Code</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-[11px] uppercase tracking-wider font-semibold text-slate-700">
                      Enter 4-Digit OTP
                    </label>
                    <button
                      type="button"
                      onClick={() => setOtpSent(false)}
                      className="text-[10px] text-slate-600 hover:text-black hover:underline"
                    >
                      Change Number
                    </button>
                  </div>
                  <div className="flex items-center gap-2 px-3.5 py-3 rounded-xl border border-slate-200 bg-slate-50 focus-within:border-slate-800 focus-within:ring-2 focus-within:ring-slate-200 transition-all">
                    <Lock className="w-4 h-4 text-slate-400 shrink-0" />
                    <input
                      type="text"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 4))}
                      placeholder="e.g. 1234"
                      required
                      className="w-full bg-transparent text-sm tracking-widest text-slate-900 font-bold focus:outline-none"
                    />
                  </div>
                  <p className="text-[10px] text-slate-500 mt-1">OTP sent to +91 {phone}</p>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-4 rounded-xl bg-[#FF080F] hover:bg-[#D60007] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Verify & Proceed</span>
                  <CheckCircle2 className="w-4 h-4" />
                </button>
              </form>
            )}

            <div className="pt-4 border-t border-slate-100 text-center">
              <p className="text-[11px] text-slate-500">
                Direct WhatsApp Concierge: <a href="https://wa.me/918446345207" target="_blank" rel="noopener noreferrer" className="font-bold text-emerald-600 hover:underline">+91-8446345207</a>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
