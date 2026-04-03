"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  Shield,
  User,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles,
  Phone,
  Loader2,
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [memberId, setMemberId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setIsLoading(true);
    // Simulate login delay
    setTimeout(() => {
      setIsLoading(false);
      router.push("/dashboard");
    }, 1500);
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* ════════════════════════════════════════════
          LEFT PANEL — Navy brand panel (hidden on mobile)
          ════════════════════════════════════════════ */}
      <div className="hidden lg:flex relative flex-col items-center justify-center p-12 bg-[#1A2340] overflow-hidden">
        {/* Decorative dots */}
        <div className="absolute top-16 left-20 w-4 h-4 rounded-full bg-[#E8A020] opacity-20" />
        <div className="absolute top-32 right-24 w-6 h-6 rounded-full bg-[#2ECC71] opacity-30" />
        <div className="absolute bottom-40 left-16 w-8 h-8 rounded-full bg-[#2ECC71] opacity-20" />
        <div className="absolute bottom-24 right-32 w-3 h-3 rounded-full bg-[#E8A020] opacity-40" />
        <div className="absolute top-1/2 left-12 w-5 h-5 rounded-full bg-[#E8A020] opacity-25" />

        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-[#E8A020] flex items-center justify-center">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-white">Fortune SACCO</span>
        </div>

        {/* Quote */}
        <p className="mt-8 text-center text-2xl lg:text-3xl font-bold leading-tight text-white max-w-sm">
          Your savings. Your future. Your community.
        </p>

        {/* Overlapping member photos */}
        <div className="flex items-center mt-8">
          <div className="w-20 h-20 rounded-full border-2 border-[#243052] overflow-hidden relative z-10 shrink-0">
            <Image
              src="/images/community-savings.jpg"
              alt="SACCO member"
              fill
              className="object-cover"
              sizes="80px"
            />
          </div>
          <div className="w-24 h-24 rounded-full border-2 border-[#243052] overflow-hidden -ml-3 relative z-20 shrink-0">
            <Image
              src="/images/community-savings.jpg"
              alt="SACCO member"
              fill
              className="object-cover"
              sizes="96px"
            />
          </div>
          <div className="w-20 h-20 rounded-full border-2 border-[#243052] overflow-hidden -ml-3 relative z-30 shrink-0">
            <Image
              src="/images/community-savings.jpg"
              alt="SACCO member"
              fill
              className="object-cover"
              sizes="80px"
            />
          </div>
        </div>

        {/* Trust line */}
        <p className="text-sm text-gray-400 mt-8">
          Trusted by 12,400+ members across East Africa
        </p>
      </div>

      {/* ════════════════════════════════════════════
          RIGHT PANEL — Login form
          ════════════════════════════════════════════ */}
      <div className="flex items-center justify-center p-8 bg-[#F8F7F2]">
        <div className="max-w-md mx-auto w-full">
          {/* Headline */}
          <h1 className="text-3xl font-bold text-[#1A2340]">Welcome Back</h1>
          <p className="text-[#666666] mt-2">
            Login to manage your savings, loans, and investments
          </p>

          {/* Form */}
          <form onSubmit={handleLogin} className="mt-8 space-y-4">
            {/* Member ID / Phone */}
            <div>
              <div className="relative">
                <User className="w-4 h-4 text-[#999999] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Member ID or Phone Number"
                  value={memberId}
                  onChange={(e) => setMemberId(e.target.value)}
                  className="w-full bg-white rounded-xl border border-[#E5E2D9] h-12 px-4 pl-11 text-[14px] text-[#1A1A1A] placeholder:text-[#999999] focus:outline-none focus:border-[#E8A020] focus:ring-1 focus:ring-[#E8A020] transition-colors"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#999999] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white rounded-xl border border-[#E5E2D9] h-12 px-4 pl-11 pr-11 text-[14px] text-[#1A1A1A] placeholder:text-[#999999] focus:outline-none focus:border-[#E8A020] focus:ring-1 focus:ring-[#E8A020] transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#999999] hover:text-[#666666] transition-colors cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Remember me + Forgot PIN */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-[#E5E2D9] accent-[#1A2340] cursor-pointer"
                />
                <span className="text-[14px] text-[#666666]">Remember me</span>
              </label>
              <button
                type="button"
                className="text-[14px] text-[#E8A020] font-medium hover:underline cursor-pointer transition-colors"
              >
                Forgot PIN?
              </button>
            </div>

            {/* Primary Login Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 bg-[#1A2340] text-white rounded-xl h-12 font-medium shadow-lg shadow-[#1A2340]/20 hover:bg-[#243052] disabled:opacity-60 cursor-pointer transition-colors"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Logging in...</span>
                </>
              ) : (
                <>
                  <span>Login to Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-[#E5E2D9]" />
            <span className="text-[#999999] text-sm">or</span>
            <div className="flex-1 h-px bg-[#E5E2D9]" />
          </div>

          {/* OTP Login Button */}
          <button
            type="button"
            className="w-full flex items-center justify-center gap-2 border border-[#E5E2D9] bg-white rounded-xl h-12 font-medium text-[#1A2340] hover:bg-[#F8F7F2] cursor-pointer transition-colors"
          >
            <Phone className="w-4 h-4 text-[#666666]" />
            <span>Login with OTP</span>
          </button>

          {/* Join now */}
          <p className="text-center mt-6 text-[#666666] text-[14px]">
            Not a member?{" "}
            <span className="text-[#E8A020] font-medium cursor-pointer hover:underline">
              Join Now &rarr;
            </span>
          </p>

          {/* AI Powered note */}
          <p className="flex items-center justify-center gap-1.5 text-xs text-[#999999] text-center mt-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Powered by SACCO AI — Smart financial assistance at your fingertips</span>
          </p>
        </div>
      </div>
    </div>
  );
}
