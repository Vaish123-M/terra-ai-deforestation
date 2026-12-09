import React from 'react';
import { Database, Filter, Cpu, TrendingDown, ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteContent';

export const Objectives: React.FC = () => {
  const icons = [Database, Filter, Cpu, TrendingDown];

  return (
    <section id="objectives" className="relative py-24 sm:py-32 bg-[#101A13] border-t border-[#2B382E]/60">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-8 border-b border-[#2B382E]">
          <div className="space-y-3">
            <div className="text-xs font-mono font-medium tracking-[0.2em] text-[#B6F36B] uppercase">
              02 / RESEARCH OBJECTIVES
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#F4F4EA] leading-[1.1] text-balance">
              Turning Satellite Data into{' '}
              <span className="italic font-normal text-[#B6F36B]">Environmental</span>{' '}
              Insight.
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm text-[#A0ABA0] leading-relaxed">
            Four core scientific milestones defining the exploration of automated deforestation mapping across the Joda study region.
          </p>
        </div>

        {/* 4 Premium Dark Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SITE_CONFIG.objectives.map((obj, idx) => {
            const Icon = icons[idx] || Cpu;
            return (
              <div
                key={obj.id}
                className="group relative bg-[#162119] border border-[#2B382E] hover:border-[#B6F36B]/60 p-7 rounded-sm flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(8,15,11,0.8)]"
              >
                {/* Subtle top indicator */}
                <div className="flex items-center justify-between mb-8">
                  <span className="text-3xl sm:text-4xl font-serif text-[#A0ABA0]/40 group-hover:text-[#B6F36B] transition-colors">
                    {obj.number}
                  </span>
                  <div className="w-10 h-10 rounded-sm bg-[#101A13] border border-[#2B382E] group-hover:border-[#B6F36B]/40 flex items-center justify-center text-[#A0ABA0] group-hover:text-[#B6F36B] transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-3 mb-6">
                  <h3 className="font-serif text-xl sm:text-2xl font-normal text-[#F4F4EA] group-hover:text-[#F4F4EA] transition-colors">
                    {obj.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#A0ABA0] leading-relaxed">
                    {obj.description}
                  </p>
                </div>

                {/* Technical Focus Area Footer */}
                <div className="pt-4 border-t border-[#2B382E]/60 text-[11px] font-mono text-[#A0ABA0]/80 group-hover:text-[#B6F36B] transition-colors flex items-center justify-between">
                  <span>{obj.focusArea}</span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0 ml-1" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
