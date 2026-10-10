import React, { useState } from 'react';
import { KERALA_DISTRICTS, FAQS, IMAGES } from '../../data/solarData';
import { ScreenTab } from '../../types';
import { getWhatsAppUrl, openWhatsAppMessage } from '../../utils/whatsapp';

interface ContactScreenProps {
  onNavigate: (tab: ScreenTab) => void;
}

export const ContactScreen: React.FC<ContactScreenProps> = ({ onNavigate }) => {
  // Form State
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [district, setDistrict] = useState('Thrissur');
  const [township, setTownship] = useState('');
  const [consumerNumber, setConsumerNumber] = useState('');
  const [propertyType, setPropertyType] = useState('Residential Villa');
  const [roofType, setRoofType] = useState('RCC Flat Slab');
  const [bimonthlyBill, setBimonthlyBill] = useState<number>(6500);
  const [targetGoal, setTargetGoal] = useState('Zero Bill + Battery Backup');
  const [notes, setNotes] = useState('');

  // Submission feedback
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submissionId, setSubmissionId] = useState('');
  const [contactWaUrl, setContactWaUrl] = useState('');

  // FAQ Accordion
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Dynamic calculations based on bill
  const estimatedKw = Math.max(2, Math.min(25, Math.round((bimonthlyBill / 1200) * 10) / 10));
  const estimatedSubsidy =
    propertyType === 'Residential Villa'
      ? estimatedKw >= 3
        ? '₹78,000 (Max Central Subsidy)'
        : estimatedKw >= 2
        ? '₹60,000 (Central Subsidy)'
        : '₹30,000'
      : 'Accelerated 40% Depreciation (Commercial)';

  const estimatedRoofArea = Math.round(estimatedKw * 90);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedId = 'LX-ENG-' + Math.floor(100000 + Math.random() * 900000);
    setSubmissionId(generatedId);

    const waMessage = `*LUXEL SOLAR // ARCHITECTURAL ENERGY AUDIT DOSSIER*
📋 Reference: ${generatedId}

👤 *Client:* ${fullName}
📞 *Contact Phone:* ${phone}
📧 *Email:* ${email || 'N/A'}
📍 *Location:* ${township}, ${district} District, Kerala
⚡ *KSEB Consumer #:* ${consumerNumber || 'Not specified'}

🏠 *ARCHITECTURAL & ENERGY PROFILE:*
• Property: ${propertyType}
• Roof Structure: ${roofType}
• Avg. Bi-Monthly Bill: ₹${bimonthlyBill.toLocaleString('en-IN')}
• Primary Objective: ${targetGoal}
${notes ? `• Site Remarks: ${notes}\n` : ''}
📊 *PRE-ENGINEERED ESTIMATE:*
• Suggested Rooftop Capacity: ${estimatedKw} kWp DC
• Subsidy Estimate: ${estimatedSubsidy}
• Estimated Daily Units: ${(estimatedKw * 4.2).toFixed(1)} kWh
• Approximate Roof Space: ~${estimatedRoofArea} sq ft

Please confirm this site audit request and arrange the engineering visit.`;

    const url = getWhatsAppUrl(waMessage);
    setContactWaUrl(url);
    openWhatsAppMessage(waMessage);
    setIsSubmitted(true);
  };

  const DISTRICT_HUBS = [
    { name: 'Thrissur & Irinjalakuda', status: 'PRIMARY SERVICE LAB', eta: '< 2 Hours Dispatch' },
    { name: 'Ernakulam & Kochi Metro', status: 'ACTIVE FIELD HUB', eta: '< 3 Hours Dispatch' },
    { name: 'Palakkad & Shoranur', status: 'ACTIVE FIELD HUB', eta: '< 3.5 Hours Dispatch' },
    { name: 'Kozhikode & Malappuram', status: 'REGIONAL CREW', eta: '< 4 Hours Dispatch' },
    { name: 'Kottayam & Central Travancore', status: 'REGIONAL CREW', eta: '< 4 Hours Dispatch' },
    { name: 'Thiruvananthapuram & Kollam', status: 'SOUTH HUB', eta: 'Same-Day Clearance' }
  ];

  return (
    <div className="w-full bg-[#0a0c10] text-[#e0e3eb]">
      {/* 1. Header Hero */}
      <section className="relative overflow-hidden border-b border-[#222735] bg-[#0d1017] pt-24 pb-16 px-4 sm:px-6 lg:px-10 max-w-[1536px] mx-auto">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#f59e0b]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-5xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#181b25] border border-[#222735] text-[#f59e0b] font-mono text-xs tracking-wider uppercase mb-5">
            <span className="w-2 h-2 rounded-full bg-[#f59e0b]" />
            KERALA TECHNICAL CONSULTATION // KOTTANELLUR LAB
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#ffffff] uppercase leading-tight">
            Architectural Energy Audit &amp; Engineering Consultation
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[#9aa0b0] max-w-3xl leading-relaxed">
            Request an on-site feasibility study by our certified electrical engineers. We perform
            3D shadow photogrammetry, KSEB transformer capacity checks, and provide a stamped
            techno-commercial yield blueprint with zero guesswork.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6 font-mono text-xs text-[#6c7285] border-t border-[#222735] pt-6">
            <div className="flex items-center gap-2 text-[#ffffff]">
              <span className="material-symbols-outlined text-[#f59e0b] text-base">support_agent</span>
              <span>DIRECT DESK: +91 97451 22899</span>
            </div>
            <div className="flex items-center gap-2 text-[#ffffff]">
              <span className="material-symbols-outlined text-[#10b981] text-base">chat</span>
              <span>WHATSAPP DISPATCH AVAILABLE 24/7</span>
            </div>
            <div className="flex items-center gap-2 text-[#ffffff]">
              <span className="material-symbols-outlined text-[#3b82f6] text-base">domain</span>
              <span>LAB: KOTTANELLUR, THRISSUR 680662</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Main Two-Column Section: Audit Form + Operations Lab */}
      <section className="py-16 px-4 sm:px-6 lg:px-10 max-w-[1536px] mx-auto border-b border-[#222735]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Comprehensive Audit Request Form (7 Cols) */}
          <div className="lg:col-span-7 bg-[#12151e] border border-[#222735] p-6 sm:p-8 relative">
            <div className="flex items-center justify-between pb-6 border-b border-[#222735]">
              <div>
                <span className="text-xs font-mono text-[#f59e0b] uppercase tracking-wider block">
                  EPC FEASIBILITY APPLICATION
                </span>
                <h2 className="font-display text-2xl font-bold text-[#ffffff] mt-1">
                  Book Rooftop Feasibility Assessment
                </h2>
              </div>
              <span className="text-xs font-mono text-[#6c7285] hidden sm:block">
                KSEB URJA SANCTION
              </span>
            </div>

            {isSubmitted ? (
              <div className="py-12 text-center space-y-5">
                <div className="w-16 h-16 bg-[#10b981]/10 border border-[#10b981] rounded-full mx-auto flex items-center justify-center">
                  <span className="material-symbols-outlined text-3xl text-[#10b981]">verified</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-[#ffffff]">
                  Audit Request Confirmed
                </h3>
                <p className="text-sm text-[#9aa0b0] max-w-md mx-auto">
                  Your reference dossier ID is{' '}
                  <span className="font-mono font-bold text-[#f59e0b]">{submissionId}</span>. Our
                  lead engineer for <span className="text-[#ffffff] font-semibold">{district}</span>{' '}
                  will contact you at <span className="text-[#ffffff] font-semibold">{phone}</span> to
                  schedule the drone photogrammetry and LT panel assessment.
                </p>

                <div className="p-4 bg-[#181b25] border border-[#222735] max-w-md mx-auto text-left text-xs font-mono space-y-1.5">
                  <div className="text-[#6c7285]">PRE-ENGINEERED ESTIMATE:</div>
                  <div className="text-[#ffffff] font-bold">Recommended Capacity: {estimatedKw} kWp</div>
                  <div className="text-[#f59e0b]">Subsidy Estimate: {estimatedSubsidy}</div>
                  <div className="text-[#9aa0b0]">Required Roof Area: ~{estimatedRoofArea} sq ft</div>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                  {contactWaUrl && (
                    <a
                      href={contactWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-2.5 bg-[#10b981] hover:bg-[#059669] text-xs font-mono uppercase text-white font-bold transition-colors flex items-center justify-center gap-2"
                    >
                      <span className="material-symbols-outlined text-base">chat</span>
                      <span>Continue on WhatsApp</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="px-6 py-2.5 bg-[#181b25] hover:bg-[#222735] text-xs font-mono uppercase text-[#ffffff] border border-[#222735] transition-colors cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                {/* Step 1: Client Information */}
                <div>
                  <span className="text-xs font-mono text-[#6c7285] uppercase tracking-wider block mb-3">
                    01 // CLIENT &amp; LOCATION PARTICULARS
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-[#c5c8d6] font-semibold block mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Dr. Rajesh Menon"
                        className="w-full bg-[#181b25] border border-[#222735] px-3.5 py-2.5 text-sm text-[#ffffff] focus:border-[#f59e0b] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-[#c5c8d6] font-semibold block mb-1">
                        Contact Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98460 00000"
                        className="w-full bg-[#181b25] border border-[#222735] px-3.5 py-2.5 text-sm text-[#ffffff] focus:border-[#f59e0b] focus:outline-none font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-[#c5c8d6] font-semibold block mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="rajesh.menon@gmail.com"
                        className="w-full bg-[#181b25] border border-[#222735] px-3.5 py-2.5 text-sm text-[#ffffff] focus:border-[#f59e0b] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-[#c5c8d6] font-semibold block mb-1">
                        Kerala District *
                      </label>
                      <select
                        value={district}
                        onChange={(e) => setDistrict(e.target.value)}
                        className="w-full bg-[#181b25] border border-[#222735] px-3.5 py-2.5 text-sm text-[#ffffff] focus:border-[#f59e0b] focus:outline-none font-mono"
                      >
                        {KERALA_DISTRICTS.map((dist) => (
                          <option key={dist} value={dist}>
                            {dist}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-xs text-[#c5c8d6] font-semibold block mb-1">
                        Township / Panchayath *
                      </label>
                      <input
                        type="text"
                        required
                        value={township}
                        onChange={(e) => setTownship(e.target.value)}
                        placeholder="e.g. Irinjalakuda / Kakkanad / Kaloor"
                        className="w-full bg-[#181b25] border border-[#222735] px-3.5 py-2.5 text-sm text-[#ffffff] focus:border-[#f59e0b] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-[#c5c8d6] font-semibold block mb-1">
                        KSEB 13-Digit Consumer Number
                      </label>
                      <input
                        type="text"
                        value={consumerNumber}
                        onChange={(e) => setConsumerNumber(e.target.value)}
                        placeholder="1155443322110 (from bill)"
                        className="w-full bg-[#181b25] border border-[#222735] px-3.5 py-2.5 text-sm text-[#ffffff] focus:border-[#f59e0b] focus:outline-none font-mono"
                      />
                    </div>
                  </div>
                </div>

                {/* Step 2: Architectural & Tariff Profile */}
                <div className="pt-4 border-t border-[#1e2330]">
                  <span className="text-xs font-mono text-[#6c7285] uppercase tracking-wider block mb-3">
                    02 // ARCHITECTURAL &amp; ENERGY PROFILE
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-[#c5c8d6] font-semibold block mb-1">
                        Property Classification
                      </label>
                      <select
                        value={propertyType}
                        onChange={(e) => setPropertyType(e.target.value)}
                        className="w-full bg-[#181b25] border border-[#222735] px-3.5 py-2.5 text-sm text-[#ffffff] focus:border-[#f59e0b] focus:outline-none"
                      >
                        <option value="Residential Villa">Residential Villa / Independent Home</option>
                        <option value="Commercial Facility">Commercial Facility / Cold Storage</option>
                        <option value="Plantation Bungalow">Plantation Bungalow / Eco-Retreat</option>
                        <option value="Inverter Repair & Service">Inverter Repair & Service</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs text-[#c5c8d6] font-semibold block mb-1">
                        Roof Architecture
                      </label>
                      <select
                        value={roofType}
                        onChange={(e) => setRoofType(e.target.value)}
                        className="w-full bg-[#181b25] border border-[#222735] px-3.5 py-2.5 text-sm text-[#ffffff] focus:border-[#f59e0b] focus:outline-none"
                      >
                        <option value="RCC Flat Slab">RCC Flat Concrete Slab</option>
                        <option value="Mangalore Sloped Tile">Sloped Mangalore Clay Tile</option>
                        <option value="Standing Seam Metal">Standing Seam Metal Roof</option>
                        <option value="Elevated Truss Structure">Elevated Steel Truss Canopy</option>
                      </select>
                    </div>
                  </div>

                  {/* Bi-Monthly Bill Slider */}
                  <div className="mt-4 bg-[#181b25] p-4 border border-[#222735]">
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-xs text-[#ffffff] font-semibold">
                        Average Bi-Monthly KSEB Electricity Bill (₹)
                      </label>
                      <span className="text-sm font-mono font-bold text-[#f59e0b]">
                        ₹{bimonthlyBill.toLocaleString('en-IN')} / 2 Months
                      </span>
                    </div>
                    <input
                      type="range"
                      min="1500"
                      max="35000"
                      step="500"
                      value={bimonthlyBill}
                      onChange={(e) => setBimonthlyBill(Number(e.target.value))}
                      className="w-full h-1.5 bg-[#222735] accent-[#f59e0b] rounded-lg cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] font-mono text-[#6c7285] mt-1">
                      <span>₹1,500</span>
                      <span>₹10,000</span>
                      <span>₹20,000</span>
                      <span>₹35,000+</span>
                    </div>
                  </div>

                  {/* Primary System Goal */}
                  <div className="mt-4">
                    <label className="text-xs text-[#c5c8d6] font-semibold block mb-1">
                      Primary Objective
                    </label>
                    <select
                      value={targetGoal}
                      onChange={(e) => setTargetGoal(e.target.value)}
                      className="w-full bg-[#181b25] border border-[#222735] px-3.5 py-2.5 text-sm text-[#ffffff] focus:border-[#f59e0b] focus:outline-none"
                    >
                      <option value="Zero Bill + Battery Backup">
                        Zero Electricity Bill + Lithium Battery Backup (Monsoon UPS)
                      </option>
                      <option value="Net-Metered Zero Bill Only">
                        100% Net-Metered Zero Bill Only (Lowest Capex)
                      </option>
                      <option value="Plantation Off-Grid Microgrid">
                        Independent Plantation Off-Grid Microgrid
                      </option>
                      <option value="Existing Plant Repair / Battery Retrofit">
                        Repair Faulty Inverter / Retrofit Lithium Battery Bank
                      </option>
                    </select>
                  </div>

                  <div className="mt-4">
                    <label className="text-xs text-[#c5c8d6] font-semibold block mb-1">
                      Special Requirements / Site Remarks
                    </label>
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g. 2 ACs running at night, 1HP well pump in morning, heavy tree shade on East side..."
                      className="w-full bg-[#181b25] border border-[#222735] px-3.5 py-2 text-xs text-[#ffffff] focus:border-[#f59e0b] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Instant Calculation Preview */}
                <div className="p-4 bg-[#0a0c10] border border-[#222735] space-y-2 text-xs font-mono">
                  <div className="flex justify-between text-[#9aa0b0]">
                    <span>Suggested Rooftop Capacity:</span>
                    <span className="text-[#ffffff] font-bold">{estimatedKw} kWp DC</span>
                  </div>
                  <div className="flex justify-between text-[#9aa0b0]">
                    <span>Subsidy Entitlement:</span>
                    <span className="text-[#10b981] font-bold">{estimatedSubsidy}</span>
                  </div>
                  <div className="flex justify-between text-[#9aa0b0]">
                    <span>Estimated Daily Generation:</span>
                    <span className="text-[#f59e0b]">{(estimatedKw * 4.2).toFixed(1)} kWh Units</span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#10b981] hover:bg-[#059669] text-white font-bold text-sm tracking-wide uppercase transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                >
                  <span className="material-symbols-outlined text-lg">chat</span>
                  Submit &amp; Dispatch Audit to WhatsApp
                </button>
                <span className="text-[10px] text-center block text-[#6c7285] font-mono">
                  Includes physical site visit, KSEB Sub-Division feasibility check &amp; zero-cost quote
                </span>
              </form>
            )}
          </div>

          {/* Right Column: Engineering Operations Center & Service Lab (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Kottanellur Operations Desk Card */}
            <div className="bg-[#12151e] border border-[#222735] p-6 sm:p-8 relative">
              <div className="flex items-center justify-between pb-4 border-b border-[#222735]">
                <span className="text-xs font-mono text-[#f59e0b] uppercase tracking-wider">
                  CENTRAL ENGINEERING HUB
                </span>
                <span className="text-[10px] font-mono text-[#10b981] bg-[#10b981]/10 px-2 py-0.5 border border-[#10b981]/30">
                  OPERATIONAL // 08:00 – 20:00
                </span>
              </div>

              <h3 className="font-display text-xl font-bold text-[#ffffff] mt-4 uppercase">
                LUXEL Operations &amp; Certified Service Lab
              </h3>

              <div className="mt-4 space-y-3 text-xs text-[#9aa0b0]">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-[#f59e0b] text-base shrink-0 mt-0.5">
                    location_on
                  </span>
                  <div>
                    <span className="text-[#ffffff] font-semibold block">Kottanellur Lab Facility:</span>
                    <span>Main Road, Kottanellur, Thrissur Dist., Kerala - 680662</span>
                    <span className="text-[11px] font-mono text-[#6c7285] block mt-0.5">
                      GPS: 10.3524° N, 76.2411° E (Irinjalakuda Corridor)
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-[#10b981] text-base shrink-0 mt-0.5">
                    call
                  </span>
                  <div>
                    <span className="text-[#ffffff] font-semibold block">Direct Technical Hotline:</span>
                    <span className="font-mono text-[#ffffff]">+91 97451 22899 / +91 94471 34910</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-[#3b82f6] text-base shrink-0 mt-0.5">
                    mark_email_read
                  </span>
                  <div>
                    <span className="text-[#ffffff] font-semibold block">Engineering Desk:</span>
                    <span className="font-mono text-[#c5c8d6]">projects@luxelsolar.in</span>
                  </div>
                </div>
              </div>

              {/* Map Graphic / Reference */}
              <div className="mt-6 border border-[#222735] overflow-hidden bg-[#0a0c10] relative group">
                <img
                  src={IMAGES.IRINJALAKUDA_MAP_OVERVIEW}
                  alt="Irinjalakuda Kottanellur Regional Hub"
                  className="w-full h-44 object-cover filter brightness-90 contrast-110 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1017] via-transparent to-transparent" />
                <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-[#ffffff]">
                  <span className="bg-[#0a0c10]/80 px-2 py-0.5 border border-[#222735]">
                    KOTTANELLUR SERVICE LAB
                  </span>
                  <span className="text-[#f59e0b]">THRISSUR // CENTRAL KERALA</span>
                </div>
              </div>

              {/* Lab Capabilities */}
              <div className="mt-6 pt-5 border-t border-[#1e2330]">
                <span className="text-xs font-mono text-[#ffffff] uppercase tracking-wider block mb-2 font-semibold">
                  LAB SERVICES OFFERED
                </span>
                <ul className="space-y-1.5 text-xs text-[#9aa0b0]">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#f59e0b]" />
                    <span>Inverter PCB component repair &amp; IGBT module re-soldering</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#f59e0b]" />
                    <span>High-voltage LiFePO4 battery capacity re-calibration</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#f59e0b]" />
                    <span>KSEB Section Office test-bench meter certification support</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#f59e0b]" />
                    <span>Emergency warranty advance-replacements for installed clients</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Response Radii across Kerala */}
            <div className="bg-[#12151e] border border-[#222735] p-6">
              <span className="text-xs font-mono text-[#f59e0b] uppercase tracking-wider block mb-3">
                FIELD RESPONSE NETWORK // KERALA DISTRICTS
              </span>
              <div className="space-y-2">
                {DISTRICT_HUBS.map((hub, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-2.5 bg-[#181b25] border border-[#222735] text-xs font-mono"
                  >
                    <div>
                      <span className="text-[#ffffff] font-semibold block">{hub.name}</span>
                      <span className="text-[10px] text-[#6c7285]">{hub.status}</span>
                    </div>
                    <span className="text-[#10b981] font-bold">{hub.eta}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Comprehensive Kerala Solar FAQ Accordion */}
      <section className="py-16 px-4 sm:px-6 lg:px-10 max-w-[1536px] mx-auto border-b border-[#222735]">
        <div className="mb-10 text-center max-w-3xl mx-auto">
          <span className="text-[#f59e0b] font-mono text-xs uppercase tracking-wider block">
            KNOWLEDGE BASE // FREQUENTLY ASKED QUESTIONS
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#ffffff] mt-1 uppercase">
            Everything You Need To Know About Solar In Kerala
          </h2>
          <p className="text-sm text-[#9aa0b0] mt-2">
            Clear, transparent answers regarding KSEB net-metering, PM Surya Ghar subsidies,
            monsoon cloud generation, and maintenance.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className="bg-[#12151e] border border-[#222735] transition-all overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full text-left p-5 flex items-center justify-between gap-4 cursor-pointer hover:bg-[#181b25]/70 transition-colors"
                >
                  <span className="font-display text-base font-semibold text-[#ffffff] flex items-center gap-3">
                    <span className="font-mono text-xs text-[#f59e0b] px-2 py-0.5 bg-[#181b25] border border-[#222735]">
                      0{idx + 1}
                    </span>
                    {faq.q}
                  </span>
                  <span
                    className={`material-symbols-outlined text-[#f59e0b] transition-transform duration-200 shrink-0 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  >
                    expand_more
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-sm text-[#9aa0b0] leading-relaxed border-t border-[#1e2330]">
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Direct Action Strip */}
      <section className="py-12 px-4 sm:px-6 lg:px-10 max-w-[1536px] mx-auto text-center">
        <h3 className="font-display text-xl sm:text-2xl font-bold text-[#ffffff] uppercase">
          Speak Directly With Our Lead EPC Engineer
        </h3>
        <p className="text-xs sm:text-sm text-[#9aa0b0] mt-2 max-w-xl mx-auto">
          Need a rapid review of an existing quotation or technical advice on Mangalore tile roof mounting?
          Call our Irinjalakuda desk immediately.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <a
            href="tel:+919745122899"
            className="px-6 py-3 bg-[#f59e0b] hover:bg-[#d97706] text-[#0a0c10] font-bold text-xs uppercase tracking-wider transition-colors inline-flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-base">call</span>
            Call +91 97451 22899
          </a>
          <button
            type="button"
            onClick={() => onNavigate('overview')}
            className="px-6 py-3 bg-[#181b25] hover:bg-[#222735] text-[#ffffff] font-bold text-xs uppercase tracking-wider transition-colors border border-[#222735] cursor-pointer"
          >
            Back to Overview
          </button>
        </div>
      </section>
    </div>
  );
};
