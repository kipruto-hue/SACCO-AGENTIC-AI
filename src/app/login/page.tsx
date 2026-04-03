"use client";

import React, { useState } from "react";
import { Shield, Mail, Lock, ArrowRight } from "lucide-react";
import { formatMoney, formatDate } from "@/lib/mock-data";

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
    <div className="min-h-screen bg-[var(--color-sacco-bg)] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-xl border border-[rgba(0,0,0,0.10)] p-8">
        {/* ── Logo / Brand ── */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-[var(--color-sacco-blue)] flex items-center justify-center mb-3">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-lg font-medium text-[var(--color-sacco-text)]">
            SACCO AI
          </h1>
          <p className="text-[13px] text-[var(--color-sacco-text-caption)]">
            Fortune SACCO
          </p>
        </div>

        {/* ── Form ── */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Email */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="email"
              className="sacco-label"
            >
              Email address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[var(--color-sacco-text-caption)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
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
                className="w-full bg-[var(--color-sacco-bg)] border border-[rgba(0,0,0,0.10)] rounded-lg pl-10 pr-3.5 py-2.5 text-[13px] text-[var(--color-sacco-text)] placeholder:text-[var(--color-sacco-text-caption)] focus:outline-none focus:ring-1 focus:ring-[var(--color-sacco-blue)]"
              />
            </div>
            {errors.email && (
              <p className="text-[12px] text-[var(--color-sacco-red)]">
                {errors.email}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="password"
              className="sacco-label"
            >
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[var(--color-sacco-text-caption)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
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
                className="w-full bg-[var(--color-sacco-bg)] border border-[rgba(0,0,0,0.10)] rounded-lg pl-10 pr-3.5 py-2.5 text-[13px] text-[var(--color-sacco-text)] placeholder:text-[var(--color-sacco-text-caption)] focus:outline-none focus:ring-1 focus:ring-[var(--color-sacco-blue)]"
              />
            </div>
            {errors.password && (
              <p className="text-[12px] text-[var(--color-sacco-red)]">
                {errors.password}
              </p>
            )}
          </div>

          {/* Sign In Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-[var(--color-sacco-blue)] text-white text-[13px] font-medium rounded-lg hover:bg-[var(--color-sacco-blue)] disabled:opacity-60 cursor-pointer transition-opacity"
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
              className="text-[12px] font-medium text-[var(--color-sacco-blue)] hover:underline cursor-pointer"
            >
              Forgot password?
            </button>
          </div>
        </form>

        {/* ── Footer ── */}
        <div className="mt-8 pt-5 border-t border-[rgba(0,0,0,0.06)] text-center">
          <p className="sacco-caption">
            &copy; 2026 Fortune SACCO &middot; Powered by SACCO AI
          </p>
        </div>
      </div>
    </div>
  );
}
