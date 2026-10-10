import React, { useState } from 'react';
import { PROTOCOL_STEPS, COMPLIANCE_ROWS, IMAGES } from '../../data/solarData';
import { ScreenTab } from '../../types';

interface InstallationScreenProps {
  onNavigate: (tab: ScreenTab) => void;
  onOpenAudit: () => void;
}

export const InstallationScreen: React.FC<InstallationScreenProps> = ({
  onNavigate,
  onOpenAudit
}) => {
  const [selectedStepIndex, setSelectedStepIndex] = useState<number>(0);
  const activeStep = PROTOCOL_STEPS[selectedStepIndex] || PROTOCOL_STEPS[0];

  const LIFECYCLE_STAGES = [
    {
      code: 'STAGE_01',
      title: 'Site Feasibility & Shadow LiDAR',
      desc: '3D shadow horizon mapping with drone aerial photogrammetry. Winter solstice sun-path modeling ensures zero coconut palm shadow losses between 09:00 and 16:00.'
    },
    {
      code: 'STAGE_02',
      title: 'Structural Racking & EPDM Isolation',
      desc: '6063-T6 marine anodized aluminum rails with EPDM isolation pads to prevent galvanic electrolytic degradation against Kerala monsoon moisture.'
    },
    {
      code: 'STAGE_03',
      title: 'High-Dielectric DC & AC Wiring',
      desc: 'Halogen-free cross-linked XLPO cables within UV-stabilized rigid conduit runs. Every crimp locked with Stäubli MC4 calibrated ratchets.'
    },
    {
      code: 'STAGE_04',
      title: 'KSEB Sub-Division Permitting',
      desc: 'End-to-end liaison with Kerala State Electricity Board Assistant Executive Engineers. Feasibility sanction, meter laboratory calibration, and grid tie.'
    },
    {
      code: 'STAGE_05',
      title: 'IoT Micro-Telemetry & Inverter Commissioning',
      desc: 'Real-time string voltage monitoring, yield telemetry, irradiance sensing, and automatic email/SMS alerts to our Kottanellur operations desk.'
    },
    {
      code: 'STAGE_06',
      title: 'Kottanellur EPC Lab Lifetime Care',
      desc: 'Preventive thermal thermography scans every 24 months, chemical earthing hydration testing, and emergency technician dispatch within 4 hours.'
    }
  ];

  return (
    <div className="w-full bg-[#0a0c10] text-[#e0e3eb]">
      {/* 1. Header Hero */}
      <section className="relative overflow-hidden border-b border-[#222735] bg-[#0d1017] pt-24 pb-16 px-4 sm:px-6 lg:px-10 max-w-[1536px] mx-auto">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#f59e0b]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-5xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#181b25] border border-[#222735] text-[#f59e0b] font-mono text-xs tracking-wider uppercase mb-5">
            <span className="w-2 h-2 rounded-full bg-[#f59e0b]" />
            EPC PROTOCOL &amp; STATUTORY COMPLIANCE // KERALA
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#ffffff] uppercase leading-tight">
            Engineering Excellence: Solar Installation &amp; Lifetime Services
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[#9aa0b0] max-w-3xl leading-relaxed">
            Architectural rooftop PV integration, cyclone-grade structural engineering, and KSEB
            regulatory compliance. We don&apos;t just install solar panels; we engineer an electrical
            power station directly onto your roof designed to endure 25 years of Kerala monsoons.
          </p>

          {/* Telemetry Strip */}
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 border-t border-[#222735] pt-6 font-mono text-xs">
            <div className="bg-[#12151e] p-3 border border-[#1e2330]">
              <span className="text-[#6c7285] block">STRUCTURAL RESISTANCE</span>
              <span className="text-lg font-bold text-[#ffffff] font-display">160 km/h</span>
              <span className="text-[10px] text-[#9aa0b0] block mt-0.5">IS 875 Part 3 Wind Shear</span>
            </div>
            <div className="bg-[#12151e] p-3 border border-[#1e2330]">
              <span className="text-[#6c7285] block">GROUND RESISTANCE</span>
              <span className="text-lg font-bold text-[#10b981] font-display">&lt; 1.0 Ohm</span>
              <span className="text-[10px] text-[#9aa0b0] block mt-0.5">Tri-Isolated Chemical Pits</span>
            </div>
            <div className="bg-[#12151e] p-3 border border-[#1e2330]">
              <span className="text-[#6c7285] block">KSEB LIAISON SLA</span>
              <span className="text-lg font-bold text-[#f59e0b] font-display">100% Approval</span>
              <span className="text-[10px] text-[#9aa0b0] block mt-0.5">Bi-directional Net-Meter</span>
            </div>
            <div className="bg-[#12151e] p-3 border border-[#1e2330]">
              <span className="text-[#6c7285] block">ASSET LIFECYCLE</span>
              <span className="text-lg font-bold text-[#ffffff] font-display">25 Years</span>
              <span className="text-[10px] text-[#9aa0b0] block mt-0.5">Full Plant Handover Dossier</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive 11-Point Quality & Compliance Protocol Navigator */}
      <section className="py-16 px-4 sm:px-6 lg:px-10 max-w-[1536px] mx-auto border-b border-[#222735]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-[#f59e0b] font-mono text-xs uppercase tracking-wider block">
              11-POINT RIGOROUS QUALITY PROTOCOL
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#ffffff] mt-1 uppercase">
              The Luxel Engineering Standard
            </h2>
            <p className="text-sm text-[#9aa0b0] mt-1 max-w-2xl">
              Click any stage below to inspect the engineering specification, statutory standard,
              calibrated tolerance, and site verification checklist.
            </p>
          </div>
          <span className="font-mono text-xs text-[#6c7285] self-start md:self-auto">
            SHOWING PROTOCOL {activeStep.stepNumber} OF {PROTOCOL_STEPS.length}
          </span>
        </div>

        {/* Mobile Horizontal Step Carousel (< lg) */}
        <div className="lg:hidden flex items-center gap-2 overflow-x-auto pb-4 mb-4">
          {PROTOCOL_STEPS.map((step, idx) => {
            const isSelected = idx === selectedStepIndex;
            return (
              <button
                key={step.stepNumber}
                type="button"
                onClick={() => setSelectedStepIndex(idx)}
                className={`px-3 py-2 shrink-0 border text-xs font-mono transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#f59e0b] text-[#0a0c10] border-[#f59e0b] font-bold shadow-md'
                    : 'bg-[#12151e] text-[#9aa0b0] border-[#222735]'
                }`}
              >
                <span>#{step.stepNumber}</span>
                <span className="ml-1.5 font-sans font-medium text-[11px] truncate max-w-[130px] inline-block align-bottom">
                  {step.shortTitle.split(' ')[0]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Step Selector List (Desktop >= lg, 5 Cols) */}
          <div className="hidden lg:block lg:col-span-5 space-y-2 max-h-[700px] overflow-y-auto pr-2 custom-scrollbar">
            {PROTOCOL_STEPS.map((step, idx) => {
              const isSelected = idx === selectedStepIndex;
              return (
                <button
                  key={step.stepNumber}
                  type="button"
                  onClick={() => setSelectedStepIndex(idx)}
                  className={`w-full text-left p-4 border transition-all cursor-pointer flex items-start gap-3.5 ${
                    isSelected
                      ? 'bg-[#181b25] border-[#f59e0b] shadow-lg'
                      : 'bg-[#12151e]/80 border-[#222735] hover:border-[#6c7285] text-[#9aa0b0]'
                  }`}
                >
                  <span
                    className={`font-mono text-xs font-bold px-2 py-1 shrink-0 ${
                      isSelected
                        ? 'bg-[#f59e0b] text-[#0a0c10]'
                        : 'bg-[#181b25] text-[#6c7285] border border-[#222735]'
                    }`}
                  >
                    {step.stepNumber}
                  </span>

                  <div className="min-w-0 flex-1">
                    <span
                      className={`font-display text-sm font-bold block truncate ${
                        isSelected ? 'text-[#ffffff]' : 'text-[#c5c8d6]'
                      }`}
                    >
                      {step.shortTitle}
                    </span>
                    <span className="text-[11px] text-[#6c7285] block truncate mt-0.5">
                      {step.subtitle}
                    </span>
                    <span className="text-[10px] font-mono text-[#f59e0b]/80 block mt-1">
                      {step.standard}
                    </span>
                  </div>

                  {isSelected && (
                    <span className="material-symbols-outlined text-[#f59e0b] text-base shrink-0 self-center">
                      arrow_forward_ios
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Step Blueprint Card (Right 7 Cols) */}
          <div className="lg:col-span-7 bg-[#12151e] border border-[#222735] p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#f59e0b]/5 rounded-full blur-3xl pointer-events-none" />

            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#222735]">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm font-bold bg-[#f59e0b] text-[#0a0c10] px-2.5 py-1">
                    PROTOCOL {activeStep.stepNumber}
                  </span>
                  <span className="text-xs font-mono text-[#9aa0b0]">
                    KERALA EPC SPECIFICATION
                  </span>
                </div>
                <span className="text-xs font-mono text-[#10b981] bg-[#10b981]/10 px-2 py-0.5 border border-[#10b981]/30">
                  {activeStep.standard}
                </span>
              </div>

              <h3 className="font-display text-2xl font-bold text-[#ffffff] mt-5 uppercase">
                {activeStep.fullTitle}
              </h3>

              <p className="mt-4 text-sm text-[#c5c8d6] leading-relaxed">
                {activeStep.description}
              </p>

              {/* Dual Benchmark Cards */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-[#181b25] p-4 border border-[#222735]">
                  <span className="text-[11px] font-mono text-[#6c7285] uppercase block">
                    CALIBRATED TOLERANCE
                  </span>
                  <span className="text-lg font-bold text-[#ffffff] font-display block mt-1">
                    {activeStep.tolerance}
                  </span>
                  <span className="text-[11px] text-[#9aa0b0] block mt-0.5 font-mono">
                    {activeStep.toleranceSubtext}
                  </span>
                </div>

                <div className="bg-[#181b25] p-4 border border-[#222735]">
                  <span className="text-[11px] font-mono text-[#f59e0b] uppercase block">
                    MEASURED GAIN / CAPACITY
                  </span>
                  <span className="text-lg font-bold text-[#f59e0b] font-display block mt-1">
                    {activeStep.performanceGain}
                  </span>
                  <span className="text-[11px] text-[#9aa0b0] block mt-0.5 font-mono">
                    {activeStep.gainSubtext}
                  </span>
                </div>
              </div>

              {/* QC Verification Checklist */}
              <div className="mt-6 pt-5 border-t border-[#1e2330]">
                <span className="text-xs font-mono text-[#ffffff] uppercase tracking-wider block mb-3 font-semibold">
                  MANDATORY ON-SITE SIGN-OFF CHECKLIST
                </span>
                <ul className="space-y-2.5 text-xs text-[#9aa0b0]">
                  {activeStep.checklist.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="material-symbols-outlined text-[#10b981] text-base shrink-0 mt-0.5">
                        task_alt
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-[#222735] flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs font-mono text-[#6c7285]">
                Dossier logged with customer commissioning packet
              </span>
              <button
                type="button"
                onClick={onOpenAudit}
                className="w-full sm:w-auto px-5 py-2.5 bg-[#f59e0b] hover:bg-[#d97706] text-[#0a0c10] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Request Structural Audit
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Tri-Isolated Chemical Earthing Architecture */}
      <section className="py-16 px-4 sm:px-6 lg:px-10 max-w-[1536px] mx-auto border-b border-[#222735]">
        <div className="mb-10">
          <span className="text-[#f59e0b] font-mono text-xs uppercase tracking-wider block">
            ELECTRICAL SAFETY CONSTITUTION
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#ffffff] mt-1 uppercase">
            Tri-Isolated Chemical Earthing Topology (IS 3043:2018)
          </h2>
          <p className="text-sm text-[#9aa0b0] mt-1 max-w-3xl">
            Why cheap single-pit solar setups fail: During direct lightning discharge, high surge current
            travels backward through the ground wire into inverters, blowing motherboards and home appliances.
            LUXEL engineers three physically isolated ground electrode pits separated by minimum 3 meters.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Pit 1 */}
          <div className="bg-[#12151e] border border-[#222735] p-6 relative">
            <div className="w-10 h-10 rounded-full bg-[#f59e0b]/10 border border-[#f59e0b]/30 flex items-center justify-center font-mono font-bold text-sm text-[#f59e0b] mb-4">
              01
            </div>
            <h3 className="font-display text-lg font-bold text-[#ffffff]">PIT 1: DC ARRAY EARTHING</h3>
            <span className="text-xs font-mono text-[#f59e0b] block mt-0.5">PV Rail &amp; Module Chassis</span>
            <p className="text-xs text-[#9aa0b0] mt-3 leading-relaxed">
              Grounds the rooftop aluminum rails and PV module anodized frames. Channels static atmospheric
              buildup directly to ground without passing through the indoor inverter enclosure.
            </p>
            <div className="mt-4 pt-4 border-t border-[#1e2330] font-mono text-xs text-[#6c7285] space-y-1">
              <div>Electrode: 3m Copper Bonded (250µm)</div>
              <div>Conductor: 25x3mm Bare Copper Tape</div>
              <div>Target: &lt; 1.0 Ω Resistance</div>
            </div>
          </div>

          {/* Pit 2 */}
          <div className="bg-[#12151e] border border-[#222735] p-6 relative">
            <div className="w-10 h-10 rounded-full bg-[#3b82f6]/10 border border-[#3b82f6]/30 flex items-center justify-center font-mono font-bold text-sm text-[#3b82f6] mb-4">
              02
            </div>
            <h3 className="font-display text-lg font-bold text-[#ffffff]">PIT 2: AC &amp; NEUTRAL EARTHING</h3>
            <span className="text-xs font-mono text-[#3b82f6] block mt-0.5">Inverter Body &amp; ACDB Panel</span>
            <p className="text-xs text-[#9aa0b0] mt-3 leading-relaxed">
              Provides zero-potential reference for the AC inverter heatsink and household distribution
              board. Ensures rapid 30mA residual-current tripping in case of accidental insulation fault.
            </p>
            <div className="mt-4 pt-4 border-t border-[#1e2330] font-mono text-xs text-[#6c7285] space-y-1">
              <div>Electrode: 3m Chemical Compound Packed</div>
              <div>Conductor: Multi-strand Green/Yellow XLPE</div>
              <div>Safety: Direct touch shock protection</div>
            </div>
          </div>

          {/* Pit 3 */}
          <div className="bg-[#12151e] border border-[#222735] p-6 relative">
            <div className="w-10 h-10 rounded-full bg-[#10b981]/10 border border-[#10b981]/30 flex items-center justify-center font-mono font-bold text-sm text-[#10b981] mb-4">
              03
            </div>
            <h3 className="font-display text-lg font-bold text-[#ffffff]">PIT 3: ESE LIGHTNING MAST</h3>
            <span className="text-xs font-mono text-[#10b981] block mt-0.5">NFC 17-102 High-Energy Arrester</span>
            <p className="text-xs text-[#9aa0b0] mt-3 leading-relaxed">
              Dedicated high-discharge earth path for the rooftop Early Streamer Emission air terminal.
              Handles up to 100kA transient lightning surges without contaminating the household electrical ground.
            </p>
            <div className="mt-4 pt-4 border-t border-[#1e2330] font-mono text-xs text-[#6c7285] space-y-1">
              <div>Spacing: &gt; 3.0m Separation from Pits 1 &amp; 2</div>
              <div>Conductor: 50mm² Annealed Copper Strip</div>
              <div>Sensor: Digital Strike Counter attached</div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Kerala Statutory Standards Compliance Matrix */}
      <section className="py-16 px-4 sm:px-6 lg:px-10 max-w-[1536px] mx-auto border-b border-[#222735]">
        <div className="mb-8">
          <span className="text-[#f59e0b] font-mono text-xs uppercase tracking-wider block">
            STATUTORY MATRIX &amp; REGULATORY BENCHMARKS
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#ffffff] mt-1 uppercase">
            Kerala Grid &amp; Safety Compliance Standard
          </h2>
          <p className="text-sm text-[#9aa0b0] mt-1">
            Every Luxel installation conforms unconditionally to Central Electricity Authority and KSEB rules.
          </p>
        </div>

        <div className="overflow-x-auto border border-[#222735] bg-[#12151e]">
          <table className="w-full min-w-[680px] text-left text-xs font-mono">
            <thead className="bg-[#181b25] text-[#9aa0b0] uppercase border-b border-[#222735]">
              <tr>
                <th className="p-4">Engineering Domain</th>
                <th className="p-4">Mandated Standard</th>
                <th className="p-4">Mandated Specification</th>
                <th className="p-4">Luxel Verification Method</th>
                <th className="p-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1e2330] text-[#c5c8d6]">
              {COMPLIANCE_ROWS.map((row, i) => (
                <tr key={i} className="hover:bg-[#181b25]/50 transition-colors">
                  <td className="p-4 font-semibold text-[#ffffff]">{row.domain}</td>
                  <td className="p-4 text-[#f59e0b]">{row.standard}</td>
                  <td className="p-4 text-[#9aa0b0]">{row.mandatedSpec}</td>
                  <td className="p-4">{row.verification}</td>
                  <td className="p-4 text-right">
                    <span className="inline-block px-2.5 py-0.5 bg-[#10b981]/10 border border-[#10b981]/30 text-[#10b981] font-bold">
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 5. 6-Stage Lifecycle Asset Management */}
      <section className="py-16 px-4 sm:px-6 lg:px-10 max-w-[1536px] mx-auto">
        <div className="mb-10">
          <span className="text-[#f59e0b] font-mono text-xs uppercase tracking-wider block">
            25-YEAR ASSET ENDURANCE
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#ffffff] mt-1 uppercase">
            Lifecycle Asset Management &amp; Service Lab
          </h2>
          <p className="text-sm text-[#9aa0b0] mt-1 max-w-2xl">
            From initial drone photogrammetry to decades of inverter monitoring, our Kottanellur
            engineering hub safeguards your capital investment.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {LIFECYCLE_STAGES.map((stg) => (
            <div
              key={stg.code}
              className="bg-[#12151e] border border-[#222735] p-6 hover:border-[#f59e0b]/50 transition-colors"
            >
              <div className="flex items-center justify-between pb-3 border-b border-[#222735]">
                <span className="text-xs font-mono text-[#f59e0b] font-bold">{stg.code}</span>
                <span className="w-2 h-2 rounded-full bg-[#10b981]" />
              </div>
              <h3 className="font-display text-base font-bold text-[#ffffff] mt-4">{stg.title}</h3>
              <p className="text-xs text-[#9aa0b0] mt-2 leading-relaxed">{stg.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA banner at the bottom */}
        <div className="mt-12 p-8 bg-gradient-to-r from-[#181b25] to-[#12151e] border border-[#222735] flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-xl font-bold text-[#ffffff] uppercase">
              Schedule An On-Site Structural &amp; Electrical Audit
            </h3>
            <p className="text-xs text-[#9aa0b0] mt-1 max-w-xl">
              Our chartered structural engineers will evaluate your roof slab load capacity,
              shadow horizons, and service panel condition anywhere across Kerala.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenAudit}
            className="px-6 py-3.5 bg-[#f59e0b] hover:bg-[#d97706] text-[#0a0c10] font-bold text-xs uppercase tracking-wider transition-colors shrink-0 cursor-pointer"
          >
            Request Comprehensive Audit
          </button>
        </div>
      </section>
    </div>
  );
};
