import React from 'react';
import { ScreenTab } from '../types';

interface FooterProps {
  onNavigate: (tab: ScreenTab) => void;
  onOpenAudit: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenAudit }) => {
  return (
    <footer className="w-full bg-[#ffffff] mt-24 border-t border-[#e2e2e4] shadow-[0_-1px_12px_rgba(0,0,0,0.02)]">
      <div className="w-full px-6 lg:px-10 py-16 max-w-[1536px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 pb-16 border-b border-[#edeef0]">
          {/* Brand & Lab Overview */}
          <div className="lg:col-span-2 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="font-display text-xl text-[#000000] tracking-tighter uppercase font-semibold">
                  LUXEL SOLAR
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#ffba44]"></span>
              </div>
              <p className="font-sans text-sm text-[#45464b] max-w-sm leading-relaxed">
                Solar Power. Smarter Future. Architectural EPC engineering for high-density modern residences and industrial facilities across Kerala.
              </p>
              <div className="pt-1">
                <span className="inline-block font-mono text-[10px] text-[#45464b] uppercase bg-[#f3f3f5] px-2.5 py-1 rounded border border-[#e2e2e4]">
                  CIN: U40106KL2024PTC087122 // MNRE APPROVED
                </span>
              </div>
            </div>

            <div className="space-y-1 pt-2">
              <span className="font-mono text-[11px] text-[#000000] font-semibold uppercase block">
                ENGINEERING CAMPUS // LAB
              </span>
              <p className="font-sans text-xs text-[#45464b] leading-relaxed">
                CT Wilson Complex, Kottanellur P.O, Irinjalakuda, Thrissur, Kerala — 680662
              </p>
            </div>
          </div>

          {/* Column 2: Topologies */}
          <div className="space-y-3">
            <span className="font-mono text-xs text-[#000000] font-semibold uppercase tracking-wider block">
              TOPOLOGIES
            </span>
            <ul className="space-y-2 text-xs font-sans text-[#45464b]">
              <li>
                <button
                  onClick={() => onNavigate('solar-systems')}
                  className="hover:text-[#000000] transition-colors cursor-pointer text-left"
                >
                  On-Grid Architectural PV
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('solar-systems')}
                  className="hover:text-[#000000] transition-colors cursor-pointer text-left"
                >
                  Hybrid Battery Storage
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('solar-systems')}
                  className="hover:text-[#000000] transition-colors cursor-pointer text-left"
                >
                  Micro-Grid Industrial
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('solar-systems')}
                  className="hover:text-[#000000] transition-colors cursor-pointer text-left"
                >
                  Zero Export Sync System
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('solar-systems')}
                  className="hover:text-[#000000] transition-colors cursor-pointer text-left"
                >
                  BIPV Integrated Glass
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Hardware & Storage */}
          <div className="space-y-3">
            <span className="font-mono text-xs text-[#000000] font-semibold uppercase tracking-wider block">
              HARDWARE & STORAGE
            </span>
            <ul className="space-y-2 text-xs font-sans text-[#45464b]">
              <li>
                <button
                  onClick={() => onNavigate('storage-and-inverters')}
                  className="hover:text-[#000000] transition-colors cursor-pointer text-left"
                >
                  Tier-1 N-Type TOPCon Modules
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('storage-and-inverters')}
                  className="hover:text-[#000000] transition-colors cursor-pointer text-left"
                >
                  LiFePO4 Modular Rack Units
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('storage-and-inverters')}
                  className="hover:text-[#000000] transition-colors cursor-pointer text-left"
                >
                  Three-Phase String Inverters
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('storage-and-inverters')}
                  className="hover:text-[#000000] transition-colors cursor-pointer text-left"
                >
                  Microinverter Architecture
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('storage-and-inverters')}
                  className="hover:text-[#000000] transition-colors cursor-pointer text-left"
                >
                  Dynamic Telemetry Gateways
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Engineering Hub */}
          <div className="space-y-3">
            <span className="font-mono text-xs text-[#000000] font-semibold uppercase tracking-wider block">
              ENGINEERING HUB
            </span>
            <ul className="space-y-2 text-xs font-sans text-[#45464b]">
              <li>
                <button
                  onClick={() => onNavigate('installation-and-engineering')}
                  className="hover:text-[#000000] transition-colors cursor-pointer text-left"
                >
                  11-Point Precision Protocol
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('installation-and-engineering')}
                  className="hover:text-[#000000] transition-colors cursor-pointer text-left"
                >
                  KSEB Grid Feasibility Study
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('installation-and-engineering')}
                  className="hover:text-[#000000] transition-colors cursor-pointer text-left"
                >
                  Structural Wind Calculations
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('installation-and-engineering')}
                  className="hover:text-[#000000] transition-colors cursor-pointer text-left"
                >
                  Kottanellur QA Testing Lab
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('installation-and-engineering')}
                  className="hover:text-[#000000] transition-colors cursor-pointer text-left"
                >
                  Net-Metering Approvals
                </button>
              </li>
            </ul>
          </div>

          {/* Column 5: Direct Contact */}
          <div className="space-y-3">
            <span className="font-mono text-xs text-[#000000] font-semibold uppercase tracking-wider block">
              DIRECT CONTACT
            </span>
            <ul className="space-y-2 font-sans text-xs text-[#45464b]">
              <li className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px]">call</span>
                <a href="tel:+919497800103" className="hover:text-[#000000]">
                  +91 94978 00103
                </a>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px]">mail</span>
                <a href="mailto:epc@luxelsolar.com" className="hover:text-[#000000]">
                  epc@luxelsolar.com
                </a>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px]">schedule</span>
                <span>Mon - Sat // 08:30 - 18:00</span>
              </li>
              <li className="pt-2">
                <button
                  onClick={onOpenAudit}
                  className="inline-block px-3 py-1.5 bg-[#f3f3f5] hover:bg-[#e8e8ea] border border-[#e2e2e4] rounded font-mono text-[11px] text-[#000000] uppercase transition-colors cursor-pointer"
                >
                  SCHEDULE AUDIT →
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 bg-[#f3f3f5]/50 p-4 rounded-lg mt-8 text-xs text-[#45464b] font-mono">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#10b981]"></span>
            <span>© 2025 LUXEL SOLAR PRIVATE LIMITED. ALL RIGHTS RESERVED.</span>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-[11px]">
            <a href="#" className="hover:text-[#000000]">
              PRIVACY ARCHITECTURE
            </a>
            <a href="#" className="hover:text-[#000000]">
              TERMS OF SYSTEM COMMISSIONING
            </a>
            <a href="#" className="hover:text-[#000000]">
              KSEB SAFETY DISCLOSURES
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
