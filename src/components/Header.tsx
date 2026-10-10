import React, { useState } from 'react';
import { ScreenTab } from '../types';

interface HeaderProps {
  activeTab: ScreenTab;
  onTabChange: (tab: ScreenTab) => void;
  onOpenQuote: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onTabChange,
  onOpenQuote
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: {
    id: ScreenTab;
    num: string;
    label: string;
    shortLabel: string;
  }[] = [
    { id: 'overview', num: '01', label: 'Overview', shortLabel: 'Overview' },
    { id: 'solar-systems', num: '02', label: 'Solar Systems', shortLabel: 'Systems' },
    { id: 'storage-and-inverters', num: '03', label: 'Storage & Inverters', shortLabel: 'Storage' },
    {
      id: 'installation-and-engineering',
      num: '04',
      label: 'Installation & Protocol',
      shortLabel: 'Engineering'
    },
    {
      id: 'contact-and-consultation',
      num: '05',
      label: 'Contact & Audit',
      shortLabel: 'Contact'
    }
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#f9f9fb]/95 backdrop-blur-md border-b border-[#e2e2e4] transition-all">
      <div className="h-16 sm:h-20 w-full px-4 sm:px-6 lg:px-8 max-w-[1536px] mx-auto flex items-center justify-between gap-4">
        {/* Brand Group */}
        <div className="flex items-center shrink-0">
          <button
            onClick={() => onTabChange('overview')}
            className="flex flex-col text-left group cursor-pointer focus:outline-none"
          >
            <div className="flex items-center gap-1.5">
              <span className="font-display text-lg sm:text-xl text-[#000000] tracking-tight uppercase font-bold">
                LUXEL SOLAR
              </span>
              <span className="w-2 h-2 rounded-full bg-[#f59e0b] shrink-0"></span>
            </div>
            <span className="font-mono text-[9px] sm:text-[10px] text-[#5a5d68] tracking-widest uppercase">
              Architectural Solar &amp; Storage
            </span>
          </button>
        </div>

        {/* Desktop Navigation Bar - Clean, Spacious, and Proportional */}
        <nav
          aria-label="Main Navigation"
          className="hidden lg:flex items-center justify-center gap-1 xl:gap-2 flex-1 max-w-3xl mx-auto"
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`group px-3 xl:px-4 py-2 rounded-lg text-xs tracking-wider transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-[#000000] text-[#ffffff] font-semibold shadow-xs'
                    : 'text-[#45464b] hover:text-[#000000] hover:bg-[#edeef0]'
                }`}
              >
                <span
                  className={`font-mono text-[10px] transition-colors ${
                    isActive ? 'text-[#f59e0b]' : 'text-[#8c909e] group-hover:text-[#000000]'
                  }`}
                >
                  {item.num}
                </span>
                <span className="hidden xl:inline uppercase font-sans font-medium text-[11px] xl:text-xs">
                  {item.label}
                </span>
                <span className="xl:hidden uppercase font-sans font-medium text-[11px]">
                  {item.shortLabel}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Right CTA Actions - Clean & De-cluttered */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Subtle Phone Helpline Link (Desktop Only) */}
          <a
            href="tel:+919876543210"
            className="hidden 2xl:flex items-center gap-2 px-3 py-1.5 text-[#45464b] hover:text-[#000000] font-mono text-xs transition-colors rounded-md hover:bg-[#edeef0]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse"></span>
            <span>+91 98765 43210</span>
          </a>

          {/* Primary Call to Action Button */}
          <button
            onClick={onOpenQuote}
            className="px-4 sm:px-5 py-2 sm:py-2.5 bg-[#000000] hover:bg-[#1f232e] text-[#ffffff] rounded-lg font-mono text-xs uppercase tracking-wider font-semibold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer active:scale-95"
          >
            <span>Get a Quote</span>
            <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
          </button>

          {/* Mobile Menu Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#000000] hover:bg-[#edeef0] rounded-lg focus:outline-none cursor-pointer flex items-center justify-center transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            <span className="material-symbols-outlined text-2xl">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Dropdown - Well-spaced and clear */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#ffffff] border-b border-[#e2e2e4] px-4 sm:px-6 py-5 shadow-2xl animate-fadeIn space-y-4">
          <div className="space-y-1.5">
            <span className="font-mono text-[10px] text-[#8c909e] uppercase tracking-widest px-3 block mb-1">
              Select Screen
            </span>
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onTabChange(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left py-3 px-3.5 rounded-lg transition-all flex items-center justify-between cursor-pointer ${
                    isActive
                      ? 'bg-[#000000] text-[#ffffff] font-semibold shadow-xs'
                      : 'text-[#1a1c1d] hover:bg-[#f3f3f5]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`font-mono text-xs font-bold ${
                        isActive ? 'text-[#f59e0b]' : 'text-[#8c909e]'
                      }`}
                    >
                      {item.num}
                    </span>
                    <span className="font-sans text-sm font-medium">{item.label}</span>
                  </div>
                  {isActive && (
                    <span className="material-symbols-outlined text-base text-[#f59e0b]">
                      check
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Drawer Actions */}
          <div className="pt-3 border-t border-[#edeef0] space-y-2.5">
            <button
              onClick={() => {
                onOpenQuote();
                setMobileMenuOpen(false);
              }}
              className="w-full py-3 bg-[#000000] text-[#ffffff] font-mono text-xs uppercase tracking-wider rounded-lg font-semibold flex items-center justify-center gap-2 shadow-sm cursor-pointer"
            >
              <span className="material-symbols-outlined text-base">request_quote</span>
              <span>Book Free Rooftop Survey</span>
            </button>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <a
                href="tel:+919876543210"
                className="py-2.5 px-3 bg-[#f9f9fb] hover:bg-[#f0f0f3] border border-[#e2e2e4] rounded-lg font-mono text-xs text-[#000000] font-medium flex items-center justify-center gap-1.5 text-center transition-colors"
              >
                <span className="material-symbols-outlined text-[16px] text-[#805600]">call</span>
                <span>Call Hotline</span>
              </a>
              <a
                href="https://wa.me/919876543210?text=Hello%20LUXEL%20Solar!%20I%20am%20interested%20in%20a%20solar%20consultation."
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 bg-[#f9f9fb] hover:bg-[#f0f0f3] border border-[#e2e2e4] rounded-lg font-mono text-xs text-[#005236] font-medium flex items-center justify-center gap-1.5 text-center transition-colors"
              >
                <span className="material-symbols-outlined text-[16px] text-[#10b981]">chat</span>
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
