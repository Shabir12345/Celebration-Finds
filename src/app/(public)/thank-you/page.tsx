"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, Copy, Check } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

export default function ThankYouPage() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText("https://www.celebrationfinds.com").then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-32 max-w-2xl mx-auto w-full text-center space-y-16">
        <div className="self-start">
          <Breadcrumb items={[{ label: "Thank You" }]} />
        </div>

        {/* Confirmation */}
        <div className="space-y-6">
          <div className="w-20 h-20 bg-[var(--color-brand-blush)] rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10 text-[var(--color-accent-gold)]" />
          </div>
          <div className="space-y-3">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-[var(--color-text-primary)] tracking-tight">
              Your Inquiry Is On Its Way ✦
            </h1>
            <p className="text-[var(--color-text-secondary)] text-lg font-light leading-relaxed">
              We&apos;ve received your details and our design team will be in touch within 24 hours.
            </p>
            <p className="text-sm text-[var(--color-text-tertiary)]">
              Check your inbox — we&apos;ve sent a confirmation with what happens next.
            </p>
          </div>
        </div>

        {/* Referral Prompt */}
        <div className="w-full bg-white border border-[var(--color-border-subtle)] rounded-2xl p-8 space-y-6 shadow-sm">
          <div className="space-y-2">
            <h2 className="font-serif text-2xl font-bold text-[var(--color-text-primary)]">
              Know Someone Celebrating Soon?
            </h2>
            <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed">
              Share Celebration Finds with a friend planning a wedding, baby shower, or event — you&apos;ll both receive <strong>10% off</strong> your next order.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={`https://wa.me/?text=${encodeURIComponent("I just ordered custom favors from Celebration Finds — perfect for weddings and events! celebrationfinds.com")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-3 px-5 bg-[#25D366] text-white text-[11px] font-bold uppercase tracking-widest rounded-lg text-center hover:brightness-110 transition-all"
            >
              Share via WhatsApp
            </a>
            <a
              href={`mailto:?subject=${encodeURIComponent("Custom Favors for Your Event")}&body=${encodeURIComponent("I thought of you — Celebration Finds makes beautiful custom party favors: celebrationfinds.com")}`}
              className="flex-1 py-3 px-5 bg-[var(--color-accent-navy)] text-white text-[11px] font-bold uppercase tracking-widest rounded-lg text-center hover:brightness-110 transition-all"
            >
              Send via Email
            </a>
            <button
              onClick={handleCopy}
              className="flex-1 py-3 px-5 border border-[var(--color-border-subtle)] text-[var(--color-text-primary)] text-[11px] font-bold uppercase tracking-widest rounded-lg flex items-center justify-center gap-2 hover:border-[var(--color-accent-gold)] transition-all"
            >
              {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
              {copied ? "Copied!" : "Copy Link"}
            </button>
          </div>
        </div>

        {/* Explore While You Wait */}
        <div className="w-full space-y-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[var(--color-text-tertiary)]">
            Explore While You Wait
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              href="/shop"
              className="py-5 px-8 border border-[var(--color-border-subtle)] rounded-xl text-[var(--color-text-primary)] font-serif text-lg font-bold hover:border-[var(--color-accent-gold)] hover:text-[var(--color-accent-gold)] transition-all text-center"
            >
              Browse Our Shop →
            </Link>
            <Link
              href="/portfolio"
              className="py-5 px-8 border border-[var(--color-border-subtle)] rounded-xl text-[var(--color-text-primary)] font-serif text-lg font-bold hover:border-[var(--color-accent-gold)] hover:text-[var(--color-accent-gold)] transition-all text-center"
            >
              View the Lookbook →
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
