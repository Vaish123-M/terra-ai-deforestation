import React from 'react';
import { ArrowUp, Download, Globe, Satellite, Terminal } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteContent';

interface FooterProps {
  onOpenDownload: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenDownload }) => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#080F0B] border-t border-[#2B382E] text-[#A0ABA0] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          {/* Brand & Project Identity */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-6 h-6 rounded border border-[#B6F36B]/60 bg-[#183B28]/50 flex items-center justify-center text-[11px] font-mono font-bold text-[#B6F36B]">
                T
              </span>
              <span className="font-serif text-lg tracking-widest text-[#F4F4EA]">
                {SITE_CONFIG.brand.name}
              </span>
            </div>

            <div className="space-y-1 max-w-lg">
              <h4 className="text-base font-medium text-[#F4F4EA] font-serif">
                {SITE_CONFIG.project.title}
              </h4>
              <p className="text-xs font-mono text-[#A0ABA0] tracking-wider uppercase">
                {SITE_CONFIG.project.subtitle}
              </p>
            </div>

            <div className="text-xs text-[#A0ABA0]/80">
              <span>Study Location: </span>
              <strong className="text-[#F4F4EA] font-medium font-mono">
                {SITE_CONFIG.project.studyArea}
              </strong>{' '}
              <span className="text-[#A0ABA0]/60">({SITE_CONFIG.project.coordinates})</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-mono text-[#B6F36B] tracking-wider uppercase">
              SECTIONS
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => scrollTo('about')}
                  className="hover:text-[#B6F36B] transition-colors cursor-pointer"
                >
                  About the Research
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo('objectives')}
                  className="hover:text-[#B6F36B] transition-colors cursor-pointer"
                >
                  Project Objectives
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo('methodology')}
                  className="hover:text-[#B6F36B] transition-colors cursor-pointer"
                >
                  Workflow Pipeline
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo('study-area')}
                  className="hover:text-[#B6F36B] transition-colors cursor-pointer"
                >
                  Study Location (Joda)
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo('technologies')}
                  className="hover:text-[#B6F36B] transition-colors cursor-pointer"
                >
                  Technology Stack
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo('team')}
                  className="hover:text-[#B6F36B] transition-colors cursor-pointer"
                >
                  Research Team
                </button>
              </li>
            </ul>
          </div>

          {/* Source Code & Self-Hosting */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-mono text-[#B6F36B] tracking-wider uppercase">
              DEPLOYMENT & EXPORT
            </div>
            <p className="text-xs leading-relaxed">
              Standalone React + Vite client-side bundle. Completely static with no API key or backend requirements.
            </p>
            <button
              onClick={onOpenDownload}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-[#080F0B] bg-[#B6F36B] hover:bg-[#D1FF99] rounded-sm transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Full Code (.ZIP)</span>
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#2B382E] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-[#A0ABA0]/70">
          <div>
            <span>Automated ML Pipeline for Satellite Imagery Analysis</span>
            <span className="mx-2">·</span>
            <span>Academic Research Project</span>
          </div>

          <div className="flex items-center gap-4">
            <span>Joda, Odisha, India</span>
            <span>·</span>
            <button
              onClick={scrollToTop}
              className="hover:text-[#B6F36B] transition-colors flex items-center gap-1 cursor-pointer"
            >
              <span>Top</span>
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
