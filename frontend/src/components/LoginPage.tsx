import React, { useState } from 'react';
import {
  Shield,
  Trees,
  Microscope,
  ArrowRight,
  Sparkles,
  ArrowLeft,
  Loader2,
  AlertTriangle,
} from 'lucide-react';
import {
  demoLogin,
  loginUser,
  signupUser,
  UserRole,
  AuthResponse,
} from '../services/api';

export type { UserRole };

export interface UserSession {
  name: string;
  email: string;
  role: UserRole;
  organization?: string;
  access_token: string;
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
    id: 'NGO Analyst',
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

function toSession(auth: AuthResponse): UserSession {
  return {
    name: auth.user.full_name,
    email: auth.user.email,
    role: auth.user.role,
    organization: auth.user.organization,
    access_token: auth.access_token,
  };
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin, onBack }) => {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [selectedRole, setSelectedRole] = useState<UserRole>('Forest Officer');
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!email.trim() || !password) {
      setErrorMsg('Please enter both email and password.');
      return;
    }
    setLoading(true);
    try {
      const auth =
        mode === 'login'
          ? await loginUser(email.trim(), password)
          : await signupUser({
              email: email.trim(),
              password,
              full_name: name.trim() || `${selectedRole} User`,
              organization: organization.trim() || 'Terra AI Field Unit',
              role: selectedRole,
            });
      onLogin(toSession(auth));
    } catch (err: any) {
      setErrorMsg(err?.message || 'Authentication failed. Check backend connection.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setErrorMsg(null);
    setLoading(true);
    try {
      const auth = await demoLogin(selectedRole);
      onLogin(toSession(auth));
    } catch (err: any) {
      setErrorMsg(err?.message || 'Demo login failed. Make sure the FastAPI backend is running.');
    } finally {
      setLoading(false);
    }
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
            disabled={loading}
            onClick={handleDemoLogin}
            className="w-full mt-6 py-3 px-4 bg-[#B6F36B] hover:bg-[#D1FF99] disabled:opacity-60 text-[#080F0B] font-semibold text-sm rounded-sm flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(182,243,107,0.2)]"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
            <span>1-Click Demo Login ({selectedRole})</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <div className="relative my-6 flex items-center">
            <div className="flex-grow border-t border-[#2B382E]" />
            <span className="px-3 text-[11px] font-mono uppercase tracking-widest text-[#6B7A6E]">
              Or {mode === 'login' ? 'Sign In' : 'Create Account'}
            </span>
            <div className="flex-grow border-t border-[#2B382E]" />
          </div>

          <div className="flex gap-2 mb-4">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setErrorMsg(null);
              }}
              className={`flex-1 py-1.5 text-xs font-mono rounded-sm border transition-colors ${
                mode === 'login'
                  ? 'bg-[#183B28]/70 border-[#B6F36B] text-[#B6F36B]'
                  : 'bg-[#080F0B]/60 border-[#2B382E] text-[#A0ABA0]'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('signup');
                setErrorMsg(null);
              }}
              className={`flex-1 py-1.5 text-xs font-mono rounded-sm border transition-colors ${
                mode === 'signup'
                  ? 'bg-[#183B28]/70 border-[#B6F36B] text-[#B6F36B]'
                  : 'bg-[#080F0B]/60 border-[#2B382E] text-[#A0ABA0]'
              }`}
            >
              Sign Up
            </button>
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

            {mode === 'signup' && (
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
                    Organization
                  </label>
                  <input
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="e.g. Odisha Forest Dept"
                    className="w-full px-3 py-2 bg-[#080F0B] border border-[#2B382E] focus:border-[#B6F36B] rounded-sm text-sm text-[#F4F4EA] outline-none"
                  />
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div>
                <label className="block text-xs font-mono text-[#A0ABA0] mb-1">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="officer@terra.ai"
                  className="w-full px-3 py-2 bg-[#080F0B] border border-[#2B382E] focus:border-[#B6F36B] rounded-sm text-sm text-[#F4F4EA] outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-[#A0ABA0] mb-1">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="demo123"
                  className="w-full px-3 py-2 bg-[#080F0B] border border-[#2B382E] focus:border-[#B6F36B] rounded-sm text-sm text-[#F4F4EA] outline-none"
                />
              </div>
            </div>

            {mode === 'login' && (
              <p className="text-[11px] font-mono text-[#6B7A6E]">
                Demo credentials: <span className="text-[#A0ABA0]">officer@terra.ai</span> /{' '}
                <span className="text-[#A0ABA0]">demo123</span>
              </p>
            )}

            {errorMsg && (
              <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-sm text-xs text-red-300 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 bg-[#183B28] hover:bg-[#214F36] disabled:opacity-60 border border-[#B6F36B]/40 text-[#F4F4EA] font-medium text-sm rounded-sm transition-colors"
            >
              {loading
                ? 'Authenticating...'
                : mode === 'login'
                ? 'Sign In'
                : `Create Account (${selectedRole})`}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
