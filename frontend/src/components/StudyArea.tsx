import React from 'react';
import { MapPin, Navigation, Mountain, Trees, ShieldAlert } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteContent';
import { IMAGES } from '../assets/images';

export const StudyArea: React.FC = () => {
  return (
    <section id="study-area" className="relative py-24 sm:py-32 bg-[#080F0B] border-t border-[#2B382E]/50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Eyebrow */}
        <div className="flex items-center gap-2 mb-6 text-xs font-mono font-medium tracking-[0.2em] text-[#B6F36B] uppercase">
          <span>{SITE_CONFIG.studyArea.eyebrow}</span>
        </div>

        {/* Section Heading */}
        <div className="max-w-3xl mb-16">
          <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal text-[#F4F4EA] leading-[1.08] text-balance">
            A Closer Look at{' '}
            <span className="italic font-normal text-[#B6F36B]">Joda, Odisha</span>.
          </h2>
          <p className="text-sm sm:text-base text-[#A0ABA0] mt-4 leading-relaxed">
            {SITE_CONFIG.studyArea.overview}
          </p>
        </div>

        {/* Asymmetrical Editorial Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Landscape Terrain Photography & Coordinate Label */}
          <div className="lg:col-span-7 relative group">
            <div className="relative rounded-sm overflow-hidden border border-[#2B382E] bg-[#101A13] aspect-[16/10]">
              <img
                src={IMAGES.jodaTerrain}
                alt="Aerial view of Joda Keonjhar Odisha hills and deciduous forest canopy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080F0B]/85 via-transparent to-transparent pointer-events-none" />

              {/* Location Badge Overlay */}
              <div className="absolute top-4 left-4 bg-[#080F0B]/85 backdrop-blur-md px-3 py-1.5 border border-[#2B382E] flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#B6F36B]" />
                <span className="text-xs font-mono tracking-widest text-[#F4F4EA]">
                  {SITE_CONFIG.studyArea.locationLabel}
                </span>
              </div>

              {/* Coordinates Pill */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] font-mono text-[#F4F4EA]">
                <div className="bg-[#080F0B]/85 backdrop-blur-md px-3 py-1.5 border border-[#2B382E] flex items-center gap-2">
                  <Navigation className="w-3 h-3 text-[#B6F36B]" />
                  <span>COORDINATES: {SITE_CONFIG.studyArea.coordinates}</span>
                </div>
                <div className="hidden sm:block bg-[#080F0B]/85 backdrop-blur-md px-3 py-1.5 border border-[#2B382E] text-[#A0ABA0]">
                  ELEVATION: {SITE_CONFIG.studyArea.elevation}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Geographic Context & Remote Sensing Rationale */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 bg-[#101A13] border border-[#2B382E] rounded-sm space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-[#B6F36B] uppercase tracking-wider">
                <Mountain className="w-4 h-4" />
                <span>Geographic Context & Provenance</span>
              </div>
              <h3 className="font-serif text-2xl text-[#F4F4EA] font-normal">
                Why Focus on the Joda Perimeter?
              </h3>
              <p className="text-xs sm:text-sm text-[#A0ABA0] leading-relaxed">
                {SITE_CONFIG.studyArea.rationale}
              </p>
            </div>

            {/* Geographical Parameters Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SITE_CONFIG.studyArea.metrics.map((m, idx) => (
                <div
                  key={idx}
                  className="p-3.5 bg-[#162119] border border-[#2B382E] rounded-sm"
                >
                  <div className="text-[10px] font-mono text-[#A0ABA0] uppercase">
                    {m.label}
                  </div>
                  <div className="text-xs font-medium text-[#F4F4EA] mt-1">
                    {m.val}
                  </div>
                </div>
              ))}
            </div>

            {/* Methodological Integrity Note */}
            <div className="p-4 bg-[#080F0B] border border-[#2B382E] rounded-sm flex items-start gap-3 text-xs text-[#A0ABA0]">
              <Trees className="w-4 h-4 text-[#B6F36B] shrink-0 mt-0.5" />
              <span>
                Boundaries are configured via GeoJSON polygons matching the Joda administrative and hydrological perimeter within Google Earth Engine.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
