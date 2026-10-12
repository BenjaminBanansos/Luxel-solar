import React, { useState } from 'react';
import {
  TOPOLOGIES,
  RESIDENTIAL_TIERS,
  KERALA_DISTRICTS,
  IMAGES
} from '../../data/solarData';
import { ModalData, TopologyItem } from '../../types';
import { getWhatsAppUrl, openWhatsAppMessage } from '../../utils/whatsapp';

interface SolarSystemsScreenProps {
  onOpenModal: (data: ModalData) => void;
  onOpenAudit: () => void;
}

export const SolarSystemsScreen: React.FC<SolarSystemsScreenProps> = ({
  onOpenModal,
  onOpenAudit
}) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'ongrid' | 'hybrid' | 'offgrid'>('all');

  // Feasibility form state
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [district, setDistrict] = useState('');
  const [facilityType, setFacilityType] = useState('Residential Villa');
  const [avgBill, setAvgBill] = useState('');
  const [preferredTopology, setPreferredTopology] = useState('Hybrid (Battery Backup + Net-Meter)');
  const [selectedTier, setSelectedTier] = useState<string | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [generationForecast, setGenerationForecast] = useState<null | {
    kw: number;
    dailyKwh: string;
    annualSavings: string;
    subsidy: string;
  }>(null);

  const filteredTopologies =
    activeFilter === 'all'
      ? TOPOLOGIES
      : TOPOLOGIES.filter((t) => t.id === activeFilter);

  const handleOpenTopologyModal = (item: TopologyItem) => {
    onOpenModal({
      isOpen: true,
      title: item.modalTitle,
      subtitle: item.modalSubtitle,
      efficiency: item.efficiency,
      description: item.detailedOverview,
      certifications: item.certifications,
      protection: item.protection
    });
  };

  const handleSelectTier = (tierKw: number) => {
    setSelectedTier(`${tierKw} kW`);
    // Pre-calculate based on tier
    const estDaily = (tierKw * 4.2).toFixed(1);
    const estMonthlyBill = Math.round(tierKw * 4.2 * 30 * 7.5);
    setAvgBill(estMonthlyBill.toString());
    const formElem = document.getElementById('assessment-section');
    if (formElem) {
      formElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleFeasibilitySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const billNum = Number(avgBill) || 6000;
    const estKw = Math.max(3, Math.min(25, Math.round(billNum / 1200)));
    const dailyKwh = `${(estKw * 4.2).toFixed(0)} - ${(estKw * 4.8).toFixed(0)} kWh`;
    const annualSavings = `₹${Math.round(billNum * 12 * 0.9).toLocaleString('en-IN')}`;
    const subsidy = estKw <= 3 ? '₹78,000 Direct DBT' : '₹78,000 Capped (PM Surya Ghar)';

    setGenerationForecast({
      kw: estKw,
      dailyKwh,
      annualSavings,
      subsidy
    });

    const waMessage = `*LUXEL SOLAR // FEASIBILITY & SUBSIDY ASSESSMENT*
👤 *Client:* ${fullName || 'Rooftop Owner'}
📞 *Phone:* ${phone || 'Not provided'}
📍 *District:* ${district || 'Kerala'}
🏢 *Installation Type:* ${facilityType}
⚡ *Monthly KSEB Bill:* ₹${billNum.toLocaleString('en-IN')}
🔧 *Preferred Topology:* ${preferredTopology}

📊 *GENERATION FORECAST:*
• Calculated Capacity: ${estKw} kWp
• Est. Daily Generation: ${dailyKwh}
• Annual Cash Savings: ${annualSavings}
• Central Subsidy: ${subsidy}

Please send me the formal proposal and schedule an on-site structural audit.`;

    openWhatsAppMessage(waMessage);
    setFormSubmitted(true);
  };

  return (
    <div className="flex flex-col w-full">
      {/* SECTION 01: HERO & METRICS RIBBON */}
      <section className="w-full px-4 sm:px-6 lg:px-10 pt-8 pb-14 max-w-[1536px] mx-auto">
        <div className="flex flex-col space-y-6">
          {/* Breadcrumb Kicker */}
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-[#ffba44]"></span>
            <span className="font-mono text-[10px] text-[#45464b] uppercase tracking-widest">
              [ TECHNICAL PORTFOLIO // KERALA RENEWABLE GRID STANDARDS ]
            </span>
          </div>

          {/* Headline & Subhead Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-4">
            <div className="lg:col-span-7">
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#000000] tracking-tighter uppercase font-normal leading-[1.08]">
                Engineered Solar<br className="hidden sm:inline" /> Topologies.
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="font-sans text-base sm:text-lg text-[#45464b] leading-relaxed font-light">
                Custom-calibrated On-Grid, Hybrid, and Off-Grid photovoltaic architectures engineered specifically for Kerala’s heavy monsoon precipitation, maritime saline atmosphere, and strict KSEB net-metering technical standards.
              </p>
            </div>
          </div>

          {/* Key Metrics Ribbon */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 bg-[#f3f3f5] p-5 sm:p-8 rounded-xl border border-[#e2e2e4] shadow-xs">
            <div className="flex flex-col space-y-1">
              <span className="font-mono text-[10px] sm:text-xs text-[#45464b] uppercase">
                GRID COMPLIANCE
              </span>
              <span className="font-display text-3xl sm:text-4xl text-[#000000] font-semibold">
                100%
              </span>
              <span className="font-sans text-xs text-[#45464b]">Bilateral Sync with KSEB</span>
            </div>

            <div className="flex flex-col space-y-1">
              <span className="font-mono text-[10px] sm:text-xs text-[#45464b] uppercase">
                CAPITAL RECOVERY
              </span>
              <span className="font-display text-3xl sm:text-4xl text-[#000000] font-semibold">
                3.2 - 3.8 <span className="text-sm font-normal text-[#76777c]">YRS</span>
              </span>
              <span className="font-sans text-xs text-[#45464b]">Amortized domestic index</span>
            </div>

            <div className="flex flex-col space-y-1">
              <span className="font-mono text-[10px] sm:text-xs text-[#45464b] uppercase">
                CUTOVER LATENCY
              </span>
              <span className="font-display text-3xl sm:text-4xl text-[#805600] font-semibold">
                &lt; 10 <span className="text-sm font-normal text-[#76777c]">MS</span>
              </span>
              <span className="font-sans text-xs text-[#45464b]">Zero-flicker UPS switching</span>
            </div>

            <div className="flex flex-col space-y-1">
              <span className="font-mono text-[10px] sm:text-xs text-[#45464b] uppercase">
                CELL LONGEVITY
              </span>
              <span className="font-display text-3xl sm:text-4xl text-[#000000] font-semibold">
                25+ <span className="text-sm font-normal text-[#76777c]">YRS</span>
              </span>
              <span className="font-sans text-xs text-[#45464b]">Linear degradation guarantee</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02: SYSTEM TOPOLOGIES DEEP DIVE (INTERACTIVE) */}
      <section className="w-full px-4 sm:px-6 lg:px-10 py-16 bg-white border-y border-[#e2e2e4] shadow-xs">
        <div className="max-w-[1536px] mx-auto flex flex-col space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-[10px] text-[#805600] uppercase tracking-widest block mb-1">
                ELECTRICAL ARCHITECTURE // 01-03
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-[#000000] uppercase font-normal">
                Core Grid Topologies
              </h2>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-1 bg-[#f3f3f5] p-1.5 rounded-lg border border-[#e2e2e4] max-w-full overflow-x-auto">
              <button
                onClick={() => setActiveFilter('all')}
                className={`px-3 py-1.5 rounded font-mono text-xs uppercase transition-all cursor-pointer ${
                  activeFilter === 'all'
                    ? 'bg-[#000000] text-white shadow-xs'
                    : 'text-[#45464b] hover:text-[#000000]'
                }`}
              >
                All Architectures
              </button>
              <button
                onClick={() => setActiveFilter('ongrid')}
                className={`px-3 py-1.5 rounded font-mono text-xs uppercase transition-all cursor-pointer ${
                  activeFilter === 'ongrid'
                    ? 'bg-[#000000] text-white shadow-xs'
                    : 'text-[#45464b] hover:text-[#000000]'
                }`}
              >
                01 On-Grid
              </button>
              <button
                onClick={() => setActiveFilter('hybrid')}
                className={`px-3 py-1.5 rounded font-mono text-xs uppercase transition-all cursor-pointer ${
                  activeFilter === 'hybrid'
                    ? 'bg-[#000000] text-white shadow-xs'
                    : 'text-[#45464b] hover:text-[#000000]'
                }`}
              >
                02 Hybrid
              </button>
              <button
                onClick={() => setActiveFilter('offgrid')}
                className={`px-3 py-1.5 rounded font-mono text-xs uppercase transition-all cursor-pointer ${
                  activeFilter === 'offgrid'
                    ? 'bg-[#000000] text-white shadow-xs'
                    : 'text-[#45464b] hover:text-[#000000]'
                }`}
              >
                03 Off-Grid
              </button>
            </div>
          </div>

          {/* Bento Grid Topologies */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
            {filteredTopologies.map((item) => {
              const isHybrid = item.isFlagship;
              return (
                <div
                  key={item.id}
                  className={`flex flex-col justify-between p-6 sm:p-8 rounded-xl transition-all duration-300 ${
                    isHybrid
                      ? 'lg:col-span-4 bg-[#181b25] text-white shadow-xl relative overflow-hidden border border-[#2f3132]'
                      : 'lg:col-span-4 bg-[#f3f3f5] text-[#1a1c1d] border border-[#e2e2e4] hover:shadow-md'
                  }`}
                >
                  {isHybrid && (
                    <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#ffba44]/15 rounded-full blur-2xl pointer-events-none"></div>
                  )}

                  <div className="space-y-4 relative z-10">
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-mono text-[10px] tracking-wider uppercase ${
                          isHybrid ? 'text-[#ffba44]' : 'text-[#45464b]'
                        }`}
                      >
                        {item.archCode}
                      </span>
                      {isHybrid ? (
                        <div className="flex items-center gap-1 px-2 py-0.5 bg-[#805600] text-white rounded">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#ffba44] animate-pulse"></span>
                          <span className="font-mono text-[10px] uppercase font-semibold">
                            FLAGSHIP
                          </span>
                        </div>
                      ) : (
                        <span className="px-2 py-0.5 bg-[#e8e8ea] text-[#000000] font-mono text-[10px] uppercase rounded">
                          {item.badge}
                        </span>
                      )}
                    </div>

                    <h3
                      className={`font-display text-2xl uppercase font-normal ${
                        isHybrid ? 'text-white' : 'text-[#000000]'
                      }`}
                    >
                      {item.title}
                    </h3>

                    <p
                      className={`font-sans text-sm leading-relaxed ${
                        isHybrid ? 'text-[#808390]' : 'text-[#45464b]'
                      }`}
                    >
                      {item.description}
                    </p>

                    {/* Data Metrics Box */}
                    <div className="space-y-2 pt-2">
                      {item.specs.map((spec, sidx) => (
                        <div
                          key={sidx}
                          className={`flex justify-between font-mono text-xs py-1.5 px-3 rounded ${
                            isHybrid
                              ? 'bg-white/10 text-white'
                              : 'bg-white text-[#1a1c1d] border border-[#e2e2e4]'
                          }`}
                        >
                          <span
                            className={
                              isHybrid ? 'text-[#808390] uppercase' : 'text-[#45464b] uppercase'
                            }
                          >
                            {spec.label}
                          </span>
                          <span
                            className={`font-semibold ${
                              spec.highlight
                                ? isHybrid
                                  ? 'text-[#ffba44]'
                                  : 'text-[#805600]'
                                : spec.tertiary
                                ? 'text-[#4edea3]'
                                : isHybrid
                                ? 'text-white'
                                : 'text-[#000000]'
                            }`}
                          >
                            {spec.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 relative z-10">
                    <button
                      onClick={() => handleOpenTopologyModal(item)}
                      className={`w-full py-2.5 px-4 rounded font-mono text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                        isHybrid
                          ? 'bg-[#ffddaf] text-[#281800] hover:bg-[#ffba44] font-semibold'
                          : 'bg-[#e2e2e4] hover:bg-[#000000] hover:text-white text-[#000000]'
                      }`}
                    >
                      <span>
                        {isHybrid ? 'Configure Hybrid System' : 'Technical Specs'}
                      </span>
                      <span className="material-symbols-outlined text-[16px]">
                        {isHybrid ? 'bolt' : 'chevron_right'}
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 03: STANDARDIZED RESIDENTIAL TIERS */}
      <section className="w-full px-4 sm:px-6 lg:px-10 py-20 max-w-[1536px] mx-auto">
        <div className="flex flex-col space-y-12">
          {/* Architectural Showcase Banner */}
          <div className="relative w-full h-80 md:h-96 rounded-2xl overflow-hidden shadow-lg border border-[#e2e2e4]">
            <img
              src={IMAGES.RESIDENTIAL_VILLA_ROOFTOP}
              alt="High-end modern tropical Kerala architectural residence with sleek matte black solar panels"
              className="w-full h-full object-cover transform hover:scale-102 transition-transform duration-700"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-6 sm:p-10 text-white">
              <div className="max-w-2xl space-y-2">
                <span className="font-mono text-[10px] text-[#ffba44] uppercase tracking-wider">
                  [ PRECISION RESIDENTIAL INTEGRATION ]
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-normal uppercase text-white">
                  Architectural Cohesion for Kerala Rooftops
                </h3>
                <p className="font-sans text-sm sm:text-base text-gray-200 font-light leading-relaxed">
                  Sloped Mangalore tile mounts, flat terrace wind-elevated structures, and hurricane-rated anodized aluminum racking certified for coastal gusts up to 160 km/h.
                </p>
              </div>
            </div>
          </div>

          {/* Tiers Heading */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-[10px] text-[#805600] uppercase tracking-widest block mb-1">
                DOMESTIC CAPACITY MATRIX // KSEB LT-I
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-[#000000] uppercase">
                Standardized Residential Tiers
              </h2>
            </div>
            <p className="font-sans text-xs sm:text-sm text-[#45464b] max-w-md font-light leading-relaxed">
              Pre-engineered configurations matched to KSEB sanctioned load parameters and the central PM Surya Ghar Muft Bijli Yojana subsidy regime.
            </p>
          </div>

          {/* Four Tier Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {RESIDENTIAL_TIERS.map((tier, idx) => (
              <div
                key={idx}
                className={`flex flex-col justify-between bg-white p-6 sm:p-8 rounded-xl border border-[#e2e2e4] transition-all hover:shadow-md relative overflow-hidden ${
                  tier.recommended ? 'ring-2 ring-[#000000]' : ''
                }`}
              >
                {tier.recommended && (
                  <div className="absolute top-0 right-0 bg-[#000000] text-white px-3 py-1 font-mono text-[9px] uppercase tracking-wider font-semibold">
                    RECOMMENDED
                  </div>
                )}

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#805600] font-semibold uppercase">
                      {tier.tierNumber}
                    </span>
                    <span className="px-2 py-0.5 bg-[#f3f3f5] font-mono text-[10px] uppercase text-[#000000] rounded">
                      {tier.phaseLabel}
                    </span>
                  </div>

                  <div>
                    <div className="flex items-baseline gap-1">
                      <span className="font-display text-5xl text-[#000000] font-normal">
                        {tier.capacityKw.toFixed(1)}
                      </span>
                      <span className="font-display text-xl text-[#76777c] uppercase font-medium">
                        kW
                      </span>
                    </div>
                    <span className="font-sans text-xs text-[#45464b] block mt-1">
                      {tier.subtitle}
                    </span>
                  </div>

                  <div className="space-y-2 pt-2 text-xs font-sans text-[#1a1c1d] border-t border-[#edeef0]">
                    <div className="flex justify-between py-1">
                      <span className="text-[#45464b]">Daily Generation:</span>
                      <span className="font-semibold">{tier.dailyGeneration}</span>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-[#45464b]">Roof Footprint:</span>
                      <span className="font-semibold">{tier.roofFootprint}</span>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-[#45464b]">Central Subsidy:</span>
                      <span className="font-semibold text-[#805600]">
                        {tier.centralSubsidy}
                      </span>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-[#45464b]">{tier.highlightMetaLabel}</span>
                      <span className="font-semibold">{tier.highlightMetaValue}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-6">
                  <button
                    onClick={() => handleSelectTier(tier.capacityKw)}
                    className={`w-full py-2.5 px-4 rounded font-mono text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                      tier.recommended
                        ? 'bg-[#000000] hover:bg-[#181b25] text-white'
                        : 'bg-[#f3f3f5] hover:bg-[#000000] hover:text-white text-[#000000]'
                    }`}
                  >
                    <span>Select {tier.capacityKw} kW Tier</span>
                    <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 04: COMMERCIAL & INDUSTRIAL (HT) ENGINEERING */}
      <section className="w-full px-4 sm:px-6 lg:px-10 py-20 bg-[#f3f3f5] border-y border-[#e2e2e4]">
        <div className="max-w-[1536px] mx-auto flex flex-col space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Visual Case Study */}
            <div className="lg:col-span-5 relative h-80 lg:h-[450px] rounded-2xl overflow-hidden shadow-md border border-[#e2e2e4]">
              <img
                src={IMAGES.KOCHI_COLD_STORAGE_INDUSTRIAL}
                alt="Monolithic industrial rooftop solar facility in Kochi Kerala"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute bottom-0 inset-x-0 bg-[#000000]/85 p-5 text-white backdrop-blur-xs">
                <span className="font-mono text-[10px] text-[#ffba44] uppercase tracking-wider block">
                  CASE STUDY // KOCHI COLD-STORAGE HUB
                </span>
                <p className="font-sans text-xs text-gray-200 mt-1">
                  120 kWp Zero-Export Synchronized Installation. Offset ₹1,42,000 monthly utility overhead.
                </p>
              </div>
            </div>

            {/* C&I Engine Content */}
            <div className="lg:col-span-7 flex flex-col space-y-6">
              <span className="font-mono text-[10px] text-[#805600] uppercase tracking-widest">
                [ ENTERPRISE ENERGY PORTFOLIO // LT-IV & HT ]
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-[#000000] uppercase font-normal leading-tight">
                Commercial & High-Tension (HT) Engineering
              </h2>
              <p className="font-sans text-base text-[#45464b] font-light leading-relaxed">
                Targeted tariff mitigation for private hospitals, multi-specialty clinics, engineering academies, food packaging units, and industrial retail hubs burdened by high KSEB demand charges and peak ToD billing rates.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                <div className="bg-white p-4 rounded-xl border border-[#e2e2e4] shadow-xs">
                  <span className="font-display text-2xl sm:text-3xl text-[#000000] font-semibold block">
                    40%
                  </span>
                  <span className="font-mono text-[11px] text-[#1a1c1d] font-semibold uppercase mt-1 block">
                    Accelerated Depreciation
                  </span>
                  <p className="font-sans text-xs text-[#45464b] mt-1">
                    Tax savings benefit via Section 32 of Indian Income Tax Act in FY1.
                  </p>
                </div>

                <div className="bg-white p-4 rounded-xl border border-[#e2e2e4] shadow-xs">
                  <span className="font-display text-2xl sm:text-3xl text-[#805600] font-semibold block">
                    &lt; 3.0
                  </span>
                  <span className="font-mono text-[11px] text-[#1a1c1d] font-semibold uppercase mt-1 block">
                    Years Payback Window
                  </span>
                  <p className="font-sans text-xs text-[#45464b] mt-1">
                    Full capital amortization achieved on HT industrial tariff rates.
                  </p>
                </div>

                <div className="bg-white p-4 rounded-xl border border-[#e2e2e4] shadow-xs">
                  <span className="font-display text-2xl sm:text-3xl text-[#000000] font-semibold block">
                    0.0 kW
                  </span>
                  <span className="font-mono text-[11px] text-[#1a1c1d] font-semibold uppercase mt-1 block">
                    Demand Spike Penalty
                  </span>
                  <p className="font-sans text-xs text-[#45464b] mt-1">
                    Active peak shaving prevents costly KSEB contract penalty fees.
                  </p>
                </div>
              </div>

              {/* Technical Certifications */}
              <div className="space-y-2 pt-1 font-sans text-xs text-[#1a1c1d]">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#805600] text-[20px]">
                    verified
                  </span>
                  <span>
                    <strong>CEIG Electrical Inspectorate Cleared:</strong> Complete drawing approvals, transformer sync, and safety filings handled end-to-end.
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#805600] text-[20px]">
                    verified
                  </span>
                  <span>
                    <strong>Zero-Export Relay Option:</strong> Allows high-capacity solar without waiting for transformer quota availability.
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => {
                    setFacilityType('Commercial / Factory');
                    const formElem = document.getElementById('assessment-section');
                    if (formElem) formElem.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-6 py-3.5 bg-[#000000] hover:bg-[#181b25] text-white rounded font-mono text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Request Industrial Feasibility Audit</span>
                  <span className="material-symbols-outlined text-[16px]">domain</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 05: TOPOLOGICAL COMPARISON MATRIX */}
      <section className="w-full px-4 sm:px-6 lg:px-10 py-20 bg-white border-b border-[#e2e2e4]">
        <div className="max-w-[1536px] mx-auto flex flex-col space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-[10px] text-[#805600] uppercase tracking-widest block mb-1">
                TECHNICAL SPECIFICATIONS // COMPARISON
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-[#000000] uppercase">
                Topological Comparison Matrix
              </h2>
            </div>
            <span className="font-mono text-xs text-[#45464b] uppercase">
              [ KSEB REGULATORY FRAMEWORK 2025 ]
            </span>
          </div>

          {/* Comparison Table */}
          <div className="w-full overflow-x-auto bg-[#f9f9fb] rounded-xl border border-[#e2e2e4] p-2 sm:p-4 shadow-xs">
            <table className="w-full text-left border-collapse min-w-[720px]">
              <thead>
                <tr className="bg-[#edeef0] text-[#1a1c1d] font-mono text-xs uppercase">
                  <th className="p-4">Parameter</th>
                  <th className="p-4">01 // On-Grid System</th>
                  <th className="p-4 bg-[#e2e2e4] text-[#000000] font-semibold">
                    02 // Hybrid System (Recommended)
                  </th>
                  <th className="p-4">03 // Off-Grid Microgrid</th>
                </tr>
              </thead>
              <tbody className="font-sans text-xs sm:text-sm text-[#1a1c1d] divide-y divide-[#e2e2e4]">
                <tr className="bg-white hover:bg-[#f3f3f5] transition-colors">
                  <td className="p-4 font-mono text-xs uppercase font-semibold text-[#45464b]">
                    Capital Outlay (CAPEX)
                  </td>
                  <td className="p-4 text-[#009668] font-medium">Lowest (₹₹)</td>
                  <td className="p-4 font-semibold bg-[#f3f3f5]">Moderate (₹₹₹)</td>
                  <td className="p-4 text-[#45464b] font-medium">High (₹₹₹₹)</td>
                </tr>

                <tr className="bg-[#f9f9fb] hover:bg-[#f3f3f5] transition-colors">
                  <td className="p-4 font-mono text-xs uppercase font-semibold text-[#45464b]">
                    Blackout Autonomy
                  </td>
                  <td className="p-4 text-[#ba1a1a] flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">close</span>
                    <span>Shuts down during cut</span>
                  </td>
                  <td className="p-4 bg-[#f3f3f5] text-[#000000] font-semibold">
                    <span className="inline-flex items-center gap-1">
                      <span className="material-symbols-outlined text-[#805600] text-[16px]">
                        check_circle
                      </span>
                      &lt; 10ms UPS Backup (All critical loads)
                    </span>
                  </td>
                  <td className="p-4 text-[#000000]">
                    <span className="inline-flex items-center gap-1">
                      <span className="material-symbols-outlined text-[#009668] text-[16px]">
                        check_circle
                      </span>
                      100% Autonomous Continuous
                    </span>
                  </td>
                </tr>

                <tr className="bg-white hover:bg-[#f3f3f5] transition-colors">
                  <td className="p-4 font-mono text-xs uppercase font-semibold text-[#45464b]">
                    KSEB Net-Metering Sync
                  </td>
                  <td className="p-4 font-semibold text-[#000000]">Bilateral Bi-Directional</td>
                  <td className="p-4 font-semibold text-[#000000] bg-[#f3f3f5]">
                    Bilateral Bi-Directional + Battery
                  </td>
                  <td className="p-4 text-[#45464b]">No Grid Interconnect</td>
                </tr>

                <tr className="bg-[#f9f9fb] hover:bg-[#f3f3f5] transition-colors">
                  <td className="p-4 font-mono text-xs uppercase font-semibold text-[#45464b]">
                    Storage Chemistry
                  </td>
                  <td className="p-4 text-[#45464b]">None Required</td>
                  <td className="p-4 font-semibold text-[#805600] bg-[#f3f3f5]">
                    Modular LiFePO4 (LFP) 6000 Cycles
                  </td>
                  <td className="p-4 text-[#45464b]">High-Capacity Deep-Cycle LFP / Gel</td>
                </tr>

                <tr className="bg-white hover:bg-[#f3f3f5] transition-colors">
                  <td className="p-4 font-mono text-xs uppercase font-semibold text-[#45464b]">
                    Central Subsidy Qualification
                  </td>
                  <td className="p-4 font-semibold text-[#009668]">Full Direct Benefit Transfer</td>
                  <td className="p-4 font-semibold text-[#000000] bg-[#f3f3f5]">
                    Full On-Grid Component Subsidy
                  </td>
                  <td className="p-4 text-[#45464b]">Non-Subsidized</td>
                </tr>

                <tr className="bg-[#f9f9fb] hover:bg-[#f3f3f5] transition-colors">
                  <td className="p-4 font-mono text-xs uppercase font-semibold text-[#45464b]">
                    Maintenance Burden
                  </td>
                  <td className="p-4 text-[#45464b]">Virtually Zero (Panel wash only)</td>
                  <td className="p-4 bg-[#f3f3f5] text-[#45464b]">
                    Very Low (Digital BMS telemetry)
                  </td>
                  <td className="p-4 text-[#45464b]">Moderate (Battery thermal checks)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SECTION 06: INSTANT FEASIBILITY AUDIT & LEAD FORM */}
      <section
        id="assessment-section"
        className="w-full px-4 sm:px-6 lg:px-10 py-20 max-w-[1536px] mx-auto scroll-mt-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 bg-[#181b25] text-white rounded-2xl p-6 sm:p-10 lg:p-12 shadow-xl border border-[#2f3132]">
          {/* Left Explainer & Hotline */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-3">
              <span className="font-mono text-[10px] text-[#ffba44] uppercase tracking-widest block">
                [ KERALA STATE AUDIT PROTOCOL ]
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-white uppercase font-normal leading-tight">
                Book an Architectural Feasibility Audit
              </h2>
              <p className="font-sans text-sm sm:text-base text-[#808390] leading-relaxed font-light">
                Our engineering team analyzes your KSEB consumer number, electrical phase balance, roof tilt angles, and monsoon shadow vectors to calculate an exact generation forecast.
              </p>
              {selectedTier && (
                <div className="inline-block px-3 py-1 bg-[#ffddaf] text-[#281800] rounded font-mono text-xs font-semibold">
                  Selected Focus: {selectedTier}
                </div>
              )}
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-white/5 rounded-lg border border-white/10 space-y-1">
                <span className="font-mono text-[10px] text-[#ffba44] uppercase block">
                  CAMPUS TEST FACILITY
                </span>
                <p className="font-sans text-xs text-[#808390]">
                  CT Wilson Complex, Kottanellur P.O, Irinjalakuda, Thrissur, Kerala — 680662
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#10b981] animate-pulse"></span>
                <span className="font-mono text-xs text-white uppercase">
                  Average Site Survey Deployment: &lt; 48 Hours in Kerala
                </span>
              </div>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="lg:col-span-7 bg-white text-[#1a1c1d] p-6 sm:p-8 rounded-xl shadow-md border border-[#e2e2e4]">
            <form onSubmit={handleFeasibilitySubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Full Name */}
                <div className="space-y-1">
                  <label className="font-mono text-[10px] uppercase font-semibold text-[#45464b] block">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Thomas Mathew"
                    className="w-full px-3.5 py-2.5 bg-[#f3f3f5] text-[#000000] rounded border border-[#e2e2e4] focus:outline-none focus:bg-white font-sans text-sm"
                  />
                </div>

                {/* Phone */}
                <div className="space-y-1">
                  <label className="font-mono text-[10px] uppercase font-semibold text-[#45464b] block">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 94978 00103"
                    className="w-full px-3.5 py-2.5 bg-[#f3f3f5] text-[#000000] rounded border border-[#e2e2e4] focus:outline-none focus:bg-white font-sans text-sm"
                  />
                </div>

                {/* District */}
                <div className="space-y-1">
                  <label className="font-mono text-[10px] uppercase font-semibold text-[#45464b] block">
                    Kerala District *
                  </label>
                  <select
                    required
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="w-full px-3 py-2.5 bg-[#f3f3f5] text-[#000000] rounded border border-[#e2e2e4] focus:outline-none focus:bg-white font-sans text-sm"
                  >
                    <option value="" disabled>
                      Select District
                    </option>
                    {KERALA_DISTRICTS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Facility Type */}
                <div className="space-y-1">
                  <label className="font-mono text-[10px] uppercase font-semibold text-[#45464b] block">
                    Installation Type *
                  </label>
                  <select
                    required
                    value={facilityType}
                    onChange={(e) => setFacilityType(e.target.value)}
                    className="w-full px-3 py-2.5 bg-[#f3f3f5] text-[#000000] rounded border border-[#e2e2e4] focus:outline-none focus:bg-white font-sans text-sm"
                  >
                    <option value="Residential Villa">Residential Villa</option>
                    <option value="Apartment / Multi-Dwelling">Apartment / Multi-Dwelling</option>
                    <option value="Commercial / Factory">Commercial / Factory / Retail</option>
                    <option value="Hospital / Healthcare">Hospital / Healthcare</option>
                    <option value="Plantation / Off-Grid Resort">Plantation / Off-Grid Resort</option>
                  </select>
                </div>

                {/* Avg Monthly Bill */}
                <div className="space-y-1">
                  <label className="font-mono text-[10px] uppercase font-semibold text-[#45464b] block">
                    Avg Monthly KSEB Bill (₹)
                  </label>
                  <input
                    type="number"
                    value={avgBill}
                    onChange={(e) => setAvgBill(e.target.value)}
                    placeholder="e.g. 6500"
                    className="w-full px-3.5 py-2.5 bg-[#f3f3f5] text-[#000000] rounded border border-[#e2e2e4] focus:outline-none focus:bg-white font-sans text-sm"
                  />
                </div>

                {/* Preferred Topology */}
                <div className="space-y-1">
                  <label className="font-mono text-[10px] uppercase font-semibold text-[#45464b] block">
                    Preferred Topology
                  </label>
                  <select
                    value={preferredTopology}
                    onChange={(e) => setPreferredTopology(e.target.value)}
                    className="w-full px-3 py-2.5 bg-[#f3f3f5] text-[#000000] rounded border border-[#e2e2e4] focus:outline-none focus:bg-white font-sans text-sm"
                  >
                    <option value="Hybrid (Battery Backup + Net-Meter)">
                      Hybrid (Battery Backup + Net-Meter)
                    </option>
                    <option value="On-Grid (Pure Bill Reduction)">
                      On-Grid (Pure Bill Reduction)
                    </option>
                    <option value="Off-Grid (Complete Independence)">
                      Off-Grid (Complete Independence)
                    </option>
                    <option value="Unsure (Consult Engineer)">
                      Unsure (Consult Engineer)
                    </option>
                  </select>
                </div>
              </div>

              <p className="font-mono text-[10px] text-[#45464b] pt-1">
                Your coordinates and consumer data remain strictly confidential. Certified under MNRE & KSEB solar interconnection regulations.
              </p>

              <button
                type="submit"
                className="w-full py-3.5 px-4 bg-[#10b981] hover:bg-[#059669] text-white rounded font-mono text-xs uppercase tracking-wider font-semibold shadow-md flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">chat</span>
                <span>Send Generation Model &amp; Quote to WhatsApp</span>
              </button>

              {/* Generation Model Forecast Result */}
              {formSubmitted && generationForecast && (
                <div className="mt-4 p-4 bg-[#ecfdf5] border border-[#a7f3d0] rounded-lg text-[#065f46] space-y-2 animate-fadeIn font-mono text-xs">
                  <div className="flex items-center gap-2 font-bold text-sm">
                    <span className="material-symbols-outlined text-[#10b981] text-[20px]">
                      verified
                    </span>
                    <span>FEASIBILITY DOSSIER GENERATED // REF: KL-{Math.floor(1000 + Math.random() * 9000)}</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-[11px]">
                    <div>
                      <span className="text-[#047857] block">Calculated Cap:</span>
                      <span className="font-bold text-[#064e3b] text-sm">
                        {generationForecast.kw} kWp
                      </span>
                    </div>
                    <div>
                      <span className="text-[#047857] block">Daily Output:</span>
                      <span className="font-bold text-[#064e3b] text-sm">
                        {generationForecast.dailyKwh}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#047857] block">Est Annual Savings:</span>
                      <span className="font-bold text-[#064e3b] text-sm">
                        {generationForecast.annualSavings}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#047857] block">Subsidy Status:</span>
                      <span className="font-bold text-[#064e3b] text-sm">
                        {generationForecast.subsidy}
                      </span>
                    </div>
                  </div>
                  <p className="text-[10px] text-[#047857] pt-1">
                    ✓ Feasibility report queued for {fullName || 'client'} in {district || 'Kerala'}. Chief electrical engineer will dispatch confirmation in &lt; 2 hours.
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};
