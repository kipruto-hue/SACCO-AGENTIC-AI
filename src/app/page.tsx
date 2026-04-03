"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  Shield,
  Globe,
  Users,
  TrendingUp,
  MessageCircle,
  X,
  Menu,
  Play,
  ArrowRight,
  Sparkles,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

/* ═══════════════════════════════════════════════════════════════
   NAVIGATION BAR
   ═══════════════════════════════════════════════════════════════ */
const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Loans", href: "#loans" },
  { label: "Savings", href: "#savings" },
  { label: "About", href: "#about" },
  { label: "Members", href: "#members" },
  { label: "Contact Us", href: "#contact" },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // lock body scroll when drawer open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2.5 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-[#1A2340] flex items-center justify-center">
              <Shield className="w-5 h-5 text-[#E8A020]" />
            </div>
            <span className="text-lg font-bold text-[#1A2340] tracking-tight">
              Fortune <span className="text-[#E8A020]">SACCO</span>
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="text-sm font-medium text-[#1A2340]/80 hover:text-[#1A2340] transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* Desktop buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <Button
              variant="outline"
              className="rounded-full px-5 py-2 border-[#1A2340] text-[#1A2340] hover:bg-[#1A2340] hover:text-white transition-colors"
            >
              Login
            </Button>
            <Button className="rounded-full px-5 py-2 bg-[#1A2340] hover:bg-[#243052] text-white shadow-lg shadow-[#1A2340]/15">
              Join Now
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6 text-[#1A2340]" />
          </button>
        </div>
      </nav>

      {/* ─── Mobile Drawer ─── */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/30 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          {/* Panel */}
          <div className="absolute right-0 top-0 h-full w-72 bg-white shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
            {/* Close */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <span className="font-bold text-[#1A2340]">Menu</span>
              <button
                onClick={() => setMobileOpen(false)}
                className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
                aria-label="Close menu"
              >
                <X className="w-5 h-5 text-[#1A2340]" />
              </button>
            </div>
            {/* Links */}
            <div className="flex flex-col py-4">
              {navLinks.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-6 py-3 text-sm font-medium text-[#1A2340]/80 hover:bg-[#F8F7F2] hover:text-[#1A2340] transition-colors"
                >
                  {l.label}
                </a>
              ))}
            </div>
            {/* Buttons */}
            <div className="mt-auto flex flex-col gap-3 px-6 pb-6">
              <Button
                variant="outline"
                className="w-full rounded-full border-[#1A2340] text-[#1A2340] hover:bg-[#1A2340] hover:text-white"
              >
                Login
              </Button>
              <Button className="w-full rounded-full bg-[#1A2340] hover:bg-[#243052] text-white">
                Join Now
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/* ═══════════════════════════════════════════════════════════════
   HERO SECTION
   ═══════════════════════════════════════════════════════════════ */
function HeroSection() {
  const [income, setIncome] = useState("");
  const [estimateResult, setEstimateResult] = useState<string | null>(null);

  const handleEstimate = () => {
    const val = parseInt(income.replace(/,/g, ""), 10);
    if (isNaN(val) || val <= 0) {
      setEstimateResult("Please enter a valid monthly income.");
      return;
    }
    const estimated = Math.round(val * 3.2);
    setEstimateResult(
      `Based on your income, you may qualify for up to KES ${estimated.toLocaleString()}`
    );
  };

  return (
    <section
      id="home"
      className="relative pt-28 lg:pt-36 pb-20 lg:pb-28 max-w-7xl mx-auto px-6"
    >
      {/* Decorative background dots */}
      <div className="absolute top-20 left-10 w-4 h-4 rounded-full bg-[#E8A020] opacity-20" />
      <div className="absolute top-40 left-32 w-6 h-6 rounded-full bg-[#2ECC71] opacity-15" />
      <div className="absolute bottom-20 right-16 w-5 h-5 rounded-full bg-[#E8A020] opacity-25" />
      <div className="absolute top-64 left-1/4 w-3 h-3 rounded-full bg-[#2ECC71] opacity-30" />

      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left column */}
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF5E0] mb-6">
            <Sparkles className="w-3.5 h-3.5 text-[#E8A020]" />
            <span className="text-xs font-semibold text-[#E8A020] uppercase tracking-wider">
              Fortune SACCO
            </span>
          </div>

          <h1 className="text-4xl lg:text-[52px] xl:text-[56px] font-bold text-[#1A2340] leading-[1.1] tracking-tight">
            Financial Freedom
            <br />
            Starts Where
            <br />
            <span className="relative inline-block">
              Poverty Ends
              <svg
                className="absolute -bottom-1 left-0 w-full"
                viewBox="0 0 280 12"
                fill="none"
              >
                <path
                  d="M2 8C40 2 100 2 140 6C180 10 240 4 278 6"
                  stroke="#E8A020"
                  strokeWidth="3"
                  strokeLinecap="round"
                  opacity="0.5"
                />
              </svg>
            </span>
          </h1>

          <p className="text-lg text-[#666666] mt-6 leading-relaxed max-w-xl">
            We are building a community where every member has the power to
            save, borrow, and grow their wealth.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap gap-4">
            <Button
              size="lg"
              className="rounded-full px-8 py-3 bg-[#1A2340] hover:bg-[#243052] text-white font-medium shadow-lg shadow-[#1A2340]/20 transition-all hover:shadow-xl hover:shadow-[#1A2340]/25"
            >
              Apply for Loan
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="rounded-full px-8 py-3 border-2 border-[#2ECC71] text-[#2ECC71] bg-transparent hover:bg-[#2ECC71] hover:text-white font-medium transition-all"
            >
              Start Saving Today
            </Button>
          </div>

          {/* AI Eligibility Widget */}
          <div className="mt-10 landing-card p-5 max-w-md">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-[#2ECC71]/10 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-[#2ECC71]" />
              </div>
              <p className="text-sm font-semibold text-[#1A2340]">
                Check My Loan Eligibility
              </p>
            </div>
            <div className="flex gap-2">
              <Input
                type="text"
                placeholder="Monthly income (e.g. 50,000)"
                value={income}
                onChange={(e) => {
                  setIncome(e.target.value);
                  setEstimateResult(null);
                }}
                className="flex-1 rounded-full bg-[#F8F7F2] border-[#E5E2D9] text-sm h-10 px-4 focus-visible:ring-[#2ECC71]/30"
                onKeyDown={(e) => e.key === "Enter" && handleEstimate()}
              />
              <Button
                onClick={handleEstimate}
                className="rounded-full bg-[#2ECC71] hover:bg-[#219653] text-white font-medium px-5 h-10 text-sm shrink-0"
              >
                Estimate
              </Button>
            </div>
            {estimateResult && (
              <p className="mt-3 text-sm text-[#2ECC71] font-medium leading-relaxed bg-[#2ECC71]/5 rounded-lg px-3 py-2">
                {estimateResult}
              </p>
            )}
          </div>
        </div>

        {/* Right column — Hero Image */}
        <div className="relative flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[500px]">
            {/* Main image */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-[#1A2340]/12 aspect-[4/5]">
              <Image
                src="/images/community-hero.jpg"
                alt="Fortune SACCO Community"
                fill
                className="object-cover"
                priority
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A2340]/40 via-transparent to-transparent" />
            </div>

            {/* Africa silhouette overlay */}
            <div className="absolute bottom-0 left-0 right-0 flex justify-center opacity-20 pointer-events-none">
              <Image
                src="/images/africa-silhouette.png"
                alt=""
                width={200}
                height={260}
                className="object-contain"
              />
            </div>

            {/* Decorative dots */}
            <div className="absolute -top-4 -right-4 w-5 h-5 rounded-full bg-[#E8A020] opacity-60" />
            <div className="absolute top-1/4 -right-6 w-3 h-3 rounded-full bg-[#2ECC71] opacity-50" />
            <div className="absolute -bottom-3 -left-3 w-4 h-4 rounded-full bg-[#E8A020] opacity-30" />
            <div className="absolute top-16 -left-5 w-6 h-6 rounded-full bg-[#2ECC71] opacity-20" />
            <div className="absolute top-1/3 -right-8 w-4 h-4 rounded-full bg-[#E8A020] opacity-40" />
            <div className="absolute bottom-1/4 -left-7 w-5 h-5 rounded-full bg-[#2ECC71] opacity-30" />
            <div className="absolute -top-2 left-1/3 w-3 h-3 rounded-full bg-[#E8A020] opacity-25" />

            {/* Floating stat badge */}
            <div className="absolute -bottom-4 -left-4 lg:-left-8 landing-card px-4 py-3 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#2ECC71]/10 flex items-center justify-center">
                <Users className="w-5 h-5 text-[#2ECC71]" />
              </div>
              <div>
                <p className="text-lg font-bold text-[#1A2340]">12,400+</p>
                <p className="text-xs text-[#666666]">Active Members</p>
              </div>
            </div>

            {/* Floating loan badge */}
            <div className="absolute -top-3 -right-3 lg:-right-6 landing-card px-4 py-2.5 flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#FFF5E0] flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-[#E8A020]" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#1A2340]">97.3%</p>
                <p className="text-[10px] text-[#666666]">Repayment Rate</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   LIVE TICKER BAR
   ═══════════════════════════════════════════════════════════════ */
const tickerItems = [
  "✓ Member in Nairobi just received KSh 50,000 loan",
  "✓ New savings account opened in Mombasa",
  "✓ Loan repayment completed in Kiambu",
  "✓ Member in Nakuru qualified for emergency loan",
];

function TickerBar() {
  return (
    <div className="bg-[#1A2340] py-3 overflow-hidden">
      <div className="ticker-slide flex gap-12 whitespace-nowrap">
        {tickerItems.map((item, i) => (
          <span
            key={i}
            className="text-sm text-white/90 font-medium flex items-center gap-12"
          >
            {item}
            <span className="text-white/30 ml-12">•</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   STATS BAR
   ═══════════════════════════════════════════════════════════════ */
const stats = [
  { value: "12,400+", label: "Members" },
  { value: "KES 240M", label: "Loans Disbursed" },
  { value: "KES 89M", label: "Savings Pool" },
  { value: "97.3%", label: "Repayment Rate" },
];

function StatsBar() {
  return (
    <section id="members" className="py-16 max-w-5xl mx-auto px-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
        {stats.map((s) => (
          <div key={s.label} className="text-center relative">
            <p className="text-3xl lg:text-4xl font-bold text-[#1A2340] tracking-tight">
              {s.value}
            </p>
            <p className="text-sm text-[#666666] mt-1 font-medium">
              {s.label}
            </p>
            {/* subtle divider (hidden on mobile edges) */}
            <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-px h-12 bg-[#E5E2D9]" />
          </div>
        ))}
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   WHO WE ARE SECTION
   ═══════════════════════════════════════════════════════════════ */
const whoWeAreCards = [
  {
    icon: Globe,
    iconBg: "bg-[#FFF5E0]",
    iconColor: "text-[#E8A020]",
    title: "Free Access",
    description:
      "Open an account with zero fees. No minimum balance. Start your savings journey today without barriers.",
  },
  {
    icon: Users,
    iconBg: "bg-[#E8FAF0]",
    iconColor: "text-[#2ECC71]",
    title: "Locals For Locals",
    description:
      "We are a member-owned cooperative. Profits stay in the community and benefit every member equally.",
  },
  {
    icon: TrendingUp,
    iconBg: "bg-[#EFF6FF]",
    iconColor: "text-[#3B82F6]",
    title: "Real Impact",
    description:
      "Track your savings growth, loan repayments, and financial health score — all powered by AI transparency.",
  },
  {
    icon: Shield,
    iconBg: "bg-[#FEF2F2]",
    iconColor: "text-[#EF4444]",
    title: "Safety Net",
    description:
      "Emergency loans, insurance coverage, and hardship support when life throws the unexpected at you.",
  },
];

function WhoWeAreSection() {
  return (
    <section id="savings" className="py-20 max-w-7xl mx-auto px-6 relative">
      {/* Decorative dots */}
      <div className="absolute top-10 right-20 w-5 h-5 rounded-full bg-[#E8A020] opacity-15" />
      <div className="absolute bottom-20 left-16 w-4 h-4 rounded-full bg-[#2ECC71] opacity-20" />
      <div className="absolute top-1/2 right-10 w-3 h-3 rounded-full bg-[#E8A020] opacity-25" />

      <div className="text-center">
        <span className="sacco-label">Who We Are</span>
        <h2 className="text-3xl lg:text-4xl font-bold text-[#1A2340] mt-3 tracking-tight">
          Make a Financial Difference
        </h2>
        <p className="text-[#666666] mt-4 max-w-2xl mx-auto leading-relaxed">
          Join thousands of members who save together, borrow smarter, and build
          lasting financial security.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
        {whoWeAreCards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.title} className="landing-card p-6 group">
              <div
                className={`w-12 h-12 rounded-xl ${card.iconBg} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
              >
                <Icon className={`w-6 h-6 ${card.iconColor}`} />
              </div>
              <h3 className="font-semibold text-[#1A2340] mt-5 text-lg">
                {card.title}
              </h3>
              <p className="text-sm text-[#666666] mt-2 leading-relaxed">
                {card.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   ABOUT US SECTION
   ═══════════════════════════════════════════════════════════════ */
function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white relative overflow-hidden">
      {/* Decorative dots */}
      <div className="absolute top-16 left-8 w-6 h-6 rounded-full bg-[#E8A020] opacity-10" />
      <div className="absolute bottom-12 right-12 w-4 h-4 rounded-full bg-[#2ECC71] opacity-15" />
      <div className="absolute top-1/3 right-1/4 w-3 h-3 rounded-full bg-[#1A2340] opacity-10" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left — overlapping circle images */}
        <div className="relative flex justify-center">
          <div className="relative w-[340px] h-[340px] lg:w-[440px] lg:h-[440px]">
            {/* Center image */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 lg:w-56 lg:h-56 rounded-full overflow-hidden border-4 border-white shadow-xl z-20">
              <Image
                src="/images/community-hero.jpg"
                alt="Community members"
                fill
                className="object-cover"
              />
            </div>
            {/* Top-left image */}
            <div className="absolute top-0 left-0 w-44 h-44 lg:w-52 lg:h-52 rounded-full overflow-hidden border-4 border-white shadow-lg z-10">
              <Image
                src="/images/community-photos.jpg"
                alt="Community photos"
                fill
                className="object-cover"
              />
            </div>
            {/* Bottom-right image */}
            <div className="absolute bottom-0 right-0 w-40 h-40 lg:w-48 lg:h-48 rounded-full overflow-hidden border-4 border-white shadow-lg z-10">
              <Image
                src="/images/community-savings.jpg"
                alt="Community savings"
                fill
                className="object-cover"
              />
            </div>
            {/* Background decorative circle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] lg:w-[400px] lg:h-[400px] rounded-full border-2 border-dashed border-[#E8A020]/20" />
          </div>
        </div>

        {/* Right — text */}
        <div>
          <span className="sacco-label">About Us</span>
          <h2 className="text-3xl lg:text-4xl font-bold text-[#1A2340] mt-3 tracking-tight leading-tight">
            Changing Lives with
            <br />
            Financial Knowledge
          </h2>
          <p className="mt-5 font-medium text-lg text-[#1A2340]/80">
            We promise that every shilling you save works harder for your
            future.
          </p>
          <p className="mt-4 text-[#666666] leading-relaxed">
            Our SACCO operates with full transparency. Members access monthly
            statements, loan history, and AI-generated financial health scores —
            empowering smarter decisions at every stage of life.
          </p>

          {/* Highlights list */}
          <div className="mt-6 flex flex-col gap-3">
            {[
              "AI-powered risk assessment for instant loan approvals",
              "Transparent fee structure — no hidden charges",
              "Monthly financial health reports for every member",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-[#2ECC71]/15 flex items-center justify-center shrink-0 mt-0.5">
                  <svg
                    className="w-3 h-3 text-[#2ECC71]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <span className="text-sm text-[#666666] leading-relaxed">
                  {item}
                </span>
              </div>
            ))}
          </div>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-4">
            <Button
              size="lg"
              className="rounded-full px-7 py-3 bg-[#1A2340] hover:bg-[#243052] text-white font-medium shadow-lg shadow-[#1A2340]/15"
            >
              Learn More
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="rounded-full px-7 py-3 border-2 border-[#2ECC71] text-[#2ECC71] bg-transparent hover:bg-[#2ECC71] hover:text-white font-medium"
            >
              <Play className="w-4 h-4 mr-2" />
              Watch Video
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   FOOTER
   ═══════════════════════════════════════════════════════════════ */
const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Our Team", href: "#" },
  { label: "Careers", href: "#" },
];

const serviceLinks = [
  { label: "Savings Accounts", href: "#" },
  { label: "Loan Products", href: "#" },
  { label: "Emergency Loans", href: "#" },
  { label: "Financial Advisory", href: "#" },
];

function Footer() {
  return (
    <footer id="contact" className="bg-[#1A2340] pt-16 pb-8 relative overflow-hidden">
      {/* Decorative top border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#E8A020] via-[#2ECC71] to-[#3B82F6]" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Column 1 — Logo + Description */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-xl bg-[#E8A020]/15 flex items-center justify-center">
                <Shield className="w-5 h-5 text-[#E8A020]" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                Fortune <span className="text-[#E8A020]">SACCO</span>
              </span>
            </div>
            <p className="text-sm text-white/50 leading-relaxed max-w-xs">
              Building financial freedom for communities across Kenya through
              transparent savings, smart lending, and AI-powered tools.
            </p>
            {/* Social icons placeholder */}
            <div className="flex items-center gap-3 mt-6">
              {["facebook", "twitter", "linkedin", "instagram"].map((name) => (
                <a
                  key={name}
                  href="#"
                  className="w-9 h-9 rounded-full bg-white/8 flex items-center justify-center hover:bg-[#E8A020]/20 transition-colors"
                  aria-label={name}
                >
                  <SocialIcon name={name} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2 — Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-3">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-sm text-white/50 hover:text-[#E8A020] transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Services */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
              Services
            </h4>
            <ul className="flex flex-col gap-3">
              {serviceLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-sm text-white/50 hover:text-[#E8A020] transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Contact */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
              Contact Us
            </h4>
            <div className="flex flex-col gap-3 text-sm text-white/50">
              <p>📍 Nairobi, Kenya</p>
              <p>📞 +254 700 123 456</p>
              <p>✉️ info@fortunesacco.co.ke</p>
              <p>🕐 Mon – Fri: 8:00 AM – 5:00 PM</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/40">
            © 2026 Fortune SACCO. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-white/40 hover:text-white/70 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-white/40 hover:text-white/70 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ─── Simple social icon placeholder ─── */
function SocialIcon({ name }: { name: string }) {
  const iconMap: Record<string, string> = {
    facebook: "f",
    twitter: "𝕏",
    linkedin: "in",
    instagram: "📷",
  };
  return (
    <span className="text-xs font-semibold text-white/60">
      {iconMap[name] || name}
    </span>
  );
}

/* ═══════════════════════════════════════════════════════════════
   AI CHAT WIDGET
   ═══════════════════════════════════════════════════════════════ */
function AIChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant" as const,
      content:
        "Jambo! 👋 I'm Fortune SACCO's AI assistant. Ask me about loans, savings, or your account!",
    },
  ]);
  const [input, setInput] = useState("");
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = { role: "user" as const, content: input.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    // Simulated AI reply
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant" as const,
          content:
            "Thank you for your question! Our team will get back to you shortly. In the meantime, you can check your loan eligibility using the widget above, or call us at +254 700 123 456.",
        },
      ]);
    }, 1000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      {/* Chat panel */}
      {open && (
        <div className="w-80 sm:w-96 landing-card overflow-hidden flex flex-col shadow-2xl shadow-[#1A2340]/15 animate-in slide-in-from-bottom-4 fade-in duration-300">
          {/* Header */}
          <div className="bg-[#1A2340] px-5 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#2ECC71]/20 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-[#2ECC71]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">
                  SACCO AI Assistant
                </p>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2ECC71]" />
                  <span className="text-[11px] text-white/60">Online</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="p-1 rounded-lg hover:bg-white/10 transition-colors"
              aria-label="Close chat"
            >
              <X className="w-4 h-4 text-white/70" />
            </button>
          </div>

          {/* Messages */}
          <div
            ref={chatRef}
            className="flex-1 max-h-72 overflow-y-auto sacco-scroll p-4 flex flex-col gap-3 bg-[#F8F7F2]"
          >
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-[#1A2340] text-white rounded-br-md"
                      : "bg-white text-[#1A1A1A] rounded-bl-md shadow-sm"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="px-4 py-3 bg-white border-t border-[#E5E2D9] flex items-center gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Type your question..."
              className="flex-1 rounded-full bg-[#F8F7F2] border-[#E5E2D9] text-sm h-9 px-4 focus-visible:ring-[#2ECC71]/30"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim()}
              className="w-9 h-9 rounded-full bg-[#2ECC71] hover:bg-[#219653] text-white flex items-center justify-center shrink-0 disabled:opacity-40 transition-colors"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Floating button */}
      <button
        onClick={() => setOpen(!open)}
        className="group flex flex-col items-center gap-1.5"
        aria-label="Open AI chat"
      >
        <div
          className={`ai-float w-14 h-14 rounded-full bg-[#2ECC71] shadow-lg shadow-green-500/30 flex items-center justify-center transition-transform duration-200 group-hover:scale-110 ${
            open ? "!animate-none scale-95" : ""
          }`}
        >
          {open ? (
            <X className="w-6 h-6 text-white" />
          ) : (
            <MessageCircle className="w-6 h-6 text-white" />
          )}
          {!open && (
            <span className="absolute top-0 right-0 w-3 h-3 rounded-full bg-[#2ECC71] pulse-dot" />
          )}
        </div>
        {!open && (
          <span className="text-[11px] font-medium text-[#666666] bg-white/80 backdrop-blur-sm px-2 py-0.5 rounded-full shadow-sm">
            Ask SACCO AI
          </span>
        )}
      </button>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   MAIN PAGE
   ═══════════════════════════════════════════════════════════════ */
export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F8F7F2]">
      <Navbar />
      <HeroSection />
      <TickerBar />
      <StatsBar />
      <WhoWeAreSection />
      <AboutSection />
      <Footer />
      <AIChatWidget />
    </div>
  );
}
