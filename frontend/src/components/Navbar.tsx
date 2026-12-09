import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteContent';

interface NavbarProps {
  onOpenDownload?: () => void;
  onLaunchApp?: () => void;
  onNavigate?: (target: 'login' | 'dashboard' | 'history') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenDownload, onLaunchApp, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Objectives', href: '#objectives' },
    { label: 'Methodology', href: '#methodology' },
    { label: 'Study Area', href: '#study-area' },
    { label: 'Technologies', href: '#technologies' },
    { label: 'Status', href: '#status' },
    { label: 'Team', href: '#team' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#080F0B]/85 backdrop-blur-md border-b border-[#2B382E]/80 shadow-2xl py-3.5'
          : 'bg-transparent py-5 border-b border-[#2B382E]/30'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark (Reference contract: 1 element, single-line) */}
        <a
          href="#"
          className="flex items-center gap-2.5 text-lg font-semibold tracking-wider text-[#F4F4EA] whitespace-nowrap shrink-0 group transition-colors"
        >
          <span className="w-6 h-6 rounded border border-[#B6F36B]/60 bg-[#183B28]/50 flex items-center justify-center text-[11px] font-mono font-bold text-[#B6F36B] group-hover:border-[#B6F36B] transition-colors">
            T
          </span>
          <span className="font-serif tracking-widest text-[#F4F4EA] group-hover:text-[#B6F36B] transition-colors">
            {SITE_CONFIG.brand.name}
          </span>
        </a>

        {/* Zone 2: Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 text-[13px] font-medium tracking-wide text-[#A0ABA0]">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="whitespace-nowrap shrink-0 hover:text-[#B6F36B] transition-colors py-1 relative group"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#B6F36B] transition-all duration-200 group-hover:w-full" />
            </a>
          ))}
          <button
            type="button"
            onClick={() => onNavigate?.('dashboard')}
            className="whitespace-nowrap shrink-0 text-[#B6F36B] hover:text-[#D1FF99] transition-colors py-1 cursor-pointer"
          >
            Dashboard
          </button>
          <button
            type="button"
            onClick={() => onNavigate?.('history')}
            className="whitespace-nowrap shrink-0 text-[#F4F4EA] hover:text-[#B6F36B] transition-colors py-1 cursor-pointer"
          >
            Saved Reports
          </button>
        </nav>

        {/* Zone 3: Primary Action & Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => onLaunchApp?.()}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold tracking-wider text-[#080F0B] bg-[#B6F36B] hover:bg-[#D1FF99] rounded-sm transition-all duration-200 shadow-sm hover:shadow-[0_0_15px_rgba(182,243,107,0.3)] whitespace-nowrap shrink-0"
          >
            <span>Launch App</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          {onOpenDownload && (
            <button
              onClick={onOpenDownload}
              className="hidden md:inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-[#A0ABA0] hover:text-[#F4F4EA] border border-[#2B382E] hover:border-[#B6F36B]/50 rounded-sm transition-colors whitespace-nowrap shrink-0"
              title="Download source code for self-hosting"
            >
              <span>Code</span>
              <span className="text-[10px] text-[#B6F36B] font-mono">.ZIP</span>
            </button>
          )}

          {/* Mobile hamburger button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#A0ABA0] hover:text-[#F4F4EA] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B6F36B]"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-[#B6F36B]" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#080F0B]/98 border-b border-[#2B382E] px-6 py-6 space-y-4">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm font-medium text-[#A0ABA0] hover:text-[#B6F36B] py-2 transition-colors border-b border-[#2B382E]/30"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="pt-2 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate?.('dashboard');
              }}
              className="inline-flex items-center justify-center gap-2 w-full py-2.5 text-xs font-semibold text-[#080F0B] bg-[#B6F36B] hover:bg-[#D1FF99] rounded-sm transition-colors"
            >
              <span>Prediction Dashboard</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigate?.('login');
                }}
                className="inline-flex items-center justify-center gap-1.5 py-2 text-xs font-medium text-[#F4F4EA] bg-[#183B28]/60 border border-[#B6F36B]/40 rounded-sm"
              >
                Login / Demo
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigate?.('history');
                }}
                className="inline-flex items-center justify-center gap-1.5 py-2 text-xs font-medium text-[#F4F4EA] bg-[#0F1B14] border border-[#2B382E] rounded-sm"
              >
                Saved Reports
              </button>
            </div>
            {onOpenDownload && (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenDownload();
                }}
                className="inline-flex items-center justify-center gap-2 w-full py-2 text-xs font-medium text-[#A0ABA0] hover:text-[#F4F4EA] border border-[#2B382E] rounded-sm"
              >
                Download Source Code (.ZIP)
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
