import React from 'react';
import { ModalData } from '../types';

interface TopologyModalProps {
  modalData: ModalData;
  onClose: () => void;
  onAuditClick: () => void;
}

export const TopologyModal: React.FC<TopologyModalProps> = ({
  modalData,
  onClose,
  onAuditClick
}) => {
  if (!modalData.isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#000000]/70 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-[#ffffff] max-w-lg w-full rounded-xl p-6 sm:p-8 shadow-2xl relative space-y-5 border border-[#e2e2e4]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#45464b] hover:text-[#000000] p-1 rounded-full hover:bg-[#f3f3f5] transition-colors cursor-pointer"
          aria-label="Close specification modal"
        >
          <span className="material-symbols-outlined text-[24px]">close</span>
        </button>

        <div>
          <span className="font-mono text-[11px] text-[#805600] uppercase tracking-widest block mb-1">
            SPECIFICATION BLUEPRINT
          </span>
          <h3 className="font-display text-2xl text-[#000000] uppercase font-normal">
            {modalData.title}
          </h3>
          <p className="font-mono text-xs text-[#45464b] uppercase mt-1">
            {modalData.subtitle}
          </p>
        </div>

        <div className="p-3.5 bg-[#f3f3f5] rounded border border-[#e2e2e4] flex justify-between items-center">
          <span className="font-mono text-xs text-[#45464b] uppercase">
            SYSTEM EFFICIENCY INDEX:
          </span>
          <span className="font-display text-xl text-[#000000] font-semibold">
            {modalData.efficiency}
          </span>
        </div>

        <p className="font-sans text-sm text-[#45464b] leading-relaxed">
          {modalData.description}
        </p>

        <div className="space-y-2 pt-1 font-mono text-xs">
          <div className="flex justify-between py-1.5 bg-[#f9f9fb] px-3 rounded border border-[#e2e2e4]">
            <span className="text-[#45464b] uppercase">Certifications</span>
            <span className="text-[#000000] font-medium text-right">
              {modalData.certifications || 'IEC 62109, IEC 61727, KSEB Technical Standard'}
            </span>
          </div>
          <div className="flex justify-between py-1.5 bg-[#f9f9fb] px-3 rounded border border-[#e2e2e4]">
            <span className="text-[#45464b] uppercase">Monsoon Saline Protection</span>
            <span className="text-[#000000] font-medium text-right">
              {modalData.protection || 'IP66 Sealed Aluminum Alloy Enclosure'}
            </span>
          </div>
        </div>

        <div className="pt-3 flex gap-2">
          <button
            onClick={() => {
              onClose();
              onAuditClick();
            }}
            className="w-full py-3 bg-[#000000] text-[#ffffff] hover:bg-[#181b25] rounded font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer font-medium"
          >
            Audit My Roof For This Topology
          </button>
        </div>
      </div>
    </div>
  );
};
