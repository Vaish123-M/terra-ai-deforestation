import React from 'react';
import { Globe, Satellite, Terminal, Cpu, Compass, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteContent';

export const Technologies: React.FC = () => {
  const techIcons = [Globe, Satellite, Terminal, Cpu, Compass];

  return (
    <section id="technologies" className="relative py-24 sm:py-32 bg-[#101A13] border-t border-[#2B382E]/60">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-8 border-b border-[#2B382E]">
          <div className="space-y-3">
            <div className="text-xs font-mono font-medium tracking-[0.2em] text-[#B6F36B] uppercase">
              05 / TECHNOLOGY STACK
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#F4F4EA] leading-[1.1] text-balance">
              The Technology Behind the{' '}
              <span className="italic font-normal text-[#B6F36B]">Research</span>.
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm text-[#A0ABA0] leading-relaxed">
            Open-source and orbital remote sensing tools powering cloud-scale extraction, radiometric processing, and neural network training.
          </p>
        </div>

        {/* 5 Technology Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SITE_CONFIG.technologies.map((tech, idx) => {
            const Icon = techIcons[idx] || Cpu;
            return (
              <div
                key={tech.name}
                className="group relative bg-[#162119] border border-[#2B382E] hover:border-[#B6F36B]/60 p-7 rounded-sm flex flex-col justify-between transition-all duration-300 hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-[11px] font-mono text-[#B6F36B] tracking-wider uppercase">
                      {tech.category}
                    </span>
                    <div className="w-9 h-9 rounded-sm bg-[#101A13] border border-[#2B382E] group-hover:border-[#B6F36B]/40 flex items-center justify-center text-[#A0ABA0] group-hover:text-[#B6F36B] transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="font-serif text-2xl font-normal text-[#F4F4EA] mb-3">
                    {tech.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#A0ABA0] leading-relaxed mb-4">
                    {tech.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#2B382E]/50 text-[11px] font-mono text-[#A0ABA0] group-hover:text-[#F4F4EA] transition-colors">
                  <span className="text-[#B6F36B]">Role:</span> {tech.roleInProject}
                </div>
              </div>
            );
          })}

          {/* Complementary Architecture Overview Card */}
          <div className="bg-[#080F0B] border border-[#2B382E] p-7 rounded-sm flex flex-col justify-between">
            <div>
              <div className="text-[11px] font-mono text-[#B6F36B] uppercase tracking-wider mb-6">
                ARCHITECTURAL PHILOSOPHY
              </div>
              <h3 className="font-serif text-2xl font-normal text-[#F4F4EA] mb-3">
                Reproducible Pipeline
              </h3>
              <p className="text-xs sm:text-sm text-[#A0ABA0] leading-relaxed">
                Prioritizing standardized array manipulation and open spatial standards (GeoTIFF, COG, STAC) to ensure reproducible scientific workflows.
              </p>
            </div>
            <div className="pt-4 border-t border-[#2B382E]/50 text-[11px] font-mono text-[#A0ABA0]">
              STAC METADATA // CLOUD-OPTIMIZED GEOTIFFS
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
