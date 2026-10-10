import React, { useState } from 'react';
import { KERALA_DISTRICTS } from '../data/solarData';
import { getWhatsAppUrl, openWhatsAppMessage } from '../utils/whatsapp';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [district, setDistrict] = useState('Thrissur');
  const [propertyType, setPropertyType] = useState('Residential Villa');
  const [bimonthlyBill, setBimonthlyBill] = useState(6000);
  const [systemPreference, setSystemPreference] = useState<'hybrid' | 'ongrid' | 'offgrid'>('hybrid');
  const [isSuccess, setIsSuccess] = useState(false);
  const [quoteId, setQuoteId] = useState('');
  const [lastWhatsAppUrl, setLastWhatsAppUrl] = useState('');

  if (!isOpen) return null;

  // Live Calculations
  const calculatedKw = Math.max(2, Math.min(20, Math.round((bimonthlyBill / 1200) * 10) / 10));
  const estimatedSubsidy =
    propertyType === 'Residential Villa'
      ? calculatedKw >= 3
        ? 78000
        : calculatedKw >= 2
        ? 60000
        : 30000
      : 0;

  const estimated25YrSavings = Math.round((bimonthlyBill * 6 * 25 * 0.85) / 100000); // In Lakhs ₹

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedId = 'LX-QTE-' + Math.floor(100000 + Math.random() * 900000);
    setQuoteId(generatedId);

    const waMessage = `*LUXEL SOLAR // CUSTOM QUOTE REQUEST*
📋 Reference: ${generatedId}

👤 *Name:* ${name}
📞 *Phone:* ${phone}
📍 *District:* ${district}, Kerala
🏠 *Property:* ${propertyType}
⚡ *Bi-Monthly KSEB Bill:* ₹${bimonthlyBill.toLocaleString('en-IN')}
🔧 *Architecture:* ${systemPreference.toUpperCase()}

📊 *SYSTEM SPECIFICATION:*
• Suggested Solar Plant: ${calculatedKw} kWp
• Central Subsidy: ${estimatedSubsidy > 0 ? `₹${estimatedSubsidy.toLocaleString('en-IN')}` : 'Commercial / Standard'}
• Est. 25-Year Net Savings: ~₹${estimated25YrSavings} Lakhs
• KSEB Net-Meter Approval: Turnkey Managed

Please send me the formal quotation and schedule a site survey.`;

    const url = getWhatsAppUrl(waMessage);
    setLastWhatsAppUrl(url);
    openWhatsAppMessage(waMessage);
    setIsSuccess(true);
  };

  const handleReset = () => {
    setIsSuccess(false);
    setName('');
    setPhone('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#0f121a] border border-[#222735] w-full max-w-xl max-h-[90vh] overflow-y-auto text-[#e0e3eb] shadow-2xl relative">
        {/* Top Header */}
        <div className="p-5 sm:p-6 border-b border-[#222735] flex items-center justify-between bg-[#12151e]">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#f59e0b]" />
              <span className="font-mono text-xs uppercase tracking-wider text-[#f59e0b]">
                KERALA EPC SOLAR ESTIMATOR
              </span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#ffffff] mt-0.5">
              Request Customized Solar &amp; Storage Quote
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded bg-[#181b25] border border-[#222735] text-[#9aa0b0] hover:text-[#ffffff] hover:border-[#f59e0b] flex items-center justify-center transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {isSuccess ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#10b981]/10 border border-[#10b981] flex items-center justify-center mx-auto">
                <span className="material-symbols-outlined text-3xl text-[#10b981]">task_alt</span>
              </div>
              <h3 className="font-display text-xl font-bold text-[#ffffff]">
                Engineering Quotation Initiated!
              </h3>
              <p className="text-sm text-[#9aa0b0]">
                Reference Dossier ID:{' '}
                <span className="font-mono font-bold text-[#f59e0b]">{quoteId}</span>
              </p>
              <div className="p-4 bg-[#181b25] border border-[#222735] text-left text-xs font-mono space-y-2">
                <div className="flex justify-between">
                  <span className="text-[#6c7285]">Estimated System:</span>
                  <span className="text-[#ffffff] font-bold">{calculatedKw} kWp {systemPreference.toUpperCase()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6c7285]">PM Surya Ghar Subsidy:</span>
                  <span className="text-[#10b981] font-bold">₹{estimatedSubsidy.toLocaleString('en-IN')} Direct Credit</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6c7285]">Estimated 25-Yr Net Savings:</span>
                  <span className="text-[#f59e0b] font-bold">~₹{estimated25YrSavings} Lakhs</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6c7285]">KSEB Liaison:</span>
                  <span className="text-[#ffffff]">100% Turnkey Handled</span>
                </div>
              </div>
              <p className="text-xs text-[#6c7285]">
                Our senior solar engineer for {district} will respond via WhatsApp or call {phone} promptly.
              </p>
              {lastWhatsAppUrl && (
                <a
                  href={lastWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-[#10b981] hover:bg-[#059669] text-white font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 shadow-md cursor-pointer"
                >
                  <span className="material-symbols-outlined text-base">chat</span>
                  <span>Continue on WhatsApp</span>
                </a>
              )}
              <button
                type="button"
                onClick={handleReset}
                className="w-full py-3 bg-[#181b25] text-[#ffffff] font-bold text-xs uppercase tracking-wider transition-colors hover:bg-[#222735] border border-[#222735] cursor-pointer mt-2"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs text-[#c5c8d6] font-semibold block mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Adv. K. Menon"
                  className="w-full bg-[#181b25] border border-[#222735] px-3.5 py-2 text-sm text-[#ffffff] focus:border-[#f59e0b] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-[#c5c8d6] font-semibold block mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98460 12345"
                    className="w-full bg-[#181b25] border border-[#222735] px-3.5 py-2 text-sm text-[#ffffff] focus:border-[#f59e0b] focus:outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="text-xs text-[#c5c8d6] font-semibold block mb-1">
                    Kerala District *
                  </label>
                  <select
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="w-full bg-[#181b25] border border-[#222735] px-3.5 py-2 text-sm text-[#ffffff] focus:border-[#f59e0b] focus:outline-none font-mono"
                  >
                    {KERALA_DISTRICTS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* System Preference */}
              <div>
                <label className="text-xs text-[#c5c8d6] font-semibold block mb-1.5">
                  Desired System Architecture
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {[
                    { id: 'hybrid', label: 'Hybrid (Battery)', desc: 'Zero Blackout' },
                    { id: 'ongrid', label: 'On-Grid', desc: 'Lowest Capex' },
                    { id: 'offgrid', label: 'Off-Grid', desc: 'Microgrid' }
                  ].map((sys) => (
                    <button
                      key={sys.id}
                      type="button"
                      onClick={() => setSystemPreference(sys.id as any)}
                      className={`p-2.5 text-left border transition-all cursor-pointer ${
                        systemPreference === sys.id
                          ? 'bg-[#1e2330] border-[#f59e0b] text-[#ffffff]'
                          : 'bg-[#181b25] border-[#222735] text-[#6c7285]'
                      }`}
                    >
                      <span className="text-xs font-bold block">{sys.label}</span>
                      <span className="text-[10px] font-mono text-[#9aa0b0] block">{sys.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Slider for Electricity Bill */}
              <div className="bg-[#181b25] p-3.5 border border-[#222735]">
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs text-[#ffffff] font-semibold">
                    Bi-Monthly KSEB Bill (₹)
                  </label>
                  <span className="font-mono text-xs font-bold text-[#f59e0b]">
                    ₹{bimonthlyBill.toLocaleString('en-IN')}
                  </span>
                </div>
                <input
                  type="range"
                  min="2000"
                  max="30000"
                  step="500"
                  value={bimonthlyBill}
                  onChange={(e) => setBimonthlyBill(Number(e.target.value))}
                  className="w-full h-1.5 bg-[#222735] accent-[#f59e0b] rounded cursor-pointer"
                />
              </div>

              {/* Live Preview Box */}
              <div className="p-3 bg-[#0a0c10] border border-[#222735] text-xs font-mono space-y-1">
                <div className="flex justify-between text-[#9aa0b0]">
                  <span>Estimated Solar Plant:</span>
                  <span className="text-[#ffffff] font-bold">{calculatedKw} kWp</span>
                </div>
                <div className="flex justify-between text-[#9aa0b0]">
                  <span>Eligible Subsidy:</span>
                  <span className="text-[#10b981] font-bold">
                    {estimatedSubsidy > 0 ? `₹${estimatedSubsidy.toLocaleString('en-IN')}` : 'Commercial'}
                  </span>
                </div>
                <div className="flex justify-between text-[#9aa0b0]">
                  <span>Estimated 25-Year Savings:</span>
                  <span className="text-[#f59e0b] font-bold">~₹{estimated25YrSavings} Lakhs</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#10b981] hover:bg-[#059669] text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-lg flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined text-base">chat</span>
                  <span>Send Quote Request to WhatsApp</span>
                </button>
              </div>

              <div className="text-center pt-2 border-t border-[#1e2330]">
                <span className="text-[11px] text-[#6c7285]">
                  Need immediate phone assistance? Call{' '}
                  <a href="tel:+919745122899" className="text-[#f59e0b] font-mono hover:underline">
                    +91 97451 22899
                  </a>
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
