import React from 'react';

export const EmergencyBanner: React.FC = () => {
  return (
    <section className="w-full px-4 sm:px-6 lg:px-10 py-6 max-w-[1536px] mx-auto">
      <div className="w-full p-6 sm:p-8 lg:p-10 bg-[#141722] text-[#ffffff] rounded-2xl shadow-sm relative overflow-hidden border border-[#2b3040]">
        {/* Ambient technical waveform vector background */}
        <div className="absolute right-0 top-0 w-96 h-full opacity-10 pointer-events-none">
          <svg className="w-full h-full stroke-current" fill="none" viewBox="0 0 200 200">
            <path
              d="M0,100 L40,100 L55,40 L70,160 L85,80 L100,120 L115,100 L200,100"
              strokeWidth="2"
            />
          </svg>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative z-10">
          <div className="lg:col-span-8 space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ba1a1a] animate-ping"></span>
              <span className="font-mono text-xs text-[#ffba44] uppercase tracking-wider font-semibold">
                URGENT FIELD DISPATCH // INVERTER SERVICE HOTLINE
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl text-[#ffffff] font-normal tracking-tight">
              Grid-Sync Shutdown, Error Codes, or Battery Trip?
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#808390] max-w-2xl leading-relaxed">
              Our rapid diagnostic unit responds to microinverter halts, string inverter fault codes (Growatt, Deye, Solis, Sungrow, GoodWe, Enphase), and KSEB export meter discrepancies across all Kerala installations—regardless of original installer.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end justify-center w-full">
            <a
              href="tel:+919876543210"
              className="w-full sm:w-auto px-4 sm:px-5 py-3 sm:py-3.5 bg-[#fdb329] text-[#281800] hover:bg-[#ffba44] transition-all rounded flex items-center justify-center gap-2 font-mono text-[11px] sm:text-xs uppercase tracking-wider font-semibold shadow-md text-center"
            >
              <span className="material-symbols-outlined text-[18px] sm:text-[20px] shrink-0">support_agent</span>
              <span className="truncate">EMERGENCY DISPATCH: +91 98765 43210</span>
            </a>
            <span className="font-mono text-[10px] sm:text-[11px] text-[#808390] text-center lg:text-right uppercase">
              TYPICAL DIAGNOSTIC RESPONSE ≤ 180 MINUTES IN KERALA
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
