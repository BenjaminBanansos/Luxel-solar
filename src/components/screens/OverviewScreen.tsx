import React, { useState } from 'react';
import { IMAGES, FAQS, TESTIMONIALS } from '../../data/solarData';
import { ScreenTab } from '../../types';
import { getWhatsAppUrl, openWhatsAppMessage } from '../../utils/whatsapp';

interface OverviewScreenProps {
  onNavigate: (tab: ScreenTab) => void;
  onOpenAudit: () => void;
}

export const OverviewScreen: React.FC<OverviewScreenProps> = ({
  onNavigate,
  onOpenAudit
}) => {
  // Calculator state
  const [bill, setBill] = useState<number>(4500);

  // Quick form state
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formTown, setFormTown] = useState('');
  const [formReq, setFormReq] = useState('Home Solar (PM Surya Ghar)');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [quickWaUrl, setQuickWaUrl] = useState('');

  // FAQ accordion state
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Sizing calculations for Kerala KSEB tariff
  const calculateSolarData = (monthlyBill: number) => {
    let capacity = 3;
    let subsidy = '₹78,000';
    let roofArea = '~280 - 320 sq.ft';

    if (monthlyBill <= 2200) {
      capacity = 2;
      subsidy = '₹60,000';
      roofArea = '~180 - 220 sq.ft';
    } else if (monthlyBill <= 4500) {
      capacity = 3;
      subsidy = '₹78,000';
      roofArea = '~260 - 300 sq.ft';
    } else if (monthlyBill <= 7500) {
      capacity = 5;
      subsidy = '₹78,000';
      roofArea = '~420 - 500 sq.ft';
    } else if (monthlyBill <= 12000) {
      capacity = 8;
      subsidy = '₹78,000';
      roofArea = '~680 - 780 sq.ft';
    } else if (monthlyBill <= 18000) {
      capacity = 10;
      subsidy = '₹78,000';
      roofArea = '~850 - 1000 sq.ft';
    } else if (monthlyBill <= 28000) {
      capacity = 15;
      subsidy = 'Commercial (Section 32 Tax Benefit)';
      roofArea = '~1200 - 1500 sq.ft';
    } else {
      capacity = 25;
      subsidy = 'Commercial (Section 32 Tax Benefit)';
      roofArea = '~2000+ sq.ft';
    }

    const annualSavings = Math.round(monthlyBill * 12 * 0.9);
    const cumulative25Year = Math.round(annualSavings * 25);

    return { capacity, subsidy, roofArea, annualSavings, cumulative25Year };
  };

  const calculated = calculateSolarData(bill);

  const handleQuickFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const waMessage = `*LUXEL SOLAR // FREE ROOFTOP SURVEY INQUIRY*
👤 *Name:* ${formName}
📞 *Phone:* ${formPhone}
📍 *Town/Area:* ${formTown}, Kerala
⚡ *Monthly KSEB Bill:* ₹${bill.toLocaleString('en-IN')}
🔧 *Requirement:* ${formReq}

📊 *PRE-CALCULATED ESTIMATE:*
• Suggested System: ${calculated.capacity} kW
• Roof Space: ${calculated.roofArea}
• Central Subsidy: ${calculated.subsidy}
• Annual Cash Savings: ₹${calculated.annualSavings.toLocaleString('en-IN')}

Please contact me to schedule the free site visit and feasibility survey.`;

    const url = getWhatsAppUrl(waMessage);
    setQuickWaUrl(url);
    openWhatsAppMessage(waMessage);
    setFormSubmitted(true);
  };

  return (
    <div className="flex flex-col w-full bg-[#f9f9fb] text-[#1a1c1d]">
      {/* SECTION 1: HERO */}
      <section className="relative w-full bg-[#f9f9fb] pt-8 sm:pt-12 pb-16 md:pb-24 overflow-hidden px-4 sm:px-6 lg:px-10 max-w-[1536px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Hero Narrative */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#c6c6cc] bg-white/80 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse"></span>
              <span className="font-mono text-[10px] tracking-widest uppercase text-[#1a1c1d] font-semibold">
                PM SURYA GHAR SUBSIDIES • COMPLETE TURNKEY EXECUTION
              </span>
            </div>

            <h1 className="font-display font-light text-5xl sm:text-6xl md:text-7xl leading-[1.08] tracking-tight text-[#000000]">
              Solar Power. <br />
              <span className="font-normal italic text-[#45464b]">Smarter Future.</span>
            </h1>

            <p className="font-sans text-lg sm:text-xl text-[#45464b] font-light leading-relaxed max-w-xl">
              Cut your monthly electricity bills by up to 90%, secure reliable 24/7 backup during power cuts, and let us handle all KSEB approvals and government subsidies with zero stress.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-2 w-full sm:w-auto">
              <button
                onClick={onOpenAudit}
                className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full bg-[#000000] hover:bg-[#181b25] text-white font-mono text-xs uppercase tracking-widest transition-all shadow-md cursor-pointer font-medium active:scale-95"
              >
                <span>Book Free Rooftop Survey</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>

              <a
                href="https://wa.me/919876543210?text=Hello%20LUXEL%20Solar!%20I%20would%20like%20to%20inquire%20about%20a%20free%20rooftop%20survey."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-[#c6c6cc] hover:border-[#000000] text-[#000000] font-mono text-xs uppercase tracking-widest transition-colors bg-white/60 active:scale-95"
              >
                <span className="material-symbols-outlined text-[18px] text-[#10b981]">chat</span>
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Location & Certification Stamps */}
            <div className="pt-6 border-t border-[#e2e2e4] w-full flex flex-wrap items-center gap-6 text-[#45464b] font-mono text-[11px] tracking-wider uppercase">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px] text-[#805600]">place</span>
                <span>CT Wilson Complex, Kottanellur, Irinjalakuda — Thrissur</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px] text-[#009668]">verified</span>
                <span>Certified KSEB Empanelled Vendors</span>
              </div>
            </div>
          </div>

          {/* Right Column: Home Snapshot Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative bg-white border border-[#e2e2e4] rounded-2xl shadow-xl p-6 sm:p-7 overflow-hidden">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#edeef0]">
                <div>
                  <span className="font-mono text-[10px] text-[#76777c] uppercase tracking-widest block">
                    Home Rooftop Snapshot
                  </span>
                  <span className="font-display font-medium text-base text-[#000000]">
                    Dr. K. Menon Villa • Thrissur
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#ecfdf5] text-[#005236] font-mono text-[10px] font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]"></span> Bill: ₹0 / Month
                </span>
              </div>

              {/* Photo */}
              <div className="relative w-full h-64 rounded-xl overflow-hidden bg-[#e2e2e4] mb-5">
                <img
                  src={IMAGES.HOME_ROOFTOP_SNAPSHOT_MENON}
                  alt="Solar rooftop setup on a Kerala home"
                  className="w-full h-full object-cover contrast-[105%]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent"></div>
                <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-black/50 backdrop-blur-md border border-white/15 flex items-center justify-between text-white shadow-sm">
                  <div>
                    <span className="font-mono text-[9.5px] text-[#ffba44] uppercase tracking-wider block font-medium">
                      Capacity Installed
                    </span>
                    <span className="font-display font-medium text-xl sm:text-2xl tracking-tight">
                      5 kW On-Grid
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-[9.5px] text-emerald-300 uppercase tracking-wider block font-medium">
                      Monthly Saving
                    </span>
                    <span className="font-display text-lg sm:text-xl font-semibold text-emerald-400">
                      ~₹5,400
                    </span>
                  </div>
                </div>
              </div>

              {/* Snapshot metrics */}
              <div className="grid grid-cols-3 gap-2 sm:gap-3 text-center font-mono">
                <div className="p-2.5 bg-[#f3f3f5] rounded-lg">
                  <span className="text-[10px] text-[#76777c] uppercase block">Warranty</span>
                  <div className="font-display text-base sm:text-lg font-medium text-[#000000] mt-0.5">
                    25 Years
                  </div>
                  <span className="text-[9px] text-[#009668] font-semibold">Full Coverage</span>
                </div>
                <div className="p-2.5 bg-[#f3f3f5] rounded-lg">
                  <span className="text-[10px] text-[#76777c] uppercase block">Subsidy</span>
                  <div className="font-display text-base sm:text-lg font-medium text-[#000000] mt-0.5">
                    ₹78,000
                  </div>
                  <span className="text-[9px] text-[#45464b]">Direct to Bank</span>
                </div>
                <div className="p-2.5 bg-[#f3f3f5] rounded-lg">
                  <span className="text-[10px] text-[#76777c] uppercase block">KSEB Approval</span>
                  <div className="font-display text-base sm:text-lg font-medium text-[#000000] mt-0.5">
                    100%
                  </div>
                  <span className="text-[9px] text-[#805600] font-semibold">Managed By Us</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: STATS STRIP */}
      <section className="w-full border-y border-[#e2e2e4] bg-white">
        <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#e2e2e4] py-8 lg:py-10">
            <div className="px-4 sm:px-6 py-4 lg:py-0 flex flex-col gap-1">
              <span className="font-mono text-[10px] text-[#76777c] uppercase tracking-widest">
                Happy Installations
              </span>
              <div className="font-display font-light text-3xl sm:text-4xl lg:text-5xl tracking-tight text-[#000000]">
                500+ <span className="text-lg text-[#76777c] font-normal">Homes</span>
              </div>
              <p className="font-sans text-xs text-[#45464b] font-light">
                Across Thrissur, Ernakulam & Palakkad
              </p>
            </div>

            <div className="px-4 sm:px-6 py-4 lg:py-0 flex flex-col gap-1">
              <span className="font-mono text-[10px] text-[#76777c] uppercase tracking-widest">
                Electricity Bill Reduction
              </span>
              <div className="font-display font-light text-3xl sm:text-4xl lg:text-5xl tracking-tight text-[#000000]">
                Up to 90%
              </div>
              <p className="font-sans text-xs text-[#45464b] font-light">
                Significant long-term family savings
              </p>
            </div>

            <div className="px-4 sm:px-6 py-4 lg:py-0 flex flex-col gap-1">
              <span className="font-mono text-[10px] text-[#76777c] uppercase tracking-widest">
                Equipment Assurance
              </span>
              <div className="font-display font-light text-3xl sm:text-4xl lg:text-5xl tracking-tight text-[#000000]">
                25 <span className="text-lg text-[#76777c] font-normal">Years</span>
              </div>
              <p className="font-sans text-xs text-[#45464b] font-light">
                Certified Tier-1 panel performance guarantee
              </p>
            </div>

            <div className="px-4 sm:px-6 py-4 lg:py-0 flex flex-col gap-1">
              <span className="font-mono text-[10px] text-[#76777c] uppercase tracking-widest">
                Local Service Team
              </span>
              <div className="font-display font-light text-3xl sm:text-4xl lg:text-5xl tracking-tight text-[#000000]">
                24-48 <span className="text-lg text-[#76777c] font-normal">Hrs</span>
              </div>
              <p className="font-sans text-xs text-[#45464b] font-light">
                Dedicated doorstep support from Irinjalakuda
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: ABOUT LUXEL SOLAR */}
      <section className="w-full py-20 md:py-28 bg-[#f9f9fb] px-4 sm:px-6 lg:px-10 max-w-[1536px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Photo */}
          <div className="lg:col-span-5 order-2 lg:order-1 relative">
            <div className="relative w-full h-72 sm:h-96 lg:h-[460px] rounded-2xl overflow-hidden bg-[#e2e2e4] border border-[#e2e2e4] shadow-md">
              <img
                src={IMAGES.ENGINEERS_ON_SITE}
                alt="LUXEL SOLAR field engineers on site in Kerala"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-5 -right-5 hidden sm:block bg-[#161922] text-white p-5 rounded-xl max-w-xs shadow-md border border-[#2b3040]">
              <span className="font-mono text-[10px] text-[#ffba44] tracking-widest uppercase block mb-1">
                Local & Accountable
              </span>
              <p className="font-sans text-xs font-light text-[#dfe2ef] leading-relaxed">
                Based right here in Kottanellur, Irinjalakuda. Our team is always one phone call away whenever you need us.
              </p>
            </div>
          </div>

          {/* Narrative */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col items-start space-y-5">
            <span className="font-mono text-[10px] text-[#45464b] uppercase tracking-widest">
              About LUXEL SOLAR
            </span>
            <h2 className="font-display font-light text-3xl sm:text-4xl md:text-5xl tracking-tight text-[#000000] leading-[1.15]">
              Your trusted solar partner for homes and businesses across Kerala.
            </h2>
            <p className="font-sans text-base sm:text-lg text-[#45464b] font-light leading-relaxed">
              Founded in Kottanellur (Irinjalakuda, Thrissur), LUXEL SOLAR is built on a simple promise: providing honest advice, top-grade equipment, and reliable customer service that Kerala homeowners can depend on for decades.
            </p>
            <p className="font-sans text-sm text-[#45464b] font-light leading-relaxed">
              Unlike middlemen who sub-contract your installation, our in-house team oversees your entire journey — from initial roof measurement and 3D shadow checks to complete KSEB paperwork, net-meter installation, and PM Surya Ghar subsidy disbursement.
            </p>

            {/* 4 Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 w-full pt-4 border-t border-[#e2e2e4]">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded bg-white border border-[#e2e2e4] flex items-center justify-center text-[#805600] shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-[18px]">verified</span>
                </div>
                <div>
                  <span className="font-mono text-xs font-semibold text-[#000000] block mb-0.5">
                    Honest Advisory
                  </span>
                  <p className="text-xs text-[#45464b] font-light leading-relaxed">
                    We recommend the exact capacity your family needs — no oversized, unnecessary costs.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded bg-white border border-[#e2e2e4] flex items-center justify-center text-[#009668] shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-[18px]">handshake</span>
                </div>
                <div>
                  <span className="font-mono text-xs font-semibold text-[#000000] block mb-0.5">
                    Zero Paperwork Headache
                  </span>
                  <p className="text-xs text-[#45464b] font-light leading-relaxed">
                    We personally submit all KSEB Soura portal files, test reports, and inspector approvals.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded bg-white border border-[#e2e2e4] flex items-center justify-center text-[#000000] shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-[18px]">umbrella</span>
                </div>
                <div>
                  <span className="font-mono text-xs font-semibold text-[#000000] block mb-0.5">
                    Monsoon & Coastal Proof
                  </span>
                  <p className="text-xs text-[#45464b] font-light leading-relaxed">
                    Heavy-duty aluminum & GI structures built to endure Kerala rains and high winds.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded bg-white border border-[#e2e2e4] flex items-center justify-center text-[#805600] shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-[18px]">build</span>
                </div>
                <div>
                  <span className="font-mono text-xs font-semibold text-[#000000] block mb-0.5">
                    Dedicated Inverter Lab
                  </span>
                  <p className="text-xs text-[#45464b] font-light leading-relaxed">
                    Our Kottanellur technical hub tests and repairs components with fast turnaround.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: WHAT WE DO FOR YOU */}
      <section className="w-full py-20 md:py-28 bg-white border-y border-[#e2e2e4] px-4 sm:px-6 lg:px-10 max-w-[1536px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="font-mono text-[10px] text-[#45464b] uppercase tracking-widest block mb-2">
              Our Core Solutions
            </span>
            <h2 className="font-display font-light text-3xl sm:text-4xl md:text-5xl tracking-tight text-[#000000]">
              What We Do For You
            </h2>
          </div>
          <p className="font-sans text-sm text-[#45464b] font-light max-w-md leading-relaxed">
            Whether you want to eliminate personal home power bills, power your business smoothly, or fix an existing solar plant, we make it effortless.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1 */}
          <div className="p-7 rounded-2xl bg-[#f9f9fb] border border-[#e2e2e4] flex flex-col justify-between hover:border-[#000000] hover:shadow-md transition-all">
            <div>
              <div className="w-12 h-12 rounded-xl bg-white border border-[#e2e2e4] flex items-center justify-center text-[#805600] mb-5">
                <span className="material-symbols-outlined text-[24px]">solar_power</span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#805600] font-semibold block mb-2">
                Residential
              </span>
              <h3 className="font-display font-medium text-xl text-[#000000] mb-3">
                Complete Home Solar
              </h3>
              <p className="font-sans text-xs text-[#45464b] font-light leading-relaxed mb-5">
                Generate free electricity right from your roof. Export excess daytime power to KSEB via net-metering and bring your bi-monthly bill down to near zero.
              </p>
              <ul className="space-y-2 font-sans text-xs text-[#1a1c1d] mb-6">
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[15px] text-[#009668]">check_circle</span>
                  <span>PM Surya Ghar subsidy eligible</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[15px] text-[#009668]">check_circle</span>
                  <span>Payback within 3 to 4 years</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[15px] text-[#009668]">check_circle</span>
                  <span>Real-time phone app monitoring</span>
                </li>
              </ul>
            </div>
            <button
              onClick={() => onNavigate('solar-systems')}
              className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-[#000000] hover:text-[#805600] font-semibold pt-4 border-t border-[#e2e2e4] cursor-pointer text-left"
            >
              <span>Plan My Home →</span>
            </button>
          </div>

          {/* Card 2 */}
          <div className="p-7 rounded-2xl bg-[#f9f9fb] border border-[#e2e2e4] flex flex-col justify-between hover:border-[#000000] hover:shadow-md transition-all">
            <div>
              <div className="w-12 h-12 rounded-xl bg-white border border-[#e2e2e4] flex items-center justify-center text-[#181b25] mb-5">
                <span className="material-symbols-outlined text-[24px]">apartment</span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#181b25] font-semibold block mb-2">
                Commercial & MSME
              </span>
              <h3 className="font-display font-medium text-xl text-[#000000] mb-3">
                Business Rooftops
              </h3>
              <p className="font-sans text-xs text-[#45464b] font-light leading-relaxed mb-5">
                Slash high daytime electricity tariffs for hospitals, educational institutions, retail showrooms, bakeries, and industrial workshops across Kerala.
              </p>
              <ul className="space-y-2 font-sans text-xs text-[#1a1c1d] mb-6">
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[15px] text-[#009668]">check_circle</span>
                  <span>Significant operational savings</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[15px] text-[#009668]">check_circle</span>
                  <span>Accelerated tax depreciation benefit</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[15px] text-[#009668]">check_circle</span>
                  <span>Custom high-capacity engineering</span>
                </li>
              </ul>
            </div>
            <button
              onClick={() => onNavigate('solar-systems')}
              className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-[#000000] hover:text-[#805600] font-semibold pt-4 border-t border-[#e2e2e4] cursor-pointer text-left"
            >
              <span>Commercial Quote →</span>
            </button>
          </div>

          {/* Card 3 */}
          <div className="p-7 rounded-2xl bg-[#f9f9fb] border border-[#e2e2e4] flex flex-col justify-between hover:border-[#000000] hover:shadow-md transition-all">
            <div>
              <div className="w-12 h-12 rounded-xl bg-white border border-[#e2e2e4] flex items-center justify-center text-[#009668] mb-5">
                <span className="material-symbols-outlined text-[24px]">battery_charging_full</span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#009668] font-semibold block mb-2">
                Power Security
              </span>
              <h3 className="font-display font-medium text-xl text-[#000000] mb-3">
                Battery Storage & Backup
              </h3>
              <p className="font-sans text-xs text-[#45464b] font-light leading-relaxed mb-5">
                Never worry about unpredictable monsoon blackouts. Modern, compact lithium batteries keep your fans, lights, fridge, and AC humming smoothly.
              </p>
              <ul className="space-y-2 font-sans text-xs text-[#1a1c1d] mb-6">
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[15px] text-[#009668]">check_circle</span>
                  <span>Zero delay automatic switchover</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[15px] text-[#009668]">check_circle</span>
                  <span>Long-life LiFePO4 chemistry (10+ yrs)</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[15px] text-[#009668]">check_circle</span>
                  <span>No fumes, distilled water, or noise</span>
                </li>
              </ul>
            </div>
            <button
              onClick={() => onNavigate('storage-and-inverters')}
              className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-[#000000] hover:text-[#805600] font-semibold pt-4 border-t border-[#e2e2e4] cursor-pointer text-left"
            >
              <span>Backup Options →</span>
            </button>
          </div>

          {/* Card 4 */}
          <div className="p-7 rounded-2xl bg-[#f9f9fb] border border-[#e2e2e4] flex flex-col justify-between hover:border-[#000000] hover:shadow-md transition-all">
            <div>
              <div className="w-12 h-12 rounded-xl bg-white border border-[#e2e2e4] flex items-center justify-center text-[#ba1a1a] mb-5">
                <span className="material-symbols-outlined text-[24px]">home_repair_service</span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#ba1a1a] font-semibold block mb-2">
                Support & Repairs
              </span>
              <h3 className="font-display font-medium text-xl text-[#000000] mb-3">
                Inverter & System Care
              </h3>
              <p className="font-sans text-xs text-[#45464b] font-light leading-relaxed mb-5">
                Already have solar installed by someone else that stopped working? We diagnose faults, service inverters, replace degraded panels, and restore full output.
              </p>
              <ul className="space-y-2 font-sans text-xs text-[#1a1c1d] mb-6">
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[15px] text-[#009668]">check_circle</span>
                  <span>Inverter diagnosis & board repair</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[15px] text-[#009668]">check_circle</span>
                  <span>Earthing and wiring health checks</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[15px] text-[#009668]">check_circle</span>
                  <span>Panel deep-cleaning & maintenance</span>
                </li>
              </ul>
            </div>
            <button
              onClick={() => onNavigate('installation-and-engineering')}
              className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-[#000000] hover:text-[#805600] font-semibold pt-4 border-t border-[#e2e2e4] cursor-pointer text-left"
            >
              <span>Book Service Visit →</span>
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 5: INTERACTIVE SAVINGS CALCULATOR */}
      <section className="w-full py-20 md:py-28 bg-[#f9f9fb] px-4 sm:px-6 lg:px-10 max-w-[1536px] mx-auto">
        <div className="max-w-2xl mb-12">
          <span className="font-mono text-[10px] text-[#45464b] uppercase tracking-widest block mb-2">
            Simple Estimator
          </span>
          <h2 className="font-display font-light text-3xl sm:text-4xl md:text-5xl tracking-tight text-[#000000] mb-3">
            See How Much You Can Save
          </h2>
          <p className="font-sans text-sm text-[#45464b] font-light leading-relaxed">
            Slide to your current monthly electricity bill to see your recommended solar plant size, annual cash savings, and long-term benefit.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Slider and Metrics Bento */}
          <div className="lg:col-span-7 bg-white border border-[#e2e2e4] rounded-2xl p-6 sm:p-10 shadow-sm space-y-8">
            <div>
              <div className="flex items-center justify-between mb-4">
                <label
                  htmlFor="bill-slider"
                  className="font-mono text-xs font-semibold uppercase tracking-wider text-[#000000]"
                >
                  Your Current Monthly Bill
                </label>
                <span className="font-display text-3xl sm:text-4xl font-normal text-[#000000]">
                  ₹{bill.toLocaleString('en-IN')}
                </span>
              </div>

              <input
                id="bill-slider"
                type="range"
                min="1500"
                max="35000"
                step="500"
                value={bill}
                onChange={(e) => setBill(Number(e.target.value))}
                className="w-full h-2.5 bg-[#e2e2e4] rounded-lg appearance-none cursor-pointer accent-[#000000]"
              />

              <div className="flex justify-between font-mono text-[10px] text-[#76777c] mt-2">
                <span>₹1,500/mo</span>
                <span>₹15,000/mo</span>
                <span>₹35,000+/mo</span>
              </div>
            </div>

            {/* Calculated Output Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#edeef0]">
              <div className="p-4 rounded-xl bg-[#f9f9fb] border border-[#e2e2e4]">
                <span className="font-mono text-[10px] text-[#76777c] uppercase tracking-widest block mb-1">
                  Recommended Size
                </span>
                <div className="font-display text-2xl sm:text-3xl font-medium text-[#000000] mb-1">
                  {calculated.capacity} kW
                </div>
                <span className="font-sans text-[11px] text-[#45464b] block">
                  Fits {calculated.roofArea}
                </span>
              </div>

              <div className="p-4 rounded-xl bg-[#f9f9fb] border border-[#e2e2e4]">
                <span className="font-mono text-[10px] text-[#76777c] uppercase tracking-widest block mb-1">
                  Annual Cash Savings
                </span>
                <div className="font-display text-2xl sm:text-3xl font-medium text-[#805600] mb-1">
                  ₹{calculated.annualSavings.toLocaleString('en-IN')}
                </div>
                <span className="font-sans text-[11px] text-[#45464b] block">
                  ~90% bill reduction
                </span>
              </div>

              <div className="p-4 rounded-xl bg-[#f9f9fb] border border-[#e2e2e4]">
                <span className="font-mono text-[10px] text-[#76777c] uppercase tracking-widest block mb-1">
                  PM Surya Ghar Subsidy
                </span>
                <div className="font-display text-2xl sm:text-3xl font-medium text-[#009668] mb-1">
                  {calculated.subsidy.split(' ')[0]}
                </div>
                <span className="font-sans text-[11px] text-[#45464b] block">
                  Central Govt Grant
                </span>
              </div>
            </div>

            {/* 25-Year Compound Savings */}
            <div className="p-5 rounded-xl bg-[#f3f3f5] border border-[#e2e2e4] flex items-start gap-3.5">
              <span className="material-symbols-outlined text-[#805600] text-[24px] mt-0.5">
                verified
              </span>
              <div>
                <span className="font-mono text-xs font-semibold text-[#000000] block mb-1">
                  25-Year Cumulative Savings:{' '}
                  <span className="text-[#805600] font-bold">
                    ₹{calculated.cumulative25Year.toLocaleString('en-IN')}+
                  </span>
                </span>
                <p className="font-sans text-xs text-[#45464b] font-light leading-relaxed">
                  Based on current KSEB slab rates. Protect your family permanently from future electricity tariff hikes.
                </p>
              </div>
            </div>
          </div>

          {/* Quick Lead Form Column */}
          <div className="lg:col-span-5 bg-[#141722] text-white rounded-2xl p-6 sm:p-10 shadow-lg border border-[#282d3e]">
            <div className="mb-6">
              <span className="font-mono text-[10px] text-[#ffba44] tracking-widest uppercase block mb-1.5">
                Free Consultation
              </span>
              <h3 className="font-display font-light text-2xl sm:text-3xl text-white mb-2">
                Book a Free Rooftop Visit
              </h3>
              <p className="font-sans text-xs text-[#9aa0b0] font-light leading-relaxed">
                Our solar engineer will measure your roof, analyze sunlight, and calculate your exact savings.
              </p>
            </div>

            <form onSubmit={handleQuickFormSubmit} className="space-y-4">
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-wider text-[#9aa0b0] mb-1">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="e.g. Thomas Mathew"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#1c202d] border border-[#2f3547] text-white placeholder-[#76777c] text-xs font-sans focus:outline-none focus:border-[#ffba44]"
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase tracking-wider text-[#9aa0b0] mb-1">
                  Phone / WhatsApp Number *
                </label>
                <input
                  type="tel"
                  required
                  value={formPhone}
                  onChange={(e) => setFormPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#1c202d] border border-[#2f3547] text-white placeholder-[#76777c] text-xs font-sans focus:outline-none focus:border-[#ffba44]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#9aa0b0] mb-1">
                    Town / Area *
                  </label>
                  <input
                    type="text"
                    required
                    value={formTown}
                    onChange={(e) => setFormTown(e.target.value)}
                    placeholder="Irinjalakuda, Kochi, etc."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#1c202d] border border-[#2f3547] text-white placeholder-[#76777c] text-xs font-sans focus:outline-none focus:border-[#ffba44]"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#9aa0b0] mb-1">
                    Requirement *
                  </label>
                  <select
                    value={formReq}
                    onChange={(e) => setFormReq(e.target.value)}
                    className="w-full px-2.5 py-2.5 rounded-lg bg-[#1c202d] border border-[#2f3547] text-white text-xs font-sans focus:outline-none focus:border-[#ffba44]"
                  >
                    <option>Home Solar (PM Surya Ghar)</option>
                    <option>Solar with Battery Backup</option>
                    <option>Commercial / Business</option>
                    <option>Existing Solar Repair</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-3.5 rounded-lg bg-[#10b981] hover:bg-[#059669] text-white font-mono text-xs uppercase tracking-widest font-semibold transition-all shadow-md cursor-pointer flex items-center justify-center gap-2 active:scale-98"
              >
                <span className="material-symbols-outlined text-[18px]">chat</span>
                <span>Send Request via WhatsApp</span>
              </button>
            </form>

            {formSubmitted && (
              <div className="mt-4 p-4 bg-[#002113] border border-[#009668] text-[#6ffbbe] rounded-lg text-xs font-mono space-y-2">
                <div className="flex items-center gap-1.5 font-bold">
                  <span>✓ Survey request dispatched to WhatsApp!</span>
                </div>
                <p className="text-[11px] text-[#a7f3d0]">
                  Our Irinjalakuda solar engineering team will review your parameters and follow up promptly.
                </p>
                {quickWaUrl && (
                  <a
                    href={quickWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#10b981] text-white rounded text-[11px] font-semibold mt-1"
                  >
                    <span className="material-symbols-outlined text-sm">chat</span>
                    <span>Re-open in WhatsApp</span>
                  </a>
                )}
              </div>
            )}

            <div className="mt-6 pt-5 border-t border-[#282d3e] flex items-center justify-between font-mono text-[10px] text-[#808390]">
              <span>100% FREE • NO OBLIGATION</span>
              <span className="text-white">HOTLINE: +91 98765 43210</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: TESTIMONIALS */}
      <section className="w-full py-20 md:py-28 bg-white border-y border-[#e2e2e4] px-4 sm:px-6 lg:px-10 max-w-[1536px] mx-auto">
        <div className="max-w-2xl mb-12">
          <span className="font-mono text-[10px] text-[#45464b] uppercase tracking-widest block mb-2">
            Client Experiences
          </span>
          <h2 className="font-display font-light text-3xl sm:text-4xl md:text-5xl tracking-tight text-[#000000] mb-3">
            Trusted by Families Across Kerala
          </h2>
          <p className="font-sans text-sm text-[#45464b] font-light leading-relaxed">
            Hear from genuine homeowners who switched to solar with LUXEL SOLAR.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, index) => (
            <div
              key={index}
              className="p-7 rounded-2xl bg-[#f9f9fb] border border-[#e2e2e4] flex flex-col justify-between shadow-xs hover:border-[#000000] transition-colors"
            >
              <div>
                <div className="flex items-center gap-1 text-[#ffba44] mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="material-symbols-outlined text-[18px]">
                      star
                    </span>
                  ))}
                </div>
                <p className="font-sans text-sm text-[#1a1c1d] font-light leading-relaxed mb-6">
                  "{t.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-[#edeef0] flex items-center justify-between">
                <div>
                  <span className="font-display text-sm font-semibold text-[#000000] block">
                    {t.name}
                  </span>
                  <span className="font-sans text-xs text-[#45464b]">{t.location}</span>
                </div>
                <span className="font-mono text-[10px] bg-white border border-[#e2e2e4] text-[#1a1c1d] px-2.5 py-1 rounded">
                  {t.tag}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 7: FREQUENTLY ASKED QUESTIONS */}
      <section className="w-full py-20 md:py-28 bg-[#f9f9fb] px-4 sm:px-6 lg:px-10 max-w-[1000px] mx-auto">
        <div className="text-center max-w-xl mx-auto mb-14">
          <span className="font-mono text-[10px] text-[#45464b] uppercase tracking-widest block mb-2">
            Clear Answers
          </span>
          <h2 className="font-display font-light text-3xl sm:text-4xl tracking-tight text-[#000000] mb-3">
            Frequently Asked Questions
          </h2>
          <p className="font-sans text-xs sm:text-sm text-[#45464b] font-light">
            Everything you need to know about setting up solar for your home or business in Kerala.
          </p>
        </div>

        <div className="divide-y divide-[#e2e2e4] bg-white rounded-2xl border border-[#e2e2e4] p-4 sm:p-8 shadow-xs">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={idx} className="py-5">
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between text-left font-display text-base sm:text-lg text-[#000000] hover:text-[#805600] transition-colors cursor-pointer"
                >
                  <span className="pr-4">{faq.q}</span>
                  <span
                    className={`material-symbols-outlined text-[#76777c] text-xl transition-transform ${
                      isOpen ? 'rotate-180 text-[#000000]' : ''
                    }`}
                  >
                    expand_more
                  </span>
                </button>
                {isOpen && (
                  <div className="pt-3 text-xs sm:text-sm text-[#45464b] font-light leading-relaxed animate-fadeIn">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 8: CONNECT WITH LUXEL SOLAR */}
      <section className="w-full py-20 md:py-28 bg-white border-t border-[#e2e2e4] px-4 sm:px-6 lg:px-10 max-w-[1536px] mx-auto">
        <div className="bg-[#f9f9fb] border border-[#e2e2e4] rounded-3xl p-6 sm:p-12 lg:p-14 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 flex flex-col items-start space-y-6">
              <div>
                <span className="font-mono text-[10px] text-[#45464b] uppercase tracking-widest block mb-2">
                  Visit Or Contact Us
                </span>
                <h2 className="font-display font-light text-3xl sm:text-4xl md:text-5xl tracking-tight text-[#000000] mb-4">
                  Connect With LUXEL SOLAR
                </h2>
                <p className="font-sans text-sm sm:text-base text-[#45464b] font-light leading-relaxed max-w-xl">
                  Ready to cut your energy costs? Drop by our registered office and lab in Kottanellur, call our team, or send us a WhatsApp message with your recent electricity bill for an instant assessment.
                </p>
              </div>

              <div className="space-y-5 w-full border-t border-[#e2e2e4] pt-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-white border border-[#e2e2e4] flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[#000000] text-xl">
                      location_on
                    </span>
                  </div>
                  <div>
                    <span className="font-mono text-xs font-semibold text-[#000000] block mb-0.5">
                      Office & Service Hub
                    </span>
                    <p className="font-sans text-xs text-[#45464b] font-light">
                      CT Wilson Complex, Room No. 278 D, Kottanellur, Irinjalakuda – 680662, Thrissur District, Kerala
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-white border border-[#e2e2e4] flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[#000000] text-xl">call</span>
                  </div>
                  <div>
                    <span className="font-mono text-xs font-semibold text-[#000000] block mb-0.5">
                      Call Us Directly
                    </span>
                    <p className="font-sans text-xs text-[#45464b] font-light">
                      <a href="tel:+919876543210" className="hover:text-[#000000] font-medium text-[#000000]">
                        +91 98765 43210
                      </a>{' '}
                      • Mon – Sat, 9:00 AM – 6:30 PM
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#ecfdf5] text-[#005236] flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-xl text-[#10b981]">chat</span>
                  </div>
                  <div>
                    <span className="font-mono text-xs font-semibold text-[#000000] block mb-0.5">
                      WhatsApp Bill Sizing
                    </span>
                    <p className="font-sans text-xs text-[#45464b] font-light">
                      Send a photo of your latest bill for instant sizing:{' '}
                      <a
                        href="https://wa.me/919876543210"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#005236] font-semibold hover:underline"
                      >
                        +91 98765 43210
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
                <a
                  href="tel:+919876543210"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#000000] text-white font-mono text-xs uppercase tracking-wider hover:bg-[#181b25] transition-all text-center"
                >
                  <span className="material-symbols-outlined text-[16px]">call</span>
                  <span>Call Now</span>
                </a>
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#10b981] text-white font-mono text-xs uppercase tracking-wider hover:bg-[#059669] transition-all shadow-xs text-center"
                >
                  <span className="material-symbols-outlined text-[16px]">chat</span>
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Map tile */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-[#e2e2e4] bg-[#e2e2e4] relative h-80 sm:h-96 shadow-xs">
                <img
                  src={IMAGES.IRINJALAKUDA_MAP_OVERVIEW}
                  alt="Irinjalakuda central location map overview"
                  className="w-full h-full object-cover filter contrast-[105%]"
                  loading="lazy"
                />
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md rounded-xl p-4 border border-[#e2e2e4] shadow-md">
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="text-[#000000] font-semibold">Kottanellur Hub</span>
                    <span className="text-[#005236] font-medium">Irinjalakuda, Thrissur</span>
                  </div>
                  <span className="font-mono text-[10px] text-[#76777c] block mt-0.5">
                    Serving all 14 districts across Kerala
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
