import React, { useState } from 'react';
import { Menu, X, Phone, MessageSquare, ArrowRight } from 'lucide-react';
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
    <>
      <header className="fixed top-0 inset-x-0 z-50 bg-[#ffffff]/95 backdrop-blur-md border-b border-[#e2e2e4] transition-all">
        <div className="h-16 sm:h-20 w-full px-3.5 sm:px-6 lg:px-8 max-w-[1536px] mx-auto flex items-center justify-between gap-2 sm:gap-4">
          {/* Brand Group */}
          <div className="flex items-center shrink-0 min-w-0">
            <button
              onClick={() => {
                onTabChange('overview');
                setMobileMenuOpen(false);
              }}
              className="flex flex-col text-left group cursor-pointer focus:outline-none"
            >
              <div className="flex items-center gap-1.5">
                <span className="font-display text-base sm:text-xl text-[#000000] tracking-tight uppercase font-bold whitespace-nowrap">
                  LUXEL SOLAR
                </span>
                <span className="w-2 h-2 rounded-full bg-[#f59e0b] shrink-0"></span>
              </div>
              <span className="font-mono text-[8.5px] sm:text-[10px] text-[#5a5d68] tracking-wider uppercase truncate max-w-[150px] sm:max-w-none">
                Architectural Solar &amp; Storage
              </span>
            </button>
          </div>

          {/* Desktop Navigation Bar */}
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

          {/* Right CTA Actions */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            {/* Phone Helpline Link (Desktop Only) */}
            <a
              href="tel:+919876543210"
              className="hidden 2xl:flex items-center gap-2 px-3 py-1.5 text-[#45464b] hover:text-[#000000] font-mono text-xs transition-colors rounded-md hover:bg-[#edeef0]"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse"></span>
              <span>+91 98765 43210</span>
            </a>

            {/* Primary Quote Button */}
            <button
              onClick={() => {
                onOpenQuote();
                setMobileMenuOpen(false);
              }}
              className="px-2.5 sm:px-5 py-2 sm:py-2.5 bg-[#000000] hover:bg-[#1f232e] text-[#ffffff] rounded-lg font-mono text-[10.5px] sm:text-xs uppercase tracking-wider font-semibold flex items-center gap-1 sm:gap-1.5 shadow-sm transition-all cursor-pointer active:scale-95 whitespace-nowrap"
            >
              <span className="hidden xs:inline">Get a Quote</span>
              <span className="xs:hidden">Quote</span>
              <ArrowRight className="w-3.5 h-3.5 text-white shrink-0" />
            </button>

            {/* Mobile Menu Toggle Button - 100% High Contrast on iPhones (44px touch target) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden w-11 h-11 rounded-xl flex items-center justify-center transition-all cursor-pointer shrink-0 shadow-sm ${
                mobileMenuOpen
                  ? 'bg-[#000000] text-[#ffffff] border-2 border-[#f59e0b] ring-2 ring-[#f59e0b]/30'
                  : 'bg-[#12141a] hover:bg-[#000000] active:scale-95 text-[#ffffff] border-2 border-[#2c303c]'
              }`}
              aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-[#f59e0b]" strokeWidth={2.5} />
              ) : (
                <Menu className="w-6 h-6 text-white" strokeWidth={2.5} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#ffffff] border-b-2 border-[#e2e2e4] px-4 sm:px-6 pt-2 pb-6 shadow-xl animate-fadeIn space-y-4 max-h-[calc(100dvh-4.5rem)] overflow-y-auto">
            {/* iOS Pull / Drag Handle at Top */}
            <div
              className="flex justify-center pt-1 pb-1 cursor-pointer"
              onClick={() => setMobileMenuOpen(false)}
              role="button"
              tabIndex={0}
              aria-label="Tap to close menu"
            >
              <div className="w-16 h-1.5 rounded-full bg-[#cbd5e1] hover:bg-[#94a3b8] transition-colors" />
            </div>

            {/* Prominent Header inside Drawer with Bold, High-Contrast Close Handle */}
            <div className="flex items-center justify-between pb-3 border-b border-[#edeef0]">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#f59e0b]" />
                <span className="font-display font-bold text-xs uppercase text-[#000000] tracking-wider">
                  Menu Navigation
                </span>
              </div>
              {/* Ultra-Visible High-Contrast Close Button */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#000000] hover:bg-[#1f232e] active:scale-95 text-[#ffffff] text-xs font-mono font-bold tracking-wider transition-all cursor-pointer shadow-sm border border-[#374151]"
                aria-label="Close navigation menu"
              >
                <span>CLOSE</span>
                <X className="w-4 h-4 text-[#f59e0b]" strokeWidth={3} />
              </button>
            </div>

            {/* Screen Navigation Options */}
            <div className="space-y-1.5">
              {navItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onTabChange(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full text-left py-3.5 px-3.5 rounded-xl transition-all flex items-center justify-between cursor-pointer ${
                      isActive
                        ? 'bg-[#000000] text-[#ffffff] font-semibold shadow-xs'
                        : 'text-[#1a1c1d] hover:bg-[#f3f3f5] active:bg-[#e5e7eb]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-mono text-xs font-bold ${
                          isActive ? 'text-[#f59e0b]' : 'text-[#8c909e]'
                        }`}
                      >
                        {item.num}
                      </span>
                      <span className="font-sans text-sm font-medium">{item.label}</span>
                    </div>
                    {isActive ? (
                      <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b] shadow-xs" />
                    ) : (
                      <ArrowRight className="w-4 h-4 text-[#9ca3af]" />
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
                className="w-full py-3.5 bg-[#000000] text-[#ffffff] font-mono text-xs uppercase tracking-wider rounded-xl font-semibold flex items-center justify-center gap-2 shadow-sm cursor-pointer active:scale-95 transition-transform"
              >
                <span>Book Free Rooftop Survey</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </button>

              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <a
                  href="tel:+919876543210"
                  className="py-3 px-3 bg-[#f9f9fb] hover:bg-[#f0f0f3] border border-[#e2e2e4] rounded-xl font-mono text-xs text-[#000000] font-semibold flex items-center justify-center gap-1.5 text-center transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#805600]" />
                  <span>Call Us</span>
                </a>
                <a
                  href="https://wa.me/919745122899?text=Hello%20LUXEL%20Solar!%20I%20am%20interested%20in%20a%20solar%20consultation."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-3 bg-[#f9f9fb] hover:bg-[#f0f0f3] border border-[#e2e2e4] rounded-xl font-mono text-xs text-[#005236] font-semibold flex items-center justify-center gap-1.5 text-center transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-[#10b981]" />
                  <span>WhatsApp</span>
                </a>
              </div>

              {/* Bottom Dismiss Handle for Effortless One-Handed Reach */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full mt-2 py-2.5 rounded-lg bg-[#f3f4f6] hover:bg-[#e5e7eb] active:bg-[#e2e8f0] text-[#4b5563] font-mono text-[11px] font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer border border-[#d1d5db]"
                aria-label="Dismiss menu"
              >
                <X className="w-3.5 h-3.5 text-[#6b7280]" strokeWidth={2.5} />
                <span>Dismiss Menu</span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Subtle Clean Backdrop (no heavy dark cloud overlay) */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/25 backdrop-blur-[2px] lg:hidden transition-opacity cursor-pointer"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
};
