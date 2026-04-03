"use client";

import React, { useState } from "react";
import { Sparkles, Mail, Lock, ArrowRight } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {}
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  function validate(): boolean {
    const newErrors: { email?: string; password?: string } = {};

    if (!email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!password.trim()) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    console.log("Login attempt:", { email });
    // Simulate login
    setTimeout(() => {
      setIsSubmitting(false);
    }, 1500);
  }

  return (
    <div className="min-h-screen bg-[#F3F4F6] flex items-center justify-center px-4">
      <div className="w-full max-w-md sacco-card p-8">
        {/* ── Logo / Brand ── */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#3B82F6] to-[#1E40AF] flex items-center justify-center mb-4 shadow-lg shadow-blue-500/25">
            <Sparkles className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-xl font-semibold text-[#111827]">
            SACCO AI
          </h1>
          <p className="text-[13px] text-[#9CA3AF] mt-0.5">
            Fortune SACCO
          </p>
        </div>

        {/* ── Form ── */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Email */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="sacco-label">
              Email address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#9CA3AF] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="email"
                type="email"
                placeholder="jane@fortunesacco.co.ke"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) {
                    setErrors((prev) => ({ ...prev, email: undefined }));
                  }
                }}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-11 pr-4 h-11 text-[14px] text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow"
              />
            </div>
            {errors.email && (
              <p className="text-[12px] text-red-500 mt-0.5">
                {errors.email}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="password" className="sacco-label">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#9CA3AF] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) {
                    setErrors((prev) => ({ ...prev, password: undefined }));
                  }
                }}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-11 pr-4 h-11 text-[14px] text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-shadow"
              />
            </div>
            {errors.password && (
              <p className="text-[12px] text-red-500 mt-0.5">
                {errors.password}
              </p>
            )}
          </div>

          {/* Sign In Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex items-center justify-center gap-2 h-11 bg-gradient-to-r from-[#3B82F6] to-[#2563EB] text-white text-[14px] font-medium rounded-xl shadow-lg shadow-blue-500/25 hover:from-[#2563EB] hover:to-[#1D4ED8] disabled:opacity-60 cursor-pointer transition-all duration-200"
          >
            {isSubmitting ? (
              <span>Signing in...</span>
            ) : (
              <>
                <span>Sign In</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>

          {/* Forgot Password */}
          <div className="text-center">
            <button
              type="button"
              onClick={() => console.log("Navigate to forgot password")}
              className="text-[13px] font-medium text-blue-500 hover:text-blue-600 hover:underline cursor-pointer transition-colors"
            >
              Forgot password?
            </button>
          </div>
        </form>

        {/* ── Footer ── */}
        <div className="mt-8 pt-6 border-t border-gray-100 text-center">
          <p className="sacco-caption">
            &copy; 2026 Fortune SACCO &middot; Powered by SACCO AI
          </p>
        </div>
      </div>
    </div>
  );
}
