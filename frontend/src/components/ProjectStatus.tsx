import React from 'react';
import { Clock, ShieldCheck, FileCheck, Layers } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteContent';

export const ProjectStatus: React.FC = () => {
  return (
    <section id="status" className="relative py-24 sm:py-32 bg-[#080F0B] border-t border-[#2B382E]/50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-2 mb-4 text-xs font-mono font-medium tracking-[0.2em] text-[#B6F36B] uppercase">
            <span>{SITE_CONFIG.status.eyebrow}</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-6xl font-normal text-[#F4F4EA] leading-[1.08] text-balance">
            Project{' '}
            <span className="italic font-normal text-[#B6F36B]">Complete</span>.
          </h2>
          <p className="text-sm sm:text-base text-[#A0ABA0] mt-4 leading-relaxed">
            {SITE_CONFIG.status.statement}
          </p>
        </div>

        {/* 3 Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SITE_CONFIG.status.items.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#101A13] border border-[#2B382E] p-7 rounded-sm flex flex-col justify-between relative overflow-hidden"
            >
              {/* Top Accent Indicator */}
              <div className="flex items-center justify-between mb-6">
                <span className="text-[11px] font-mono text-[#A0ABA0] tracking-wider uppercase">
                  {item.phase}
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-mono text-[#B6F36B] bg-[#183B28] border border-[#B6F36B]/30 rounded-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B6F36B]" />
                  <span>{item.status}</span>
                </span>
              </div>

              {/* Title & Notes */}
              <div className="space-y-3 mb-6">
                <h3 className="font-serif text-2xl font-normal text-[#F4F4EA]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#A0ABA0] leading-relaxed">
                  {item.note}
                </p>
              </div>

              {/* Verification Protocol Tag */}
              <div className="pt-4 border-t border-[#2B382E]/60 text-[11px] font-mono text-[#B6F36B] flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#B6F36B]" />
                <span>Completed &amp; Verified</span>
              </div>
            </div>
          ))}
        </div>

        {/* Rigor Commitment Banner */}
        <div className="mt-8 p-6 bg-[#162119] border border-[#2B382E] rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h4 className="font-serif text-lg text-[#F4F4EA] font-normal">
              Scientific Ethics & Data Integrity Commitment
            </h4>
            <p className="text-xs text-[#A0ABA0]">
              All segmentation metrics (Precision, Recall, F1-Score, IoU, ROC/PR-AUC) and area statistics are reported transparently from verified Joda AOI evaluations.
            </p>
          </div>
          <div className="text-[11px] font-mono text-[#B6F36B] shrink-0 border border-[#B6F36B]/40 px-3 py-1.5 rounded-sm bg-[#080F0B]">
            VERIFIED &amp; DEPLOYED
          </div>
        </div>
      </div>
    </section>
  );
};
