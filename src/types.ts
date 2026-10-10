export type ScreenTab =
  | 'overview'
  | 'solar-systems'
  | 'storage-and-inverters'
  | 'installation-and-engineering'
  | 'contact-and-consultation';

export interface TopologyItem {
  id: 'ongrid' | 'hybrid' | 'offgrid';
  archCode: string;
  badge: string;
  isFlagship?: boolean;
  title: string;
  description: string;
  specs: {
    label: string;
    value: string;
    highlight?: boolean;
    tertiary?: boolean;
  }[];
  modalTitle: string;
  modalSubtitle: string;
  efficiency: string;
  detailedOverview: string;
  certifications: string;
  protection: string;
}

export interface ResidentialTier {
  tierNumber: string;
  phaseLabel: string;
  capacityKw: number;
  subtitle: string;
  dailyGeneration: string;
  roofFootprint: string;
  centralSubsidy: string;
  highlightMetaLabel: string;
  highlightMetaValue: string;
  recommended?: boolean;
}

export interface ProtocolStep {
  stepNumber: string;
  shortTitle: string;
  subtitle: string;
  standard: string;
  fullTitle: string;
  description: string;
  tolerance: string;
  performanceGain: string;
  toleranceSubtext: string;
  gainSubtext: string;
  checklist: string[];
}

export interface ComplianceRow {
  domain: string;
  standard: string;
  mandatedSpec: string;
  verification: string;
  status: string;
}

export interface ModalData {
  isOpen: boolean;
  title: string;
  subtitle: string;
  efficiency: string;
  description: string;
  certifications?: string;
  protection?: string;
}
