import React, { useState } from 'react';
import { Shield, Trees, Microscope, ArrowRight, Sparkles, ArrowLeft } from 'lucide-react';

export type UserRole = 'Forest Officer' | 'NGO' | 'Researcher';

export interface UserSession {
  name: string;
  email: string;
  role: UserRole;
}

interface LoginPageProps {
  onLogin: (user: UserSession) => void;
  onBack: () => void;
}

const ROLES: { id: UserRole; label: string; desc: string; icon: React.ReactNode }[] = [
  {
    id: 'Forest Officer',
    label: 'Forest Officer',
    desc: 'Field enforcement, mining belt alerts & official reports',
    icon: <Shield className="w-5 h-5" />,
  },
  {
    id: 'NGO',
    label: 'NGO / Conservationist',
    desc: 'Community monitoring, canopy loss tracking & advocacy',
    icon: <Trees className="w-5 h-5" />,
  },
  {
    id: 'Researcher',
    label: 'Researcher',
    desc: 'Bi-temporal U-Net telemetry, threshold tuning & CSV export',
    icon: <Microscope className="w-5 h-5" />,
  },
];

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin, onBack }) => {
  const [selectedRole, setSelectedRole] = useState<UserRole>('Forest Officer');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin({
      name: name.trim() || `${selectedRole} User`,
      email: email.trim() || `${selectedRole.toLowerCase().replace(/\s+/g, '.')}@terra-ai.org`,
      role: selectedRole,
    });
  };

  const handleDemoLogin = () => {
    onLogin({
      name: 'Demo Officer (Joda Division)',
      email: 'demo@terra-ai.org',
      role: selectedRole,
    });
  };

  return (
    <div className="min-h-screen bg-[#080F0B] text-[#F4F4EA] flex flex-col justify-center items-center px-4 py-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(182,243,107,0.08),transparent_45%)] pointer-events-none" />

      <div className="w-full max-w-lg relative z-10">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-mono text-[#A0ABA0] hover:text-[#B6F36B] mb-6 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Overview
        </button>

        <div className="bg-[#0F1B14] border border-[#2B382E] rounded-sm p-8 shadow-2xl">
          <div className="flex items-center gap-2.5 mb-2">
            <span className="w-6 h-6 rounded border border-[#B6F36B]/60 bg-[#183B28]/50 flex items-center justify-center text-[11px] font-mono font-bold text-[#B6F36B]">
              T
            </span>
            <span className="font-serif tracking-widest text-lg text-[#F4F4EA]">
              TERRA / AI
            </span>
          </div>
          <h1 className="text-2xl font-serif font-medium text-[#F4F4EA] mt-4">
            Access Analysis Platform
          </h1>
          <p className="text-sm text-[#A0ABA0] mt-1">
            Select your operational role or launch with 1-click Demo Access.
          </p>

          {/* 1-Click Demo Login */}
          <button
            type="button"
            onClick={handleDemoLogin}
            className="w-full mt-6 py-3 px-4 bg-[#B6F36B] hover:bg-[#D1FF99] text-[#080F0B] font-semibold text-sm rounded-sm flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(182,243,107,0.2)]"
          >
            <Sparkles className="w-4 h-4" />
            <span>1-Click Demo Login ({selectedRole})</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <div className="relative my-6 flex items-center">
            <div className="flex-grow border-t border-[#2B382E]" />
            <span className="px-3 text-[11px] font-mono uppercase tracking-widest text-[#6B7A6E]">
              Or Sign In With Role
            </span>
            <div className="flex-grow border-t border-[#2B382E]" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#A0ABA0] mb-2">
                Select Role
              </label>
              <div className="grid grid-cols-1 gap-2.5">
                {ROLES.map((role) => {
                  const active = selectedRole === role.id;
                  return (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => setSelectedRole(role.id)}
                      className={`text-left p-3 rounded-sm border transition-all flex items-start gap-3 ${
                        active
                          ? 'bg-[#183B28]/60 border-[#B6F36B] text-[#F4F4EA]'
                          : 'bg-[#080F0B]/60 border-[#2B382E] text-[#A0ABA0] hover:border-[#4A5D4E]'
                      }`}
                    >
                      <div className={`mt-0.5 ${active ? 'text-[#B6F36B]' : 'text-[#6B7A6E]'}`}>
                        {role.icon}
                      </div>
                      <div>
                        <div className="text-sm font-medium">{role.label}</div>
                        <div className="text-xs text-[#8A998C] mt-0.5">{role.desc}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div>
                <label className="block text-xs font-mono text-[#A0ABA0] mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Dr. A. Verma"
                  className="w-full px-3 py-2 bg-[#080F0B] border border-[#2B382E] focus:border-[#B6F36B] rounded-sm text-sm text-[#F4F4EA] outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-[#A0ABA0] mb-1">
                  Email / ID
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="officer@forest.gov.in"
                  className="w-full px-3 py-2 bg-[#080F0B] border border-[#2B382E] focus:border-[#B6F36B] rounded-sm text-sm text-[#F4F4EA] outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 bg-[#183B28] hover:bg-[#214F36] border border-[#B6F36B]/40 text-[#F4F4EA] font-medium text-sm rounded-sm transition-colors"
            >
              Continue as {selectedRole}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
