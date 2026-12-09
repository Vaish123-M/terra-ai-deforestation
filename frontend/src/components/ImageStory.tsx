import React, { useState } from 'react';
import { Maximize2, X, Compass, Layers, Info } from 'lucide-react';
import { IMAGES } from '../assets/images';

export const ImageStory: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<{
    src: string;
    caption: string;
    tag: string;
    notes: string;
  } | null>(null);

  const galleryItems = [
    {
      src: IMAGES.heroCanopy,
      caption: 'Dense Rainforest Canopy & Atmospheric Mist',
      tag: 'FOREST CANOPY / AERIAL OBSERVATION',
      notes: 'Continuous multi-layered canopy structure typical of tropical and subtropical evergreen forest zones.',
      aspect: 'lg:col-span-7 aspect-[16/10]',
    },
    {
      src: IMAGES.satelliteObservation,
      caption: 'Multispectral River Basin & Canopy Coverage',
      tag: 'EARTH OBSERVATION / MULTISPECTRAL IMAGERY',
      notes: 'Planetary observation illustrating river systems intersecting dense biomass reserves with 10m grid calibration.',
      aspect: 'lg:col-span-5 aspect-[16/10]',
    },
    {
      src: IMAGES.jodaTerrain,
      caption: 'Undulating Topography of Joda Keonjhar Plateau',
      tag: 'LANDSCAPE CONTEXT / ENVIRONMENTAL MONITORING',
      notes: 'Hilly terrain and plateau formations characterizing the eastern Indian deciduous forest belt.',
      aspect: 'lg:col-span-8 aspect-[16/9]',
    },
    {
      src: IMAGES.forestFoliage,
      caption: 'High-Density Foliage & Crown Morphology',
      tag: 'CANOPY DYNAMICS / TEXTURE DISCRIMINATION',
      notes: 'Detailed crown geometry showing spatial variations crucial for training semantic segmentation models.',
      aspect: 'lg:col-span-4 aspect-[16/9]',
    },
  ];

  return (
    <section className="relative py-24 sm:py-32 bg-[#080F0B] border-t border-[#2B382E]/50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-8 border-b border-[#2B382E]">
          <div className="space-y-3">
            <div className="text-xs font-mono font-medium tracking-[0.2em] text-[#B6F36B] uppercase">
              03 / EARTH FROM ABOVE
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#F4F4EA] leading-[1.1] text-balance">
              A Different Perspective on{' '}
              <span className="italic font-normal text-[#B6F36B]">Our Planet</span>.
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm text-[#A0ABA0] leading-relaxed">
            High-altitude perspectives capture structural patterns invisible from the ground, providing foundational multi-band signals for automated pipeline extraction.
          </p>
        </div>

        {/* Asymmetrical Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {galleryItems.map((item, idx) => (
            <div
              key={idx}
              className={`${item.aspect} group relative rounded-sm overflow-hidden border border-[#2B382E] bg-[#101A13] cursor-pointer`}
              onClick={() => setSelectedImage(item)}
            >
              <img
                src={item.src}
                alt={item.caption}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080F0B]/90 via-[#080F0B]/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              {/* Top Tag */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                <span className="text-[10px] font-mono tracking-wider text-[#F4F4EA] bg-[#080F0B]/85 backdrop-blur-md px-2.5 py-1 border border-[#2B382E]">
                  {item.tag}
                </span>
                <span className="w-7 h-7 rounded-sm bg-[#080F0B]/80 border border-[#2B382E] flex items-center justify-center text-[#A0ABA0] group-hover:text-[#B6F36B] group-hover:border-[#B6F36B]/50 transition-colors">
                  <Maximize2 className="w-3.5 h-3.5" />
                </span>
              </div>

              {/* Bottom Caption */}
              <div className="absolute bottom-4 left-4 right-4 space-y-1">
                <p className="font-serif text-lg text-[#F4F4EA] font-normal leading-snug">
                  {item.caption}
                </p>
                <p className="text-xs text-[#A0ABA0] line-clamp-1">
                  {item.notes}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Disclaimer Note (Honest scientific communication) */}
        <div className="mt-8 flex items-start gap-2.5 p-4 bg-[#101A13] border border-[#2B382E] rounded-sm text-xs text-[#A0ABA0]">
          <Info className="w-4 h-4 text-[#B6F36B] shrink-0 mt-0.5" />
          <p>
            <strong className="text-[#F4F4EA] font-medium font-mono uppercase text-[11px]">Notice:</strong> Imagery displayed represents environmental reference assets and Sentinel-2 observational composites. Illustrative visual plates do not depict verified historical deforestation maps or completed predictive model inferences.
          </p>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#080F0B]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-[#101A13] border border-[#2B382E] rounded-sm overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] max-h-[75vh] w-full bg-[#080F0B]">
              <img
                src={selectedImage.src}
                alt={selectedImage.caption}
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <div className="p-6 border-t border-[#2B382E] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[10px] font-mono tracking-widest text-[#B6F36B] uppercase">
                  {selectedImage.tag}
                </span>
                <h3 className="font-serif text-2xl text-[#F4F4EA] font-normal">
                  {selectedImage.caption}
                </h3>
                <p className="text-xs text-[#A0ABA0] max-w-2xl">
                  {selectedImage.notes}
                </p>
              </div>
              <button
                onClick={() => setSelectedImage(null)}
                className="self-start sm:self-auto px-4 py-2 text-xs font-mono text-[#F4F4EA] bg-[#162119] border border-[#2B382E] hover:border-[#B6F36B] transition-colors rounded-sm"
              >
                Close View ✕
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
