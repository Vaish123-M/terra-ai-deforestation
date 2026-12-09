import React from 'react';
import { User, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteContent';

export const Team: React.FC = () => {
  return (
    <section id="team" className="relative py-24 sm:py-32 bg-[#101A13] border-t border-[#2B382E]/60">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 pb-8 border-b border-[#2B382E]">
          <div className="space-y-3">
            <div className="text-xs font-mono font-medium tracking-[0.2em] text-[#B6F36B] uppercase">
              07 / OUR TEAM
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#F4F4EA] leading-[1.1] text-balance">
              The Minds Behind the{' '}
              <span className="italic font-normal text-[#B6F36B]">Mission</span>.
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm text-[#A0ABA0] leading-relaxed">
            Collaborative collegiate research group driving satellite ingestion, algorithmic segmentation, and geospatial analysis.
          </p>
        </div>

        {/* 5 Team Member Cards (Grid designed for 5 members: 3 on top, 2 on bottom centered, or responsive) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SITE_CONFIG.team.slice(0, 3).map((member) => (
            <div
              key={member.id}
              className="group bg-[#162119] border border-[#2B382E] hover:border-[#B6F36B]/60 p-6 sm:p-7 rounded-sm flex flex-col justify-between transition-all duration-300 hover:-translate-y-1"
            >
              <div>
                {/* Abstract Green Monogram Avatar (Per Brief: Dark forest-green background, elegant initials, botanical/geometric accents) */}
                <div className="relative w-full aspect-[4/3] rounded-sm bg-gradient-to-br from-[#183B28] to-[#080F0B] border border-[#2B382E] group-hover:border-[#B6F36B]/40 mb-6 flex flex-col items-center justify-center overflow-hidden transition-colors">
                  {/* Subtle geometric grid background */}
                  <div className="absolute inset-0 bg-grid-pattern opacity-40" />

                  {/* Botanical / Geometric Rings */}
                  <div className="absolute w-28 h-28 rounded-full border border-[#B6F36B]/15 group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute w-40 h-40 rounded-full border border-[#2B382E]/50" />

                  {/* Monogram initials */}
                  <span className="relative z-10 font-serif text-5xl font-light text-[#F4F4EA] tracking-widest group-hover:text-[#B6F36B] transition-colors">
                    {member.initials}
                  </span>

                  <span className="absolute bottom-2.5 right-3 text-[10px] font-mono tracking-widest text-[#A0ABA0]/60">
                    RESEARCHER
                  </span>
                </div>

                {/* Member Info */}
                <h3 className="font-serif text-2xl font-normal text-[#F4F4EA] mb-1">
                  {member.name}
                </h3>
                <div className="text-xs font-mono text-[#B6F36B] tracking-wide mb-3">
                  {member.role}
                </div>
                <p className="text-xs text-[#A0ABA0] leading-relaxed">
                  {member.bio}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#2B382E]/50 text-[11px] font-mono text-[#A0ABA0]/70 flex items-center justify-between">
                <span>COLLEGE RESEARCH TEAM</span>
                <span className="text-[#B6F36B]">EDITABLE PROFILE</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom 2 Team Members Centered */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 max-w-4xl mx-auto gap-6 mt-6">
          {SITE_CONFIG.team.slice(3, 5).map((member) => (
            <div
              key={member.id}
              className="group bg-[#162119] border border-[#2B382E] hover:border-[#B6F36B]/60 p-6 sm:p-7 rounded-sm flex flex-col justify-between transition-all duration-300 hover:-translate-y-1"
            >
              <div>
                {/* Abstract Green Monogram Avatar */}
                <div className="relative w-full aspect-[4/3] rounded-sm bg-gradient-to-br from-[#183B28] to-[#080F0B] border border-[#2B382E] group-hover:border-[#B6F36B]/40 mb-6 flex flex-col items-center justify-center overflow-hidden transition-colors">
                  <div className="absolute inset-0 bg-grid-pattern opacity-40" />
                  <div className="absolute w-28 h-28 rounded-full border border-[#B6F36B]/15 group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute w-40 h-40 rounded-full border border-[#2B382E]/50" />

                  <span className="relative z-10 font-serif text-5xl font-light text-[#F4F4EA] tracking-widest group-hover:text-[#B6F36B] transition-colors">
                    {member.initials}
                  </span>

                  <span className="absolute bottom-2.5 right-3 text-[10px] font-mono tracking-widest text-[#A0ABA0]/60">
                    RESEARCHER
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-normal text-[#F4F4EA] mb-1">
                  {member.name}
                </h3>
                <div className="text-xs font-mono text-[#B6F36B] tracking-wide mb-3">
                  {member.role}
                </div>
                <p className="text-xs text-[#A0ABA0] leading-relaxed">
                  {member.bio}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#2B382E]/50 text-[11px] font-mono text-[#A0ABA0]/70 flex items-center justify-between">
                <span>COLLEGE RESEARCH TEAM</span>
                <span className="text-[#B6F36B]">EDITABLE PROFILE</span>
              </div>
            </div>
          ))}
        </div>

        {/* Instructions banner for team customization */}
        <div className="mt-12 text-center text-xs font-mono text-[#A0ABA0]/70">
          Tip: You can edit all team member names, roles, bios, and portraits directly in <code className="text-[#B6F36B]">src/data/siteContent.ts</code>.
        </div>
      </div>
    </section>
  );
};
