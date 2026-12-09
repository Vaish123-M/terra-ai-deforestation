import React from 'react';
import { ArrowDown, ArrowUpRight, Compass, Layers, Satellite } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteContent';
import { IMAGES } from '../assets/images';

export const Hero: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-between pt-28 pb-12 overflow-hidden bg-[#080F0B]">
      {/* Background Image with Cinematic Dark Gradient Scrim */}
      <div className="absolute inset-0 z-0">
        <img
          src={IMAGES.heroCanopy}
          alt="Aerial view of dense tropical rainforest canopy shrouded in morning mist"
          className="w-full h-full object-cover object-center scale-[1.02] transform transition-transform duration-1000 ease-out"
          referrerPolicy="no-referrer"
          loading="eager"
        />
        {/* Layered dark scrim for high contrast typography */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#080F0B]/85 via-[#080F0B]/65 to-[#080F0B]" />
        <div className="absolute inset-0 bg-radial-vignette opacity-90" />
        <div className="absolute inset-0 bg-grid-pattern opacity-30" />
      </div>

      {/* Subtle Coordinate Watermark / Orbital Metadata (restrained) */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 sm:px-8 pt-6 flex justify-between items-center text-[11px] font-mono tracking-wider text-[#A0ABA0]/70">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#B6F36B]" />
          <span>ESA SENTINEL-2 MSI // 10M SPATIAL RESOLUTION</span>
        </div>
        <div className="hidden sm:block text-right">
          <span>AOI: {SITE_CONFIG.project.coordinates}</span>
        </div>
      </div>

      {/* Main Hero Editorial Content - Centered */}
      <div className="relative z-10 max-w-5xl mx-auto w-full px-6 sm:px-8 my-auto text-center py-10 sm:py-16">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 mb-6 text-[11px] sm:text-xs font-mono font-medium tracking-[0.25em] text-[#B6F36B] uppercase">
          <span>{SITE_CONFIG.project.heroEyebrow}</span>
        </div>

        {/* Oversized Cormorant Garamond Headline */}
        <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-[94px] font-normal tracking-tight text-[#F4F4EA] leading-[1.05] mb-8 text-balance">
          {SITE_CONFIG.project.heroHeadlinePart1}{' '}
          <span className="italic font-normal text-[#B6F36B] font-serif">
            {SITE_CONFIG.project.heroHeadlineItalic}
          </span>{' '}
          {SITE_CONFIG.project.heroHeadlinePart2}
        </h1>

        {/* Project Title & Subtitle Badge Lockup */}
        <div className="space-y-2 mb-8 max-w-3xl mx-auto">
          <p className="text-base sm:text-lg md:text-xl font-medium tracking-wide text-[#F4F4EA]">
            {SITE_CONFIG.project.title}
          </p>
          <p className="text-xs sm:text-sm font-mono tracking-wider text-[#A0ABA0] uppercase">
            {SITE_CONFIG.project.subtitle}
          </p>
        </div>

        {/* Short Editorial Description */}
        <p className="max-w-2xl mx-auto text-sm sm:text-base text-[#A0ABA0] leading-relaxed mb-10 font-normal">
          {SITE_CONFIG.project.heroDescription}
        </p>

        {/* Primary & Secondary Action CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          <button
            onClick={() => scrollTo('about')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-xs sm:text-sm font-semibold tracking-wider text-[#080F0B] bg-[#B6F36B] hover:bg-[#D1FF99] rounded-sm transition-all duration-200 shadow-[0_4px_25px_rgba(182,243,107,0.25)] hover:shadow-[0_4px_30px_rgba(182,243,107,0.4)] whitespace-nowrap cursor-pointer"
          >
            <span>Explore Project</span>
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </button>

          <button
            onClick={() => scrollTo('methodology')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-xs sm:text-sm font-medium tracking-wider text-[#F4F4EA] bg-[#162119]/80 hover:bg-[#183B28] border border-[#2B382E] hover:border-[#B6F36B]/60 rounded-sm backdrop-blur-sm transition-all duration-200 whitespace-nowrap cursor-pointer"
          >
            <span>View Methodology</span>
            <ArrowUpRight className="w-4 h-4 text-[#B6F36B]" />
          </button>
        </div>
      </div>

      {/* Bottom Minimal Information Strip (3-part contract from brief) */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 sm:px-8 pt-8">
        <div className="border-t border-[#2B382E]/80 pt-6 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3.5 justify-center sm:justify-start">
            <div className="w-9 h-9 rounded-sm bg-[#162119] border border-[#2B382E] flex items-center justify-center text-[#B6F36B] shrink-0">
              <Compass className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] font-mono tracking-widest text-[#A0ABA0] uppercase">
                STUDY AREA
              </div>
              <div className="text-xs sm:text-sm font-medium text-[#F4F4EA] tracking-wide">
                Joda, Odisha, India
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 justify-center sm:justify-start">
            <div className="w-9 h-9 rounded-sm bg-[#162119] border border-[#2B382E] flex items-center justify-center text-[#B6F36B] shrink-0">
              <Satellite className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] font-mono tracking-widest text-[#A0ABA0] uppercase">
                DATA SOURCE
              </div>
              <div className="text-xs sm:text-sm font-medium text-[#F4F4EA] tracking-wide">
                Copernicus Sentinel-2 MSI
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3.5 justify-center sm:justify-start">
            <div className="w-9 h-9 rounded-sm bg-[#162119] border border-[#2B382E] flex items-center justify-center text-[#B6F36B] shrink-0">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] font-mono tracking-widest text-[#A0ABA0] uppercase">
                RESEARCH APPROACH
              </div>
              <div className="text-xs sm:text-sm font-medium text-[#F4F4EA] tracking-wide">
                U-Net Semantic Segmentation
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
