import React, { useState } from 'react';
import { Sliders, Eye, Sparkles, Compass } from 'lucide-react';
import { IMAGES } from '../assets/images';

export const SpectralPreview: React.FC = () => {
  const [activeBandMode, setActiveBandMode] = useState<'trueColor' | 'cir' | 'swir' | 'ndvi'>('trueColor');
  const [contrastSlider, setContrastSlider] = useState(105);

  const bandModes = [
    {
      id: 'trueColor' as const,
      label: 'True Color (RGB: B4, B3, B2)',
      short: 'True Color',
      description: 'Reflects human visual perception at 10m spatial resolution. Excellent for general visual baseline.',
      filterStyle: `brightness(1) contrast(${contrastSlider}%) saturate(1.1)`,
      accentColor: '#B6F36B',
      wavelength: 'Red (665nm) · Green (560nm) · Blue (490nm)',
    },
    {
      id: 'cir' as const,
      label: 'Color Infrared (B8 NIR, B4 Red, B3 Green)',
      short: 'Near-Infrared (NIR)',
      description: 'Vegetation canopy strongly reflects Near-Infrared. Dense sal tree canopies appear richly differentiated from soil.',
      filterStyle: `brightness(0.95) contrast(${contrastSlider + 10}%) hue-rotate(75deg) saturate(1.35)`,
      accentColor: '#68D391',
      wavelength: 'NIR B8 (842nm) · Red B4 (665nm) · Green B3 (560nm)',
    },
    {
      id: 'swir' as const,
      label: 'SWIR Moisture Penetration (B12, B8, B4)',
      short: 'SWIR Moisture',
      description: 'Shortwave infrared penetrates light atmospheric haze and indicates moisture content in canopy foliage.',
      filterStyle: `brightness(0.9) contrast(${contrastSlider + 20}%) hue-rotate(150deg) saturate(0.9)`,
      accentColor: '#4FD1C5',
      wavelength: 'SWIR B12 (2190nm) · NIR B8 (842nm) · Red B4 (665nm)',
    },
    {
      id: 'ndvi' as const,
      label: 'NDVI Synthesis: (B8 − B4) / (B8 + B4)',
      short: 'Normalized NDVI',
      description: 'Mathematical vegetation index highlighting chlorophyll absorption dynamics across the Joda study perimeter.',
      filterStyle: `brightness(1.05) contrast(${contrastSlider + 30}%) saturate(1.6) sepia(0.2)`,
      accentColor: '#B6F36B',
      wavelength: 'Index Formula: (NIR − Red) / (NIR + Red) Normalized',
    },
  ];

  const currentMode = bandModes.find((m) => m.id === activeBandMode)!;

  return (
    <section className="relative z-20 max-w-7xl mx-auto px-6 sm:px-8 -mt-6 sm:-mt-8 mb-20">
      <div className="bg-[#101A13]/90 border border-[#2B382E] rounded-md shadow-2xl backdrop-blur-xl overflow-hidden p-6 sm:p-8">
        {/* Top Header of Card */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#2B382E]">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono tracking-wider text-[#B6F36B] uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Interactive Spectral Band Inspector</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#F4F4EA] font-normal">
              How the U-Net Pipeline Interprets Satellite Bands
            </h3>
          </div>

          {/* Mode Switcher Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#080F0B] border border-[#2B382E] rounded-sm">
            {bandModes.map((mode) => (
              <button
                key={mode.id}
                onClick={() => setActiveBandMode(mode.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-all duration-200 cursor-pointer ${
                  activeBandMode === mode.id
                    ? 'bg-[#183B28] text-[#B6F36B] border border-[#B6F36B]/40 shadow-sm'
                    : 'text-[#A0ABA0] hover:text-[#F4F4EA] hover:bg-[#162119]'
                }`}
              >
                {mode.short}
              </button>
            ))}
          </div>
        </div>

        {/* Viewport and Parameters Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6 items-center">
          {/* Left / Center: Interactive Satellite Band Viewport */}
          <div className="lg:col-span-8 relative aspect-[16/10] sm:aspect-[16/9] rounded-sm overflow-hidden border border-[#2B382E] bg-[#080F0B]">
            <img
              src={IMAGES.satelliteObservation}
              alt="Sentinel-2 Multispectral Observation of Forest Reserve"
              className="w-full h-full object-cover transition-all duration-500"
              style={{ filter: currentMode.filterStyle }}
              referrerPolicy="no-referrer"
            />
            
            {/* Coordinate Grid Overlay */}
            <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

            {/* Viewport HUD tags */}
            <div className="absolute top-3 left-3 flex items-center gap-2 bg-[#080F0B]/85 backdrop-blur-md px-2.5 py-1 border border-[#2B382E] text-[10px] font-mono text-[#F4F4EA]">
              <Eye className="w-3 h-3 text-[#B6F36B]" />
              <span>{currentMode.label}</span>
            </div>

            <div className="absolute bottom-3 left-3 bg-[#080F0B]/85 backdrop-blur-md px-2.5 py-1 border border-[#2B382E] text-[10px] font-mono text-[#A0ABA0]">
              <span className="text-[#B6F36B] font-semibold">AOI:</span> Joda, Odisha (22°01′N, 85°26′E)
            </div>

            <div className="absolute bottom-3 right-3 hidden sm:flex items-center gap-1.5 bg-[#080F0B]/85 backdrop-blur-md px-2.5 py-1 border border-[#2B382E] text-[10px] font-mono text-[#A0ABA0]">
              <Compass className="w-3 h-3 text-[#B6F36B]" />
              <span>COPERNICUS L2A TILE</span>
            </div>
          </div>

          {/* Right: Technical Explanation of this Spectral Input */}
          <div className="lg:col-span-4 space-y-5">
            <div>
              <div className="text-[11px] font-mono text-[#B6F36B] tracking-wider uppercase mb-1">
                Active Composite
              </div>
              <h4 className="text-lg font-semibold text-[#F4F4EA] font-serif">
                {currentMode.short} Analysis
              </h4>
              <p className="text-xs sm:text-sm text-[#A0ABA0] mt-2 leading-relaxed">
                {currentMode.description}
              </p>
            </div>

            <div className="p-3.5 bg-[#080F0B] border border-[#2B382E] rounded-sm space-y-2">
              <div className="text-[10px] font-mono text-[#A0ABA0] uppercase tracking-wider">
                Spectral Bands Used
              </div>
              <div className="text-xs font-mono text-[#F4F4EA]">
                {currentMode.wavelength}
              </div>
            </div>

            {/* Simulated Radiometric Contrast Calibration Slider */}
            <div className="p-3.5 bg-[#080F0B] border border-[#2B382E] rounded-sm space-y-2">
              <div className="flex justify-between text-[11px] font-mono text-[#A0ABA0]">
                <span className="flex items-center gap-1">
                  <Sliders className="w-3 h-3 text-[#B6F36B]" /> Radiometric Contrast
                </span>
                <span className="text-[#B6F36B]">{contrastSlider}%</span>
              </div>
              <input
                type="range"
                min="80"
                max="150"
                value={contrastSlider}
                onChange={(e) => setContrastSlider(Number(e.target.value))}
                className="w-full accent-[#B6F36B] cursor-pointer bg-[#2B382E] h-1.5 rounded-sm"
              />
              <div className="text-[10px] text-[#A0ABA0]/70">
                Adjust surface reflectance curve stretching for canopy edge discernment.
              </div>
            </div>
          </div>
        </div>

        {/* Minimal Partner / Standards Strip (Inspired by reference strip: Unsplash, Notion, Intercom, etc.) */}
        <div className="mt-8 pt-6 border-t border-[#2B382E]/80 flex flex-wrap items-center justify-between gap-6 text-[11px] font-mono text-[#A0ABA0]/70">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B6F36B]" />
            <span>STANDARDS & GEOSPATIAL FRAMEWORKS:</span>
          </div>
          <div className="flex flex-wrap items-center gap-6 sm:gap-8 tracking-wider">
            <span className="hover:text-[#F4F4EA] transition-colors">COPERNICUS SENTINEL-2</span>
            <span className="hover:text-[#F4F4EA] transition-colors">GOOGLE EARTH ENGINE</span>
            <span className="hover:text-[#F4F4EA] transition-colors">PYTORCH U-NET</span>
            <span className="hover:text-[#F4F4EA] transition-colors">RASTERIO / GDAL</span>
            <span className="hover:text-[#F4F4EA] transition-colors">OPENEO API</span>
          </div>
        </div>
      </div>
    </section>
  );
};
