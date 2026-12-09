import React from 'react';
import { ArrowUp, Download, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteContent';

interface FinalCTAProps {
  onOpenDownload: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onOpenDownload }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="relative py-28 sm:py-36 bg-[#080F0B] border-t border-[#2B382E]/60 overflow-hidden">
      {/* Background Subtle Ambience */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
      <div className="absolute inset-0 bg-radial-vignette opacity-80 pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 text-center space-y-8">
        <div className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.25em] text-[#B6F36B] uppercase">
          <Sparkles className="w-3.5 h-3.5" />
          <span>EARTH OBSERVATION INITIATIVE</span>
        </div>

        <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl font-normal text-[#F4F4EA] leading-[1.1] text-balance">
          Protecting Forests Begins with{' '}
          <span className="italic font-normal text-[#B6F36B]">Understanding</span>{' '}
          Them.
        </h2>

        <p className="max-w-xl mx-auto text-sm sm:text-base text-[#A0ABA0] leading-relaxed">
          {SITE_CONFIG.cta.subtitle}
        </p>

        {/* Action Buttons: Back to Top + Download Source Code */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          <button
            onClick={scrollToTop}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs sm:text-sm font-semibold tracking-wider text-[#080F0B] bg-[#B6F36B] hover:bg-[#D1FF99] rounded-sm transition-all duration-200 shadow-[0_4px_25px_rgba(182,243,107,0.25)] hover:shadow-[0_4px_30px_rgba(182,243,107,0.4)] cursor-pointer whitespace-nowrap"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-4 h-4" />
          </button>

          <button
            onClick={onOpenDownload}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs sm:text-sm font-medium tracking-wider text-[#F4F4EA] bg-[#162119] hover:bg-[#183B28] border border-[#2B382E] hover:border-[#B6F36B]/60 rounded-sm transition-all duration-200 cursor-pointer whitespace-nowrap"
          >
            <Download className="w-4 h-4 text-[#B6F36B]" />
            <span>Download Source Code (.ZIP)</span>
          </button>
        </div>
      </div>
    </section>
  );
};
