import React from 'react';
import { Globe2, Binary, Activity, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteContent';
import { IMAGES } from '../assets/images';

export const About: React.FC = () => {
  return (
    <section id="about" className="relative py-24 sm:py-32 bg-[#080F0B] border-t border-[#2B382E]/50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Eyebrow */}
        <div className="flex items-center gap-2 mb-6 text-xs font-mono font-medium tracking-[0.2em] text-[#B6F36B] uppercase">
          <span>{SITE_CONFIG.about.eyebrow}</span>
        </div>

        {/* Editorial Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Oversized Serif Heading & Context */}
          <div className="lg:col-span-5 space-y-8">
            <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal text-[#F4F4EA] leading-[1.08] text-balance">
              Observing Earth.{' '}
              <span className="italic font-normal text-[#B6F36B]">Understanding</span>{' '}
              Change.
            </h2>

            <div className="pt-4 border-t border-[#2B382E] space-y-4">
              <p className="text-sm font-mono tracking-wide text-[#A0ABA0] uppercase">
                RESEARCH PREMISE
              </p>
              <p className="text-sm sm:text-base text-[#A0ABA0] leading-relaxed">
                {SITE_CONFIG.about.extendedDescription}
              </p>
            </div>

            {/* Quick stats or parameters */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 bg-[#101A13] border border-[#2B382E] rounded-sm">
                <div className="text-[11px] font-mono text-[#A0ABA0] uppercase">SPATIAL RESOLUTION</div>
                <div className="text-lg font-serif font-medium text-[#F4F4EA] mt-1">10 Meters / Px</div>
                <div className="text-[10px] text-[#A0ABA0]/70 mt-1">Sentinel-2 MSI Bands</div>
              </div>
              <div className="p-4 bg-[#101A13] border border-[#2B382E] rounded-sm">
                <div className="text-[11px] font-mono text-[#A0ABA0] uppercase">TEMPORAL REVISIT</div>
                <div className="text-lg font-serif font-medium text-[#F4F4EA] mt-1">5-Day Cadence</div>
                <div className="text-[10px] text-[#A0ABA0]/70 mt-1">Constellation 2A & 2B</div>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative, Research Focus Tags, and Supporting Photography */}
          <div className="lg:col-span-7 space-y-8">
            {/* Lead Narrative */}
            <div className="space-y-4">
              <p className="text-lg sm:text-xl text-[#F4F4EA] leading-relaxed font-light">
                {SITE_CONFIG.about.description}
              </p>
            </div>

            {/* Supporting Aerial/Canopy Imagery with Hairline Border */}
            <div className="relative rounded-sm overflow-hidden border border-[#2B382E] aspect-[16/9] group bg-[#101A13]">
              <img
                src={IMAGES.forestFoliage}
                alt="Dense tropical forest canopy foliage and terrain"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080F0B]/80 via-transparent to-transparent pointer-events-none" />
              
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] font-mono text-[#F4F4EA]">
                <span className="bg-[#080F0B]/80 backdrop-blur-md px-2.5 py-1 border border-[#2B382E]">
                  CANOPY STRATIFICATION // SAL BIOME
                </span>
                <span className="hidden sm:inline bg-[#080F0B]/80 backdrop-blur-md px-2.5 py-1 border border-[#2B382E] text-[#B6F36B]">
                  KEONJHAR FOREST TRACT
                </span>
              </div>
            </div>

            {/* 3 Compact Research-Focus Indicators */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div className="p-4 bg-[#101A13] border border-[#2B382E] hover:border-[#B6F36B]/40 transition-colors rounded-sm">
                <div className="flex items-center gap-2 text-[#B6F36B] mb-2">
                  <Globe2 className="w-4 h-4" />
                  <span className="text-xs font-mono font-medium tracking-wide">01</span>
                </div>
                <h4 className="text-sm font-semibold text-[#F4F4EA] font-serif">Earth Observation</h4>
                <p className="text-xs text-[#A0ABA0] mt-1.5 leading-relaxed">
                  10m multispectral imagery calibrated across Red, Green, Blue, and Near-Infrared spectra.
                </p>
              </div>

              <div className="p-4 bg-[#101A13] border border-[#2B382E] hover:border-[#B6F36B]/40 transition-colors rounded-sm">
                <div className="flex items-center gap-2 text-[#B6F36B] mb-2">
                  <Binary className="w-4 h-4" />
                  <span className="text-xs font-mono font-medium tracking-wide">02</span>
                </div>
                <h4 className="text-sm font-semibold text-[#F4F4EA] font-serif">Semantic Segmentation</h4>
                <p className="text-xs text-[#A0ABA0] mt-1.5 leading-relaxed">
                  Encoder-decoder U-Net architecture preserving fine canopy boundaries through skip connections.
                </p>
              </div>

              <div className="p-4 bg-[#101A13] border border-[#2B382E] hover:border-[#B6F36B]/40 transition-colors rounded-sm">
                <div className="flex items-center gap-2 text-[#B6F36B] mb-2">
                  <Activity className="w-4 h-4" />
                  <span className="text-xs font-mono font-medium tracking-wide">03</span>
                </div>
                <h4 className="text-sm font-semibold text-[#F4F4EA] font-serif">Environmental Monitoring</h4>
                <p className="text-xs text-[#A0ABA0] mt-1.5 leading-relaxed">
                  Investigating reproducible remote sensing workflows for temporal vegetation loss assessment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
