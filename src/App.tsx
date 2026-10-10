/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ScreenTab, ModalData } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { EmergencyBanner } from './components/EmergencyBanner';
import { TopologyModal } from './components/TopologyModal';
import { QuoteModal } from './components/QuoteModal';
import { OverviewScreen } from './components/screens/OverviewScreen';
import { SolarSystemsScreen } from './components/screens/SolarSystemsScreen';
import { StorageInvertersScreen } from './components/screens/StorageInvertersScreen';
import { InstallationScreen } from './components/screens/InstallationScreen';
import { ContactScreen } from './components/screens/ContactScreen';

export default function App() {
  const [activeTab, setActiveTab] = useState<ScreenTab>('overview');
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [modalData, setModalData] = useState<ModalData>({
    isOpen: false,
    title: '',
    subtitle: '',
    efficiency: '',
    description: '',
    certifications: '',
    protection: ''
  });

  const handleTabChange = (tab: ScreenTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAudit = () => {
    setIsQuoteOpen(true);
  };

  const isDarkScreen =
    activeTab === 'storage-and-inverters' ||
    activeTab === 'installation-and-engineering' ||
    activeTab === 'contact-and-consultation';

  return (
    <div
      className={`min-h-screen w-full overflow-x-hidden flex flex-col transition-colors duration-200 ${
        isDarkScreen ? 'bg-[#0a0c10] text-[#e0e3eb]' : 'bg-[#f9f9fb] text-[#1a1c1d]'
      } selection:bg-[#f59e0b] selection:text-[#0a0c10]`}
    >
      {/* Fixed Sticky Header */}
      <Header
        activeTab={activeTab}
        onTabChange={handleTabChange}
        onOpenQuote={() => setIsQuoteOpen(true)}
      />

      {/* Main Screen Content */}
      <main className="flex-1 pt-20">
        {activeTab === 'overview' && (
          <OverviewScreen
            onNavigate={handleTabChange}
            onOpenAudit={handleOpenAudit}
          />
        )}

        {activeTab === 'solar-systems' && (
          <SolarSystemsScreen
            onOpenModal={setModalData}
            onOpenAudit={handleOpenAudit}
          />
        )}

        {activeTab === 'storage-and-inverters' && (
          <StorageInvertersScreen
            onNavigate={handleTabChange}
            onOpenAudit={handleOpenAudit}
          />
        )}

        {activeTab === 'installation-and-engineering' && (
          <InstallationScreen
            onNavigate={handleTabChange}
            onOpenAudit={handleOpenAudit}
          />
        )}

        {activeTab === 'contact-and-consultation' && (
          <ContactScreen onNavigate={handleTabChange} />
        )}

        {/* Urgent Service Hotline Banner */}
        <div className="mt-16">
          <EmergencyBanner />
        </div>
      </main>

      {/* Architectural Comprehensive Footer */}
      <Footer onNavigate={handleTabChange} onOpenAudit={handleOpenAudit} />

      {/* Blueprint Specification Modal */}
      <TopologyModal
        modalData={modalData}
        onClose={() => setModalData((prev) => ({ ...prev, isOpen: false }))}
        onAuditClick={() => {
          setModalData((prev) => ({ ...prev, isOpen: false }));
          setIsQuoteOpen(true);
        }}
      />

      {/* Interactive Quotation & Feasibility Modal */}
      <QuoteModal isOpen={isQuoteOpen} onClose={() => setIsQuoteOpen(false)} />

      {/* Quick Floating Action for Mobile */}
      <aside aria-label="Quick contact actions" className="fixed bottom-4 right-4 z-40 sm:hidden flex items-center gap-2">
        <a
          href="tel:+919745122899"
          className="w-12 h-12 rounded-full bg-[#181b25] border border-[#222735] text-[#f59e0b] flex items-center justify-center shadow-2xl active:scale-95 transition-transform"
          aria-label="Call Solar Hotline"
        >
          <span className="material-symbols-outlined text-2xl">call</span>
        </a>
        <button
          type="button"
          onClick={() => setIsQuoteOpen(true)}
          className="px-4 h-12 rounded-full bg-[#f59e0b] text-[#0a0c10] font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-2xl active:scale-95 transition-transform cursor-pointer"
        >
          <span className="material-symbols-outlined text-base">request_quote</span>
          <span>Quote</span>
        </button>
      </aside>
    </div>
  );
}
