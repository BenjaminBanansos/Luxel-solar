import React, { useState } from 'react';
import { IMAGES } from '../../data/solarData';
import { ScreenTab } from '../../types';
import { openWhatsAppMessage } from '../../utils/whatsapp';

interface StorageInvertersScreenProps {
  onNavigate: (tab: ScreenTab) => void;
  onOpenAudit: () => void;
}

interface InverterProduct {
  id: string;
  category: 'HYBRID_PCS' | 'STRING_GRID' | 'MICRO' | 'PUMP_VFD';
  name: string;
  tagline: string;
  powerRating: string;
  efficiency: string;
  warranty: string;
  voltageTier: 'High Voltage (HV)' | 'Low Voltage (LV)' | 'Micro-Inverter' | 'VFD 3-Phase';
  features: string[];
  specs: { label: string; value: string }[];
}

const INVERTER_CATALOG: InverterProduct[] = [
  {
    id: 'inv-hybrid-lux',
    category: 'HYBRID_PCS',
    name: 'LUXEL HyperSync 6kW / 10kW Hybrid PCS',
    tagline: 'Dual-MPPT Bidirectional Storage Inverter with sub-10ms UPS Switchover',
    powerRating: '6.0 kW – 10.0 kW AC',
    efficiency: '98.4% Peak (Euro 97.8%)',
    warranty: '10 Years Comprehensive Replacement',
    voltageTier: 'High Voltage (HV)',
    features: [
      'Pure sine wave output with <2% THD under unbalanced load',
      'Dual independent MPPTs with ultra-wide 120V–550V voltage window',
      'Automatic transfer switch: 8ms cutover during KSEB monsoon outages',
      'Zero grid feed option for off-grid compliance or net-meter syncing',
      'Integrated Wi-Fi / 4G telemetry with remote firmware over-the-air updates'
    ],
    specs: [
      { label: 'Max DC Input', value: '15,000 Wp' },
      { label: 'Nominal Battery Voltage', value: '160V – 600V HV' },
      { label: 'Overload Capacity', value: '150% for 10 seconds' },
      { label: 'Ingress Protection', value: 'IP66 Natural Die-Cast Alloy' }
    ]
  },
  {
    id: 'inv-string-core',
    category: 'STRING_GRID',
    name: 'LUXEL GridMaster 3kW / 5kW / 8kW',
    tagline: 'Transformerless On-Grid Inverter engineered for KSEB Net-Metering',
    powerRating: '3.0 kW – 8.0 kW AC',
    efficiency: '98.7% Peak Euro',
    warranty: '10 Years Warranty',
    voltageTier: 'Low Voltage (LV)',
    features: [
      'High-speed MPPT scanning algorithm designed for intermittent coastal cloud passing',
      'Integrated Type-II DC & AC surge protection arresters',
      'Natural convection passive heatsink with zero cooling fan noise (<25 dB)',
      'Compatible with PM Surya Ghar national portal automated metering',
      'Cast-aluminum anti-salt corrosion enclosure'
    ],
    specs: [
      { label: 'Grid Voltage', value: '230V 1-Ph / 415V 3-Ph' },
      { label: 'MPPT Voltage Range', value: '90V – 560V DC' },
      { label: 'Power Factor', value: '0.8 leading to 0.8 lagging' },
      { label: 'Anti-Islanding Time', value: '< 0.8s (Standard < 2.0s)' }
    ]
  },
  {
    id: 'inv-micro-arch',
    category: 'MICRO',
    name: 'LUXEL MicroArchitect Quad-MPPT',
    tagline: 'Module-level power electronics for complex shaded Kerala rooflines',
    powerRating: '2,000 VA (4x 500W Modules)',
    efficiency: '96.7% CEC Weighted',
    warranty: '15 Years Factory Warranty',
    voltageTier: 'Micro-Inverter',
    features: [
      'Four independent MPPT channels eliminate shade degradation from coconut palms',
      'Ultra-safe low voltage rooftop circuit (maximum 60V DC avoids rooftop fire hazard)',
      'Sub-roof stealth mounting concealed entirely beneath all-black architectural panels',
      'Per-panel web and smartphone telemetry for pinpoint micro-yield tracking'
    ],
    specs: [
      { label: 'Input Channels', value: '4 Independent MPPTs' },
      { label: 'Max DC Voltage', value: '60V Safe LV' },
      { label: 'Communication', value: 'Sub-1G RF Zigbee Mesh' },
      { label: 'Submersion Rating', value: 'IP67 Submersible Waterproof' }
    ]
  },
  {
    id: 'inv-vfd-pump',
    category: 'PUMP_VFD',
    name: 'LUXEL HydroDrive 3HP / 5HP / 7.5HP VFD',
    tagline: 'Solar Variable Frequency Drive for Kerala agricultural and domestic wells',
    powerRating: '2.2 kW – 5.5 kW',
    efficiency: '99.0% MPPT Efficiency',
    warranty: '5 Years Heavy Duty',
    voltageTier: 'VFD 3-Phase',
    features: [
      'Direct solar PV operation with dry run protection and well level sensor input',
      'Soft start technology prevents mechanical water hammer in 150-ft borewells',
      'Hybrid dual-input accepts automatic auxiliary grid switch when needed',
      'NEMA 4X / IP65 dust and moisture sealed stainless hardware'
    ],
    specs: [
      { label: 'Output Frequency', value: '0 – 60 Hz Dynamic' },
      { label: 'Motor Compatibility', value: '3-Phase AC Submersible / Monoblock' },
      { label: 'Max Open Circuit DC', value: '800V DC' },
      { label: 'Built-in Protections', value: 'Phase Loss, Dry Run, Over-current' }
    ]
  }
];

interface BatteryModule {
  id: string;
  name: string;
  chemistry: string;
  usableCapacity: string;
  cycleLife: string;
  voltageType: 'Low-Voltage (51.2V)' | 'High-Voltage (102.4V - 409.6V)';
  wallOrRack: 'Wall-Mount Architectural' | 'Modular Tower Rack';
  depthOfDischarge: string;
  safetyCert: string;
  highlight: string;
}

const BATTERY_MODULES: BatteryModule[] = [
  {
    id: 'bat-wall-5',
    name: 'LUXEL Fortress LV-5.12',
    chemistry: 'Grade-A Prismatic LiFePO4 (LFP)',
    usableCapacity: '5.12 kWh (Expandable to 80 kWh)',
    cycleLife: '6,500 Cycles @ 0.5C 25°C (>15 yrs)',
    voltageType: 'Low-Voltage (51.2V)',
    wallOrRack: 'Wall-Mount Architectural',
    depthOfDischarge: '90% DoD',
    safetyCert: 'IEC 62619 / UL 1973 / AIS 156 / UN38.3',
    highlight: 'Slim 14cm profile with matte volcanic charcoal finish for utility rooms'
  },
  {
    id: 'bat-tower-10',
    name: 'LUXEL CoreStack HV-10.24',
    chemistry: 'Automotive-Grade Prismatic LiFePO4',
    usableCapacity: '10.24 kWh (Stackable to 25.6 kWh)',
    cycleLife: '8,000 Cycles @ 80% DoD',
    voltageType: 'High-Voltage (102.4V - 409.6V)',
    wallOrRack: 'Modular Tower Rack',
    depthOfDischarge: '95% DoD',
    safetyCert: 'IEC 62619 / CE / UN38.3',
    highlight: 'Zero-cable inter-module snap locks with master BMS top controller'
  },
  {
    id: 'bat-commercial-30',
    name: 'LUXEL Megabank Industrial 30',
    chemistry: 'Heavy Duty LFP Cell Array',
    usableCapacity: '30.72 kWh Cabinet Microgrid',
    cycleLife: '7,000 Cycles @ 90% DoD',
    voltageType: 'High-Voltage (102.4V - 409.6V)',
    wallOrRack: 'Modular Tower Rack',
    depthOfDischarge: '92% DoD',
    safetyCert: 'NFPA 855 / IEC 62619 / UL 9540A',
    highlight: 'Integrated aerosol gas extinguishing system + active HVAC condensation controller'
  }
];

export const StorageInvertersScreen: React.FC<StorageInvertersScreenProps> = ({
  onNavigate,
  onOpenAudit
}) => {
  // Interactive Battery Autonomy Sizing Calculator state
  const [lightsFans, setLightsFans] = useState<number>(6); // Count of LED fixtures / ceiling fans
  const [acUnits, setAcUnits] = useState<number>(1); // Inverter AC 1.5 Ton
  const [refrigerator, setRefrigerator] = useState<boolean>(true); // Double door fridge
  const [waterPump, setWaterPump] = useState<boolean>(true); // 1HP water pump (1 hr/day)
  const [homeOffice, setHomeOffice] = useState<boolean>(true); // Wi-Fi router + 2 Laptops
  const [targetAutonomyHours, setTargetAutonomyHours] = useState<number>(8); // Target backup hours

  // Calculate connected load in Watts and kWh required
  const fanLoadWatts = lightsFans * 65; // ~65W per active fan/light combo
  const acLoadWatts = acUnits * 950; // Average running draw of modern 5-star inverter AC
  const fridgeLoadWatts = refrigerator ? 180 : 0; // Average cycling load
  const pumpHourlyWh = waterPump ? 750 : 0; // ~750Wh/day allocation
  const officeLoadWatts = homeOffice ? 120 : 0;

  const continuousWatts = fanLoadWatts + acLoadWatts + fridgeLoadWatts + officeLoadWatts;
  const totalKwhRequired = Number(
    ((continuousWatts * targetAutonomyHours + pumpHourlyWh) / 1000 / 0.85).toFixed(1)
  );

  const recommendedBatSize =
    totalKwhRequired <= 5.5
      ? '5.12 kWh Fortress LV'
      : totalKwhRequired <= 11
      ? '10.24 kWh CoreStack HV'
      : totalKwhRequired <= 16
      ? '15.36 kWh CoreStack HV Dual'
      : '20.48 kWh CoreStack Quad Stack';

  const handleSendBatteryCalcToWhatsApp = () => {
    const waMessage = `*LUXEL SOLAR // BATTERY AUTONOMY INQUIRY*
⚡ *Connected Emergency Loads:*
• Active Fans/LEDs: ${lightsFans} Points (~${fanLoadWatts} W)
• Inverter ACs (1.5T): ${acUnits} Units (~${acLoadWatts} W)
• Refrigerator: ${refrigerator ? 'Yes (180W)' : 'No'}
• Submersible Pump: ${waterPump ? 'Yes (1 HP)' : 'No'}
• Home Office/Wi-Fi: ${homeOffice ? 'Yes (120W)' : 'No'}
⏱️ *Target Autonomy Window:* ${targetAutonomyHours} Hours Continuous

🔋 *CALCULATED BATTERY SIZING:*
• Average Power Draw: ${(continuousWatts / 1000).toFixed(2)} kW
• Storage Required (90% DoD): ${totalKwhRequired} kWh Usable
• Recommended Bank: ${recommendedBatSize} (Grade-A LiFePO4)

Please provide pricing and installation feasibility for this battery backup configuration.`;

    openWhatsAppMessage(waMessage);
  };

  const [activeCategory, setActiveCategory] = useState<string>('ALL');

  const filteredInverters =
    activeCategory === 'ALL'
      ? INVERTER_CATALOG
      : INVERTER_CATALOG.filter((i) => i.category === activeCategory);

  return (
    <div className="w-full bg-[#0a0c10] text-[#e0e3eb]">
      {/* 1. Header Hero with Blueprint Accent */}
      <section className="relative overflow-hidden border-b border-[#222735] bg-[#0d1017] pt-24 pb-16 px-4 sm:px-6 lg:px-10 max-w-[1536px] mx-auto">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#f59e0b]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 left-1/3 w-80 h-80 bg-[#3b82f6]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-5xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#181b25] border border-[#222735] text-[#f59e0b] font-mono text-xs tracking-wider uppercase mb-5">
            <span className="w-2 h-2 rounded-full bg-[#f59e0b] animate-ping" />
            ELECTRICAL CONVERSION &amp; STORAGE ARCHITECTURE
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#ffffff] uppercase leading-tight">
            High-Voltage Storage &amp; Hybrid Power Conversion
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[#9aa0b0] max-w-3xl leading-relaxed">
            Engineered specifically for Kerala&apos;s tropical monsoon lightning exposure and
            unstable feeder lines. We integrate German-engineered power electronics and automotive-grade
            prismatic LiFePO4 cells to deliver true sub-10ms UPS continuity and 25-year reliability.
          </p>

          {/* Quick Metrics Bar */}
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 border-t border-[#222735] pt-6 font-mono text-xs">
            <div className="bg-[#12151e] p-3 border border-[#1e2330]">
              <span className="text-[#6c7285] block">SWITCHOVER LATENCY</span>
              <span className="text-lg font-bold text-[#f59e0b] font-display">&lt; 8 Milliseconds</span>
              <span className="text-[10px] text-[#9aa0b0] block mt-0.5">Zero PC/Server flicker</span>
            </div>
            <div className="bg-[#12151e] p-3 border border-[#1e2330]">
              <span className="text-[#6c7285] block">CELL CHEMISTRY</span>
              <span className="text-lg font-bold text-[#ffffff] font-display">LiFePO4 Prismatic</span>
              <span className="text-[10px] text-[#9aa0b0] block mt-0.5">Zero thermal runaway</span>
            </div>
            <div className="bg-[#12151e] p-3 border border-[#1e2330]">
              <span className="text-[#6c7285] block">CYCLE LIFETIME</span>
              <span className="text-lg font-bold text-[#f59e0b] font-display">6,500+ Cycles</span>
              <span className="text-[10px] text-[#9aa0b0] block mt-0.5">90% DoD (&gt; 15 Years)</span>
            </div>
            <div className="bg-[#12151e] p-3 border border-[#1e2330]">
              <span className="text-[#6c7285] block">KSEB NET-METER</span>
              <span className="text-lg font-bold text-[#ffffff] font-display">100% Compliant</span>
              <span className="text-[10px] text-[#9aa0b0] block mt-0.5">Bi-directional certified</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Storage Autonomy & Battery Sizing Calculator */}
      <section className="py-16 px-4 sm:px-6 lg:px-10 max-w-[1536px] mx-auto border-b border-[#222735]">
        <div className="bg-gradient-to-br from-[#121622] via-[#0f121a] to-[#0a0c10] border border-[#222735] p-6 sm:p-8 lg:p-10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#f59e0b]/5 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#222735]">
            <div>
              <span className="text-[#f59e0b] font-mono text-xs uppercase tracking-wider block">
                INTERACTIVE ENGINEERING TOOL // MONSOON SURVIVABILITY
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#ffffff] mt-1">
                Monsoon Outage Battery Sizing Calculator
              </h2>
              <p className="text-sm text-[#9aa0b0] mt-1.5 max-w-2xl">
                Configure your residence&apos;s critical emergency loads to determine the exact LiFePO4
                bank capacity required to sustain power during heavy Kerala storm-induced feeder cuts.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-[#6c7285]">FORMULA STANDARD:</span>
              <span className="px-2.5 py-1 bg-[#181b25] border border-[#222735] text-xs font-mono text-[#f59e0b]">
                IEEE 485 / BIS 156
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8">
            {/* Left Column: Sliders and Toggles */}
            <div className="lg:col-span-7 space-y-6">
              {/* Load 1: Lights & Ceiling Fans */}
              <div className="bg-[#181b25]/80 border border-[#222735] p-4 sm:p-5">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#f59e0b] text-xl">mode_fan</span>
                    <label className="text-sm font-semibold text-[#ffffff]">
                      Active Ceiling Fans &amp; LED Lighting Points
                    </label>
                  </div>
                  <span className="font-mono text-sm font-bold text-[#f59e0b] bg-[#0d1017] px-3 py-1 border border-[#222735]">
                    {lightsFans} Points (~{fanLoadWatts} W)
                  </span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="16"
                  step="1"
                  value={lightsFans}
                  onChange={(e) => setLightsFans(Number(e.target.value))}
                  className="w-full h-1.5 bg-[#222735] accent-[#f59e0b] rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-mono text-[#6c7285] mt-1">
                  <span>2 Points (Compact)</span>
                  <span>8 Points (Villa)</span>
                  <span>16 Points (Estate)</span>
                </div>
              </div>

              {/* Load 2: Inverter AC 1.5T */}
              <div className="bg-[#181b25]/80 border border-[#222735] p-4 sm:p-5">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#3b82f6] text-xl">ac_unit</span>
                    <label className="text-sm font-semibold text-[#ffffff]">
                      Inverter Air Conditioners (1.5 Ton 5-Star)
                    </label>
                  </div>
                  <span className="font-mono text-sm font-bold text-[#3b82f6] bg-[#0d1017] px-3 py-1 border border-[#222735]">
                    {acUnits} Units (~{acLoadWatts} W continuous)
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="4"
                  step="1"
                  value={acUnits}
                  onChange={(e) => setAcUnits(Number(e.target.value))}
                  className="w-full h-1.5 bg-[#222735] accent-[#3b82f6] rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-mono text-[#6c7285] mt-1">
                  <span>0 (Fans Only)</span>
                  <span>1 Bedroom AC</span>
                  <span>2 Bedrooms</span>
                  <span>4 Master Suites</span>
                </div>
              </div>

              {/* Toggles: Refrigerator, Water Pump, Home Office */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setRefrigerator(!refrigerator)}
                  className={`p-4 text-left border transition-all ${
                    refrigerator
                      ? 'bg-[#1e2330] border-[#f59e0b] text-[#ffffff]'
                      : 'bg-[#181b25]/50 border-[#222735] text-[#6c7285]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="material-symbols-outlined text-lg">kitchen</span>
                    <span
                      className={`w-3 h-3 rounded-full ${
                        refrigerator ? 'bg-[#f59e0b]' : 'bg-[#3b4252]'
                      }`}
                    />
                  </div>
                  <span className="text-xs font-semibold block">Double-Door Refrigerator</span>
                  <span className="text-[10px] font-mono text-[#9aa0b0] block mt-0.5">
                    {refrigerator ? '+180 W draw' : 'Excluded'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setWaterPump(!waterPump)}
                  className={`p-4 text-left border transition-all ${
                    waterPump
                      ? 'bg-[#1e2330] border-[#3b82f6] text-[#ffffff]'
                      : 'bg-[#181b25]/50 border-[#222735] text-[#6c7285]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="material-symbols-outlined text-lg">water_drop</span>
                    <span
                      className={`w-3 h-3 rounded-full ${
                        waterPump ? 'bg-[#3b82f6]' : 'bg-[#3b4252]'
                      }`}
                    />
                  </div>
                  <span className="text-xs font-semibold block">Submersible Well Pump</span>
                  <span className="text-[10px] font-mono text-[#9aa0b0] block mt-0.5">
                    {waterPump ? '1 HP Daily Fill' : 'Excluded'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setHomeOffice(!homeOffice)}
                  className={`p-4 text-left border transition-all ${
                    homeOffice
                      ? 'bg-[#1e2330] border-[#10b981] text-[#ffffff]'
                      : 'bg-[#181b25]/50 border-[#222735] text-[#6c7285]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="material-symbols-outlined text-lg">router</span>
                    <span
                      className={`w-3 h-3 rounded-full ${
                        homeOffice ? 'bg-[#10b981]' : 'bg-[#3b4252]'
                      }`}
                    />
                  </div>
                  <span className="text-xs font-semibold block">Fiber Wi-Fi &amp; Home Work</span>
                  <span className="text-[10px] font-mono text-[#9aa0b0] block mt-0.5">
                    {homeOffice ? '+120 W Router/Laptops' : 'Excluded'}
                  </span>
                </button>
              </div>

              {/* Target Autonomy Duration Slider */}
              <div className="bg-[#181b25]/80 border border-[#222735] p-4 sm:p-5">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#e0e3eb] text-xl">schedule</span>
                    <label className="text-sm font-semibold text-[#ffffff]">
                      Target Autonomy Window During Grid Failure
                    </label>
                  </div>
                  <span className="font-mono text-sm font-bold text-[#ffffff] bg-[#0d1017] px-3 py-1 border border-[#222735]">
                    {targetAutonomyHours} Hours Continuous
                  </span>
                </div>
                <input
                  type="range"
                  min="4"
                  max="24"
                  step="2"
                  value={targetAutonomyHours}
                  onChange={(e) => setTargetAutonomyHours(Number(e.target.value))}
                  className="w-full h-1.5 bg-[#222735] accent-[#e0e3eb] rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-mono text-[#6c7285] mt-1">
                  <span>4h (Evening Surge)</span>
                  <span>8h (Overnight Outage)</span>
                  <span>14h (Monsoon Blackout)</span>
                  <span>24h (Full Independence)</span>
                </div>
              </div>
            </div>

            {/* Right Column: Live Calculated Blueprint Card */}
            <div className="lg:col-span-5 bg-[#0e111a] border border-[#222735] p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-[#222735]">
                  <span className="text-xs font-mono text-[#f59e0b] uppercase tracking-wider">
                    CALCULATED SYSTEM SIZING
                  </span>
                  <span className="text-[10px] font-mono text-[#10b981] bg-[#10b981]/10 px-2 py-0.5 border border-[#10b981]/30">
                    REAL-TIME TELEMETRY
                  </span>
                </div>

                <div className="mt-6 space-y-4">
                  <div>
                    <span className="text-xs text-[#6c7285] block font-mono">CONTINUOUS POWER DRAW</span>
                    <span className="text-3xl font-display font-bold text-[#ffffff]">
                      {(continuousWatts / 1000).toFixed(2)}{' '}
                      <span className="text-sm font-normal text-[#9aa0b0]">kW Average</span>
                    </span>
                  </div>

                  <div>
                    <span className="text-xs text-[#6c7285] block font-mono">
                      MINIMUM STORAGE CAPACITY REQUIRED (90% DoD)
                    </span>
                    <span className="text-4xl font-display font-bold text-[#f59e0b]">
                      {totalKwhRequired}{' '}
                      <span className="text-base font-normal text-[#9aa0b0]">kWh Usable</span>
                    </span>
                  </div>

                  <div className="p-3 bg-[#181b25] border border-[#222735] space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-[#9aa0b0]">Recommended Bank:</span>
                      <span className="font-semibold text-[#ffffff] font-mono">{recommendedBatSize}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#9aa0b0]">Cell Chemistry:</span>
                      <span className="text-[#ffffff] font-mono">Grade-A Prismatic LiFePO4</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#9aa0b0]">Inverter Pairing:</span>
                      <span className="text-[#f59e0b] font-mono">
                        {continuousWatts > 4500 ? 'LUXEL HyperSync 10kW' : 'LUXEL HyperSync 6kW'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#9aa0b0]">KSEB Net-Meter Synergies:</span>
                      <span className="text-[#10b981] font-mono">Day PV Export + Night Battery</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#222735] space-y-2">
                <button
                  type="button"
                  onClick={handleSendBatteryCalcToWhatsApp}
                  className="w-full py-3.5 px-4 bg-[#10b981] hover:bg-[#059669] text-white font-bold text-sm tracking-wide uppercase transition-colors flex items-center justify-center gap-2 shadow-lg cursor-pointer"
                >
                  <span className="material-symbols-outlined text-lg">chat</span>
                  Send Configuration to WhatsApp
                </button>
                <button
                  type="button"
                  onClick={onOpenAudit}
                  className="w-full py-2.5 px-4 bg-[#181b25] hover:bg-[#222735] text-[#ffffff] font-mono text-xs uppercase tracking-wider transition-colors border border-[#222735] cursor-pointer"
                >
                  Or Open Detailed Quote Form
                </button>
                <span className="text-[11px] text-center block text-[#6c7285] mt-1 font-mono">
                  Includes physical LT panel inspection &amp; roof shade LiDAR scan
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Inverter Power Conversion Lineup */}
      <section className="py-16 px-4 sm:px-6 lg:px-10 max-w-[1536px] mx-auto border-b border-[#222735]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-[#f59e0b] font-mono text-xs uppercase tracking-wider block">
              POWER ELECTRONICS &amp; TOPOLOGIES
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#ffffff] mt-1 uppercase">
              Grid-Interactive &amp; Hybrid Inverter Series
            </h2>
            <p className="text-sm text-[#9aa0b0] mt-1 max-w-2xl">
              Engineered with dual independent MPPT trackers, high ambient heat dissipation channels,
              and full compatibility with Kerala State Electricity Board safety regulations.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'ALL', label: 'All Inverters' },
              { id: 'HYBRID_PCS', label: 'Hybrid PCS' },
              { id: 'STRING_GRID', label: 'On-Grid String' },
              { id: 'MICRO', label: 'Microinverter' },
              { id: 'PUMP_VFD', label: 'Solar VFD' }
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3 py-1.5 text-xs font-mono transition-colors border cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-[#f59e0b] text-[#0a0c10] border-[#f59e0b] font-bold'
                    : 'bg-[#181b25] text-[#9aa0b0] border-[#222735] hover:text-[#ffffff]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Catalog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredInverters.map((inv) => (
            <div
              key={inv.id}
              className="bg-[#12151e] border border-[#222735] p-6 sm:p-8 hover:border-[#f59e0b]/50 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-[#222735]">
                  <span className="text-xs font-mono text-[#f59e0b] uppercase tracking-wider">
                    {inv.voltageTier}
                  </span>
                  <span className="text-xs font-mono text-[#9aa0b0] bg-[#181b25] px-2 py-0.5 border border-[#222735]">
                    {inv.warranty}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-[#ffffff] mt-4">{inv.name}</h3>
                <p className="text-xs text-[#9aa0b0] mt-1 leading-relaxed">{inv.tagline}</p>

                {/* Specs Grid */}
                <div className="grid grid-cols-2 gap-2 mt-5 py-4 border-y border-[#1e2330] text-xs font-mono">
                  <div>
                    <span className="text-[#6c7285] block text-[11px]">RATED CAPACITY</span>
                    <span className="text-[#ffffff] font-semibold">{inv.powerRating}</span>
                  </div>
                  <div>
                    <span className="text-[#6c7285] block text-[11px]">PEAK EFFICIENCY</span>
                    <span className="text-[#f59e0b] font-semibold">{inv.efficiency}</span>
                  </div>
                  {inv.specs.map((spec, i) => (
                    <div key={i}>
                      <span className="text-[#6c7285] block text-[11px]">{spec.label.toUpperCase()}</span>
                      <span className="text-[#ffffff]">{spec.value}</span>
                    </div>
                  ))}
                </div>

                {/* Features List */}
                <ul className="mt-5 space-y-2 text-xs text-[#c5c8d6]">
                  {inv.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-[#f59e0b] text-base shrink-0 mt-0.5">
                        check_circle
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-4 border-t border-[#222735] flex items-center justify-between">
                <span className="text-[11px] font-mono text-[#6c7285]">KSEB CEA (2019) VERIFIED</span>
                <button
                  type="button"
                  onClick={onOpenAudit}
                  className="px-4 py-2 bg-[#181b25] hover:bg-[#f59e0b] hover:text-[#0a0c10] text-[#ffffff] text-xs font-semibold uppercase tracking-wider transition-colors border border-[#222735] cursor-pointer"
                >
                  Configure For Rooftop
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. LiFePO4 Storage Battery Bank Showcase */}
      <section className="py-16 px-4 sm:px-6 lg:px-10 max-w-[1536px] mx-auto border-b border-[#222735]">
        <div className="mb-10">
          <span className="text-[#f59e0b] font-mono text-xs uppercase tracking-wider block">
            ENERGY STORAGE CAPABILITY
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#ffffff] mt-1 uppercase">
            Architectural Prismatic LiFePO4 Battery Banks
          </h2>
          <p className="text-sm text-[#9aa0b0] mt-1 max-w-3xl">
            Why Kerala homes require lithium over lead-acid: Tubular batteries emit corrosive acid
            fumes, suffer from rapid thermal degradation above 35°C, and provide only 1,200 cycles.
            LUXEL LiFePO4 systems deliver 6,500+ cycles with zero maintenance and sealed wall mounting.
          </p>
        </div>

        {/* Battery Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BATTERY_MODULES.map((bat) => (
            <div
              key={bat.id}
              className="bg-[#12151e] border border-[#222735] p-6 hover:border-[#f59e0b] transition-all flex flex-col justify-between relative group"
            >
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-[#222735]">
                  <span className="text-xs font-mono text-[#f59e0b] uppercase">{bat.voltageType}</span>
                  <span className="text-[10px] font-mono bg-[#181b25] text-[#9aa0b0] px-2 py-0.5 border border-[#222735]">
                    {bat.wallOrRack}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-[#ffffff] mt-4">{bat.name}</h3>
                <p className="text-xs text-[#f59e0b] font-mono mt-1">{bat.chemistry}</p>

                <div className="my-5 p-4 bg-[#0a0c10] border border-[#1e2330] space-y-2 text-xs font-mono">
                  <div className="flex justify-between">
                    <span className="text-[#6c7285]">USABLE CAPACITY:</span>
                    <span className="text-[#ffffff] font-bold">{bat.usableCapacity}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6c7285]">CYCLE LIFETIME:</span>
                    <span className="text-[#10b981] font-bold">{bat.cycleLife}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6c7285]">DISCHARGE DEPTH:</span>
                    <span className="text-[#ffffff]">{bat.depthOfDischarge}</span>
                  </div>
                </div>

                <div className="p-3 bg-[#181b25] border-l-2 border-[#f59e0b] text-xs text-[#9aa0b0]">
                  <p>{bat.highlight}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#1e2330]">
                  <span className="text-[10px] font-mono text-[#6c7285] block">CERTIFICATIONS</span>
                  <span className="text-xs font-mono text-[#c5c8d6]">{bat.safetyCert}</span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#222735]">
                <button
                  type="button"
                  onClick={onOpenAudit}
                  className="w-full py-2.5 bg-[#181b25] group-hover:bg-[#f59e0b] group-hover:text-[#0a0c10] text-[#ffffff] text-xs font-bold uppercase tracking-wider transition-colors border border-[#222735] cursor-pointer"
                >
                  Reserve Battery Bank
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Chemistry Comparison Matrix (LiFePO4 vs Tubular Lead-Acid) */}
      <section className="py-16 px-4 sm:px-6 lg:px-10 max-w-[1536px] mx-auto">
        <div className="mb-8">
          <span className="text-[#f59e0b] font-mono text-xs uppercase tracking-wider block">
            ELECTROCHEMICAL COMPARISON
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#ffffff] mt-1 uppercase">
            Lithium Iron Phosphate (LiFePO4) vs Traditional Lead-Acid
          </h2>
          <p className="text-sm text-[#9aa0b0] mt-1">
            Understanding why conventional inverter batteries fail in Kerala conditions within 3 years.
          </p>
        </div>

        <div className="overflow-x-auto border border-[#222735] bg-[#12151e]">
          <table className="w-full min-w-[700px] text-left text-xs font-mono">
            <thead className="bg-[#181b25] text-[#9aa0b0] uppercase border-b border-[#222735]">
              <tr>
                <th className="p-4">Parameter</th>
                <th className="p-4 text-[#f59e0b]">LUXEL LiFePO4 Prismatic</th>
                <th className="p-4 text-[#9aa0b0]">Conventional Tall Tubular Lead-Acid</th>
                <th className="p-4 text-[#ffffff]">Engineering Impact</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1e2330] text-[#c5c8d6]">
              <tr>
                <td className="p-4 font-semibold text-[#ffffff]">Cycle Life @ 80% DoD</td>
                <td className="p-4 text-[#10b981] font-bold">6,500 – 8,000 Cycles</td>
                <td className="p-4 text-[#ef4444]">1,200 – 1,500 Cycles</td>
                <td className="p-4">LiFePO4 lasts 15+ years vs replacing lead-acid every 3 years</td>
              </tr>
              <tr>
                <td className="p-4 font-semibold text-[#ffffff]">Roundtrip Efficiency</td>
                <td className="p-4 text-[#10b981] font-bold">95.0% – 96.5%</td>
                <td className="p-4 text-[#ef4444]">75.0% – 80.0%</td>
                <td className="p-4">Zero wasted energy lost as parasitic boiling heat</td>
              </tr>
              <tr>
                <td className="p-4 font-semibold text-[#ffffff]">Maintenance &amp; Distilled Water</td>
                <td className="p-4 text-[#10b981] font-bold">Zero (Hermetically Sealed)</td>
                <td className="p-4 text-[#ef4444]">Bi-monthly water top-ups required</td>
                <td className="p-4">No acid spill hazard or corrosive fumes in living spaces</td>
              </tr>
              <tr>
                <td className="p-4 font-semibold text-[#ffffff]">High Ambient Temp Tolerance</td>
                <td className="p-4 text-[#10b981] font-bold">Up to 55°C without derating</td>
                <td className="p-4 text-[#ef4444]">Severe sulfation above 35°C</td>
                <td className="p-4">Engineered for humid coastal Kerala utility rooms</td>
              </tr>
              <tr>
                <td className="p-4 font-semibold text-[#ffffff]">BMS Closed-Loop CAN-Bus</td>
                <td className="p-4 text-[#10b981] font-bold">Integrated Cell-Level BMS</td>
                <td className="p-4 text-[#ef4444]">None (Voltage guess estimation)</td>
                <td className="p-4">Prevents single-cell overcharging and ensures microsecond cutoff</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Action Footnote */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 p-6 bg-[#181b25] border border-[#222735]">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-[#f59e0b] text-2xl">shield_with_heart</span>
            <div>
              <span className="text-sm font-bold text-[#ffffff] block">
                Upgrading an Existing Solar Inverter or Lead-Acid Battery?
              </span>
              <span className="text-xs text-[#9aa0b0]">
                We retrofit high-voltage LiFePO4 banks to existing off-grid and on-grid solar plants across Kerala.
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenAudit}
            className="px-6 py-3 bg-[#f59e0b] text-[#0a0c10] font-bold text-xs uppercase tracking-wider hover:bg-[#d97706] transition-colors shrink-0 cursor-pointer"
          >
            Request Retrofit Assessment
          </button>
        </div>
      </section>
    </div>
  );
};
