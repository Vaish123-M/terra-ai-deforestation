import React, { useState } from 'react';
import { Satellite, SlidersHorizontal, BrainCircuit, BarChart3, Map, CheckCircle2 } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteContent';

export const Workflow: React.FC = () => {
  const [activeStageIndex, setActiveStageIndex] = useState(0);

  const stageIcons = [Satellite, SlidersHorizontal, BrainCircuit, BarChart3, Map];

  return (
    <section id="methodology" className="relative py-24 sm:py-32 bg-[#101A13] border-t border-[#2B382E]/60">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-8 border-b border-[#2B382E]">
          <div className="space-y-3">
            <div className="text-xs font-mono font-medium tracking-[0.2em] text-[#B6F36B] uppercase">
              04 / THE METHODOLOGY
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#F4F4EA] leading-[1.1] text-balance">
              From Orbit to{' '}
              <span className="italic font-normal text-[#B6F36B]">Insight</span>.
            </h2>
          </div>
          <div className="space-y-1 text-right md:text-left">
            <span className="text-[11px] font-mono text-[#B6F36B] uppercase tracking-wider block">
              RESEARCH WORKFLOW PIPELINE
            </span>
            <p className="text-xs text-[#A0ABA0]">
              Development and validation currently in progress.
            </p>
          </div>
        </div>

        {/* Desktop Connected 5-Stage Diagram (Horizontal) */}
        <div className="hidden lg:block mb-12">
          <div className="relative">
            {/* Connecting Horizontal Line */}
            <div className="absolute top-1/2 left-0 right-0 h-[1.5px] bg-[#2B382E] -translate-y-1/2 z-0" />

            <div className="relative z-10 grid grid-cols-5 gap-4">
              {SITE_CONFIG.workflow.map((stage, idx) => {
                const Icon = stageIcons[idx] || Satellite;
                const isSelected = activeStageIndex === idx;

                return (
                  <button
                    key={stage.step}
                    onClick={() => setActiveStageIndex(idx)}
                    className={`text-left p-5 rounded-sm border transition-all duration-300 cursor-pointer flex flex-col justify-between h-[230px] ${
                      isSelected
                        ? 'bg-[#183B28] border-[#B6F36B] shadow-[0_8px_30px_rgba(24,59,40,0.6)] translate-y-[-4px]'
                        : 'bg-[#162119] border-[#2B382E] hover:border-[#B6F36B]/50'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span
                          className={`text-2xl font-serif font-light ${
                            isSelected ? 'text-[#B6F36B]' : 'text-[#A0ABA0]'
                          }`}
                        >
                          {stage.step}
                        </span>
                        <div
                          className={`w-9 h-9 rounded-sm flex items-center justify-center transition-colors ${
                            isSelected
                              ? 'bg-[#080F0B] text-[#B6F36B] border border-[#B6F36B]/40'
                              : 'bg-[#101A13] text-[#A0ABA0] border border-[#2B382E]'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                      </div>

                      <h3 className="font-serif text-lg font-normal text-[#F4F4EA] leading-snug mb-2">
                        {stage.title}
                      </h3>
                    </div>

                    <div>
                      <p className="text-xs text-[#A0ABA0] line-clamp-3">
                        {stage.description}
                      </p>
                      <div className="mt-3 pt-2 border-t border-[#2B382E]/50 text-[10px] font-mono text-[#B6F36B]">
                        {isSelected ? '● Active View' : 'Click to inspect details'}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile / Tablet Vertical Timeline */}
        <div className="lg:hidden space-y-4 mb-12">
          {SITE_CONFIG.workflow.map((stage, idx) => {
            const Icon = stageIcons[idx] || Satellite;
            const isSelected = activeStageIndex === idx;

            return (
              <div
                key={stage.step}
                onClick={() => setActiveStageIndex(idx)}
                className={`p-5 rounded-sm border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#183B28] border-[#B6F36B]'
                    : 'bg-[#162119] border-[#2B382E]'
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div
                    className={`w-8 h-8 rounded-sm flex items-center justify-center ${
                      isSelected ? 'bg-[#080F0B] text-[#B6F36B]' : 'bg-[#101A13] text-[#A0ABA0]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-[#B6F36B]">{stage.step}</span>
                    <h3 className="font-serif text-lg text-[#F4F4EA]">{stage.title}</h3>
                  </div>
                </div>
                <p className="text-xs text-[#A0ABA0] mt-1 pl-11">{stage.description}</p>
              </div>
            );
          })}
        </div>

        {/* Active Stage Technical Focus Panel */}
        {(() => {
          const current = SITE_CONFIG.workflow[activeStageIndex];
          const CurrentIcon = stageIcons[activeStageIndex];

          return (
            <div className="p-6 sm:p-8 bg-[#080F0B] border border-[#2B382E] rounded-sm">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#2B382E]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-sm bg-[#162119] border border-[#B6F36B]/40 flex items-center justify-center text-[#B6F36B]">
                    <CurrentIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-[#B6F36B] uppercase tracking-wider">
                      STAGE {current.step} SPECIFICATION
                    </span>
                    <h4 className="font-serif text-2xl text-[#F4F4EA] font-normal">
                      {current.title}
                    </h4>
                  </div>
                </div>
                <div className="text-[11px] font-mono text-[#A0ABA0] bg-[#162119] px-3 py-1.5 border border-[#2B382E] rounded-sm self-start md:self-auto">
                  {current.satelliteBand || 'Pipeline Component'}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
                {current.technicalDetails.map((detail, dIdx) => (
                  <div
                    key={dIdx}
                    className="p-4 bg-[#101A13] border border-[#2B382E] rounded-sm space-y-2"
                  >
                    <div className="flex items-center gap-2 text-xs font-mono text-[#B6F36B]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Component 0{dIdx + 1}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#F4F4EA] leading-relaxed">
                      {detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          );
        })()}
      </div>
    </section>
  );
};
