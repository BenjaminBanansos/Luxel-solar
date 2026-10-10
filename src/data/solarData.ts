import { TopologyItem, ResidentialTier, ProtocolStep, ComplianceRow } from '../types';

export const IMAGES = {
  RESIDENTIAL_VILLA_ROOFTOP:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCRx62IYqQYunW5icv_m-7QZjbDT3AgOMHeNaAIBp0IxZJ8wgQLAnwYiW7K0Rvjsn2YTbWAr90FsQYRutn6IYbMcTbn8QTciINT6Ubo814Y1qPg-vtYJaqYYrUvvTYZj8edNrd-JYShBbuudaS4Akfu9XoLYEFRaBlK1N8K0bSokpROOR80vpZgW4lD_PLozChclbpfc719O29EY4aT40tFNgsuUaHGp6Bo_fbrbLrPrX-K73MUvjP9',
  KOCHI_COLD_STORAGE_INDUSTRIAL:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCoVTx_2PViPTjQ8eMBp_Le-HrUdSlZuuIo-24kB8g_Uz7bdL5_xRX27yKQ9jsVTjsl-osgYS5jRvAMQnVAIjgI8kwV_4LDLHUEHxwHhF_W34gcuYCL7gE6tRfgqXVtvg27Fvv2oFoWtXixSwT2nku07f_nlzivb4xpUzewiYTGQxR6zGLWuVNYrpTw56mOcK0MatzJa2OXZ3pejog2joo-GEV0g3MT-jcYKBOAUTpktnD8_RJquNPy',
  ENGINEERING_RACKING_CLOSEUP:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuD93XpsZTASrVNtmcET7iDkiIeJweW6ild3F0hRpVwbDtWVXbN491kdjG5ptDTS-n3fD9BYg64C5-vvNyZ73B0Jd0K1AhA8uyzXQ89sqlWSysol7WnKgJRmmF9HYtee9FNWPy3iSKUUsmc1SuNvR_KkGycZ50es1GzerojJ_oOyRHIb7VjU90jSPaeSKoiQJfb4_msuMc4YKbsQqG1UlvLEa93Dq_iSBWjTKq4jKPI6n1yFgeQzNRpd',
  VILLA_STANDING_SEAM_THRISSUR:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuA0NPkzxOhpLfBWRvXEfztq-_y0qHcB7a9y7YFJ7IQhIEY-XjnZoVXFJHEXp-796GvZgWk2gEkLGyrGsfkdRQMZRAerFT1rw4MfVztzx01TuicZfwkxREBy6is_fDeXxpylRW8IA5qvqO1p1jPCEB60htUQWdMZL0u6SUClPK8LnkMjxvmXKqRUHWFCblAjaAvcSWS6iXeLGXSKAqJXzQZ_m1h-KDlrDNCLwL2Tr4kjvhbeKd3r7XvN',
  HOME_ROOFTOP_SNAPSHOT_MENON:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDu3F1DKcPLNlWZa5ur4w_o-GQ2yhU0IM7jCr0-5AtOuAPLEnFTrUuvmtUztrkG3ujxyKkCr0rqIpbV0e1THtb7JNg5DiKHjtM_7KhsdoTW_n4gco7W30pqUCsU-QaSivOnCMHCDWSLcvqH44pFmntZeqO8c1fTO-9CvqpCssTpI6jCpwN_8A-J_O9FNiBHlU_F5eLn2p12AIQawsOqA6ofWcLPtLC45_6qK1TTkxM',
  ENGINEERS_ON_SITE:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBggSmKU3yiXohPcmQ26NRO4JZeszA_NstsOF28dO5tjGoeVfd7emeLOy3tq5h5j6CI_2srlQNrlNrDpawkz3Ci48kJSVj573lCDLIJC9oZNitKsDA62c2qV4GKA4xEtIfS1WYtGYRy41sTQ8fpOrIqpu1RRAhrCNCqPMUz-GRSS89vVlil8thLzXgbtUrrlpk-5aMg-8yBIXepQAMHO6c4xWhOHXFlDZGs-O35dd4',
  IRINJALAKUDA_MAP_OVERVIEW:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCqW3ts30TpZ97fd8UIr9tno_iIYdY_HgaX89RlDs_THthV1M8FoGrXvdr-ABdFJnOt225n-p-3SLz57HAiTtLG-ZgbIcdGIFvOTD7PBnz7euw4VISvIJnHCzws5Am1pXZfwrBc9LqNeSymAhS62JNrQtOjTLewParuxCY-FdiCdEYNyQcLN-HSbZ0dKOOntPqbqtdSOgn0gxbIfbZumgUswp52dvHFTJkrWHJjneE'
};

export const KERALA_DISTRICTS = [
  'Thrissur',
  'Ernakulam (Kochi)',
  'Thiruvananthapuram',
  'Kozhikode',
  'Kottayam',
  'Malappuram',
  'Palakkad',
  'Kannur',
  'Alappuzha',
  'Kollam',
  'Idukki',
  'Wayanad',
  'Pathanamthitta',
  'Kasaragod'
];

export const TOPOLOGIES: TopologyItem[] = [
  {
    id: 'ongrid',
    archCode: 'ARCH_01 // GRID_INTERACTIVE',
    badge: 'LOWEST CAPEX',
    title: '01 // On-Grid Solar',
    description:
      'Direct Net-Meter synchronization with KSEB. Injects daytime solar power directly into the home or utility lines, crediting electricity units back to zero bill status.',
    specs: [
      { label: 'Inverter Efficiency', value: '98.6% Euro-Standard' },
      { label: 'Storage Requirement', value: '0 kWh (No Battery)', highlight: true },
      { label: 'Subsidy Support', value: 'PM Surya Ghar Eligible' }
    ],
    modalTitle: 'On-Grid Solar System',
    modalSubtitle: 'Direct Bi-Directional Grid Tie',
    efficiency: '98.6%',
    detailedOverview:
      'Eliminates 90-100% of daytime utility tariffs with minimal hardware overhead. Fully permitted under KSEB guidelines with smart anti-islanding protection and bilateral bidirectional meter integration.',
    certifications: 'IEC 62109, IEC 61727, KSEB Technical Standard',
    protection: 'IP66 Sealed Aluminum Alloy Enclosure'
  },
  {
    id: 'hybrid',
    archCode: 'ARCH_02 // KERALA RECOMMENDED',
    badge: 'FLAGSHIP',
    isFlagship: true,
    title: '02 // Hybrid Solar',
    description:
      'Uninterrupted clean power with integrated LiFePO4 battery banks. Protects against Kerala monsoon grid blackouts with sub-10ms instantaneous switchover.',
    specs: [
      { label: 'Switchover Cutover', value: '< 10ms Seamless UPS', highlight: true },
      { label: 'Battery Chemistry', value: 'Prismatic LiFePO4 (LFP)' },
      { label: 'Tariff Optimization', value: 'Peak-Hour Discharge', tertiary: true }
    ],
    modalTitle: 'Hybrid Architectural PV + Storage',
    modalSubtitle: 'Bilateral Grid Sync + LiFePO4 Micro-Station',
    efficiency: '98.2% + 95% Roundtrip',
    detailedOverview:
      'Engineered for complete home survivability during extended monsoonal storm blackouts. Seamlessly powers inverter air conditioners, water pumps, refrigerators, and induction cooktops with zero flicker.',
    certifications: 'IEC 62619, IEC 62109, AIS 156, BIS Approved',
    protection: 'Aerosol Extinguishing + Dynamic BMS CAN-Bus Protocol'
  },
  {
    id: 'offgrid',
    archCode: 'ARCH_03 // MICROGRID_STANDALONE',
    badge: '100% INDEPENDENT',
    title: '03 // Off-Grid Solar',
    description:
      'True decentralized microgrid. Designed for plantation bungalows, Wayanad eco-retreats, and isolated locations with unstable or non-existent grid connectivity.',
    specs: [
      { label: 'Surge Ratio', value: '2.5x Continuous Rating' },
      { label: 'Autonomy Reserve', value: '72h Cloud Autonomy' },
      { label: 'Genset Integration', value: 'Auto-Gen Start (Dry Contact)', highlight: true }
    ],
    modalTitle: 'Autonomous Off-Grid Microgrid',
    modalSubtitle: 'Isolated Photovoltaic + Deep Industrial Bank',
    efficiency: 'Pure Sine 96.8%',
    detailedOverview:
      'Includes industrial-grade dual MPPT charge controllers and cold-crank generator synchronizers for completely autonomous operation across high-humidity plantation terrains and Western Ghats eco-resorts.',
    certifications: 'IEC 62109, IEC 60068 (Salt Fog Exposure)',
    protection: 'Galvanized Structural Mounts + Dual Lightning Poles'
  }
];

export const RESIDENTIAL_TIERS: ResidentialTier[] = [
  {
    tierNumber: 'TIER // 01',
    phaseLabel: 'SINGLE PHASE',
    capacityKw: 3.0,
    subtitle: 'Standard 3BHK Residence',
    dailyGeneration: '12 - 14 kWh',
    roofFootprint: '~260 - 300 Sq Ft',
    centralSubsidy: 'Up to ₹78,000',
    highlightMetaLabel: 'KSEB Feasibility:',
    highlightMetaValue: 'LT-I Direct Sanction'
  },
  {
    tierNumber: 'TIER // 02',
    phaseLabel: '1-PH / 3-PH',
    capacityKw: 5.0,
    subtitle: 'Modern Villa Baseline (1-2 ACs)',
    dailyGeneration: '20 - 24 kWh',
    roofFootprint: '~420 - 500 Sq Ft',
    centralSubsidy: '₹78,000 Capped',
    highlightMetaLabel: 'EV Ready:',
    highlightMetaValue: 'Level 1 Charging Capable',
    recommended: true
  },
  {
    tierNumber: 'TIER // 03',
    phaseLabel: '3-PHASE LT',
    capacityKw: 8.0,
    subtitle: 'Luxury Villa & Heat Pump',
    dailyGeneration: '32 - 38 kWh',
    roofFootprint: '~680 - 780 Sq Ft',
    centralSubsidy: '₹78,000 Capped',
    highlightMetaLabel: 'Annual Yield:',
    highlightMetaValue: '~12,000 kWh/yr'
  },
  {
    tierNumber: 'TIER // 04',
    phaseLabel: 'MAX LT DOMESTIC',
    capacityKw: 10.0,
    subtitle: 'Multi-Gen Estate & Dual EV',
    dailyGeneration: '42 - 50 kWh',
    roofFootprint: '~850 - 1000 Sq Ft',
    centralSubsidy: '₹78,000 Capped',
    highlightMetaLabel: 'Inverter Spec:',
    highlightMetaValue: 'Dual-MPPT Three-Phase'
  }
];

export const PROTOCOL_STEPS: ProtocolStep[] = [
  {
    stepNumber: '01',
    shortTitle: 'Azimuth & 10°–12° Tilt Calibration',
    subtitle: 'True-South solar meridian alignment for Kerala coordinates',
    standard: 'IS 12834:2020 / ASTM D1435',
    fullTitle: 'Solar Panel Azimuth & 10°–12° Tilt Calibration',
    description:
      'Because Kerala lies between latitudes 8.5°N and 12.8°N, standard pan-India 25° angles severely underperform during monsoon cloud cover and self-cleaning rainfall. Luxel engineers calculate custom micro-angles (10°–12°) aligned strictly to true South using optical magnetic compass corrections. This maximizes total irradiance while allowing torrential monsoon showers to naturally wash accumulated airborne dust.',
    tolerance: '± 0.5° Digital Inclinometer',
    performanceGain: '+6.8% Annual Energy Yield',
    toleranceSubtext: 'Calibrated prior to structural torque lock',
    gainSubtext: 'Relative to uncalibrated rooftop slopes',
    checklist: [
      'Solmetric SunEye 3D solar shade obstruction survey file logged',
      'Roof load-bearing certificate signed by registered chartered structural engineer',
      'Zero shadow horizon verification from 09:00 to 16:00 on winter solstice'
    ]
  },
  {
    stepNumber: '02',
    shortTitle: 'Rust-Proof Anodized Mounting Racks',
    subtitle: '6063-T6 Marine Grade aluminum & 80μm HDG steel',
    standard: 'IS 875 (PART 3) / EN 755-2',
    fullTitle: 'Heavy-Duty Rust-Proof Anodized Aluminum Mounting Structures',
    description:
      'Kerala’s humid coastal climate rapidly corrodes standard mild steel. Luxel deploys exclusively high-tensile 6063-T6 architectural anodized aluminum with minimum 15-micron oxide layers and SS316 marine-grade hardware. Elevated truss systems feature 80-micron hot-dip galvanized steel columns designed to withstand wind velocities exceeding 160 km/h.',
    tolerance: '160 km/h Wind Speed Certified',
    performanceGain: '6063-T6 / 15µm Anodization',
    toleranceSubtext: 'Tested under Cyclone Gust Criteria',
    gainSubtext: 'Zero structural oxidation in 25 years',
    checklist: [
      'Pull-out test conducted on roof chemical anchor bolts (min 4.5 kN)',
      'EPDM isolation gaskets between aluminum clamp and roof concrete to eliminate galvanic reaction',
      'Structural torque wrenches set to exact 14 Nm on all rail inter-clamps'
    ]
  },
  {
    stepNumber: '03',
    shortTitle: 'TUV-Certified UV-Resistant DC Cabling',
    subtitle: 'Cross-linked halogen-free conductors inside IP68 conduits',
    standard: 'EN 50618 / TUV 2 PFG 1169',
    fullTitle: 'UV-Resistant DC Cabling & Conduiting',
    description:
      'Direct-current photovoltaic cabling operates at up to 1000V DC and carries continuous fire risk if sub-standard materials degrade under tropical solar rays. We install only cross-linked polyethylene (XLPO) electron-beam cured cables with dual halogen-free insulation running inside UV-stabilized heavy rigid PVC or hot-dip galvanized conduits.',
    tolerance: '120°C Temperature Endurance',
    performanceGain: 'TUV 4.0 / 6.0 mm² Dual Core',
    toleranceSubtext: 'Flame retardant to IEC 60332-1-2',
    gainSubtext: 'Sub-0.5% DC resistance loss over runs',
    checklist: [
      'Zero sagging or loose loop hanging beneath module frames (SS cable ties every 400mm)',
      'Original Stäubli MC4 crimped connectors checked with calibrated hydraulic ratchets',
      'High-dielectric insulation resistance testing above 1000 MΩ prior to inverter tie-in'
    ]
  },
  {
    stepNumber: '04',
    shortTitle: 'Heavy-Gauge AC Armored Feeder Wiring',
    subtitle: 'Multi-core steel-wire armored cables to main LT panel',
    standard: 'IS 7098 (PART 1) / IS 1554',
    fullTitle: 'Heavy-Gauge AC Armored Cabling for Distribution Boards',
    description:
      'Connecting the solar inverter output to your main utility panel requires low impedance to prevent voltage climb tripping. Luxel utilizes multi-core XLPE steel-wire armored copper or high-grade electrolytic aluminium cabling sized to guarantee less than 1.0% voltage drop across the entire run.',
    tolerance: '< 1.0% AC Voltage Drop',
    performanceGain: 'Steel Wire Armor (SWA)',
    toleranceSubtext: 'Calculated at 100% rated capacity',
    gainSubtext: 'Rodent and mechanical puncture proof',
    checklist: [
      'Continuous galvanized armor clamping to panel earthing busbar',
      'End-of-run cable gland brass terminations with IP66 weatherproof hoods',
      'Phase-sequence verification to match KSEB grid phase sequence (R-Y-B)'
    ]
  },
  {
    stepNumber: '05',
    shortTitle: 'DCDB with 1000V/1500V Type-II SPD',
    subtitle: 'Photovoltaic isolation fuses and surge arrester protection',
    standard: 'IEC 61643-31 / IEC 60947-3',
    fullTitle: 'DC Distribution Box (DCDB) with Type-II Surge Protection',
    description:
      'Placed before the solar inverter, our custom polycarbonate IP65 DCDB protects delicate silicon and electronics against lightning transient spikes induced along long DC roof strings. Houses 1000V/1500V DC fuses on both positive and negative strings and high-discharge zinc-oxide varistor SPDs.',
    tolerance: '1000V DC Disconnect Rating',
    performanceGain: '40 kA (8/20 µs) Surge Arrester',
    toleranceSubtext: 'Bi-directional arc suppression',
    gainSubtext: 'Protects MPPT inputs from indirect lightning strikes',
    checklist: [
      'Positive & negative poles individually fused with 1000V gPV ceramic cartridges',
      'Rotary DC disconnect switch rated to interrupt full under-load DC current safely',
      'Polycarbonate visual enclosure with zero condensation pressure balance breather valves'
    ]
  },
  {
    stepNumber: '06',
    shortTitle: 'ACDB with Dual Safety Interlocks',
    subtitle: 'Four-pole isolator, MCCB, and transient suppression',
    standard: 'IEC 61439-1 / IS 13947',
    fullTitle: 'AC Distribution Box (ACDB) with Dual Safeguards',
    description:
      'Interposed between the inverter output and the main energy meter. Luxel ACDB assemblies combine a 4-pole miniature circuit breaker (MCB) or moulded case circuit breaker (MCCB), a 4-pole Type-II AC surge protective device (SPD), and a dedicated residual current circuit breaker (RCCB) to prevent earth leakage shocks.',
    tolerance: '30mA / 300mA RCD Trip Options',
    performanceGain: 'Dual 4-Pole Neutral Isolators',
    toleranceSubtext: 'Human touch safety threshold',
    gainSubtext: 'Full physical isolation from utility grid',
    checklist: [
      'Independent volt-free trip contacts integrated into alarm warning systems',
      'Heavy electrolytic copper busbars isolated by heat-shrink sleeves',
      'Clear tactile lock-out / tag-out (LOTO) maintenance switch for technicians'
    ]
  },
  {
    stepNumber: '07',
    shortTitle: 'Dedicated Chemical Earthing Pits',
    subtitle: 'Tri-isolated earthing system (DC, AC & Lightning)',
    standard: 'IS 3043:2018 / IEEE 80',
    fullTitle: 'Dedicated Chemical Earthing Pits (Tri-Isolated Array)',
    description:
      'Kerala’s laterite and rocky soils often exhibit dangerously high ground resistivity. Luxel installs three completely independent 3-meter deep copper-bonded chemical earthing electrodes packed in specialized non-corrosive bentonite-carbon compounds. This keeps earth loop resistance below 1.0 Ohm year-round, even in hot dry summers.',
    tolerance: '< 1.0 Ohm Certified Resistance',
    performanceGain: '250 µm Copper Bonded Rods',
    toleranceSubtext: 'Four-terminal Wenner test verified',
    gainSubtext: '30-year corrosion resistance in soil',
    checklist: [
      'Three physically separated pits: DC Array frame, AC Equipment/Neutral, and Lightning Arrester',
      'Cast iron chamber covers marked with date of commissioning and ohm reading',
      'High-conductivity copper tape down-conductors connected via exothermic cad-welds'
    ]
  },
  {
    stepNumber: '08',
    shortTitle: 'Class-I Lightning Protection System',
    subtitle: 'ESE / Franklin mast array tested to NFC 17-102 standard',
    standard: 'NFC 17-102:2011 / IEC 62305',
    fullTitle: 'Class-I Lightning Protection System (Early Streamer Emission)',
    description:
      'Kerala experiences some of the highest lightning strike densities in India. We install Early Streamer Emission (ESE) air terminals with a guaranteed triggering time (Δt ≥ 60µs) mounted on high-grade elevation masts, creating a calculated protective umbrella cone that envelops both the solar installation and the underlying residence.',
    tolerance: 'Δt = 60 µs Early Streamer',
    performanceGain: '107m Protection Radius @ Level 4',
    toleranceSubtext: 'Early ionization trigger benchmark',
    gainSubtext: 'Complete protection of roof perimeter',
    checklist: [
      'Stainless steel 316 air terminal elevated minimum 3 meters above top panel line',
      'Digital lightning strike flash counter installed inline on the down-conductor',
      'Dedicated straight-line 50mm² copper tape run without sharp 90-degree bends'
    ]
  },
  {
    stepNumber: '09',
    shortTitle: 'Inverter Mounting & IP65 Enclosure',
    subtitle: 'Convective airflow clearance and weather-shielded housings',
    standard: 'IEC 62109-1/-2 / IP65 RATING',
    fullTitle: 'Inverter Mounting & IP65 Enclosure Placement',
    description:
      'Electronic components degrade prematurely if exposed to direct tropical sun and ambient temperatures above 45°C. Luxel mounts all high-efficiency inverters under engineered shade canopies with 200mm convective airflow clearance on all sides, ensuring natural cooling, minimal fan stress, and zero thermal derating.',
    tolerance: '100% Shaded Ambient Placement',
    performanceGain: '> 200mm Convective Air Gap',
    toleranceSubtext: 'Protects heat sink dissipation',
    gainSubtext: 'Zero heat throttling during peak summer hours',
    checklist: [
      'Sturdy unistrut mounting channel anchored into structural concrete wall',
      'Weatherproof UV-shield canopy installed where natural building shade is unavailable',
      'Vibration dampening rubber isolators between bracket and building substrate'
    ]
  },
  {
    stepNumber: '10',
    shortTitle: 'Lithium Battery & CAN-Bus BMS Setup',
    subtitle: 'Thermal runaway prevention and closed-loop communication',
    standard: 'IEC 62619 / UN 38.3 / AIS 156',
    fullTitle: 'Lithium Battery Installation & BMS Communication Setup',
    description:
      'For hybrid and off-grid projects, LiFePO4 battery modules are placed in temperature-controlled spaces with closed-loop CAN-Bus / RS485 communication lines tied directly into the inverter brains. This provides millisecond-level telemetry on individual cell voltages, temperature probes, and dynamic State of Charge (SOC) tracking.',
    tolerance: 'CAN-Bus Closed-Loop Protocol',
    performanceGain: 'LiFePO4 Non-Toxic Chemistry',
    toleranceSubtext: 'Precise cell voltage balancing',
    gainSubtext: '6,000 deep discharge cycles @ 90% DoD',
    checklist: [
      'BMS auto-charge voltage throttle verified against manufacturer firmware parameters',
      'Pre-charge resistor circuit tested to prevent massive inrush capacitor arcing',
      'Class-D fire safety protocol and emergency DC circuit breaker disconnect tested'
    ]
  },
  {
    stepNumber: '11',
    shortTitle: 'KSEB Inspection & Net-Meter Sync',
    subtitle: 'Assistant Executive Engineer sign-off and bi-directional meter',
    standard: 'KSEB DIST. CODE / CEA REGULATIONS',
    fullTitle: 'Testing, KSEB Electrical Inspection Liaison & Net-Meter Sync',
    description:
      'We manage the entire bureaucratic workflow with Kerala State Electricity Board (KSEB). From sub-division feasibility clearance, Section Office meter testing, Assistant Executive Engineer (AEE) site inspection, to the final replacement of your old meter with a certified bidirectional net meter and formal grid synchronization sign-off.',
    tolerance: '100% Net-Meter Approval Rate',
    performanceGain: 'Turnkey KSEB Liaison SLA',
    toleranceSubtext: 'Zero applicant travel to KSEB office',
    gainSubtext: 'Formal commissioning on Soura national portal',
    checklist: [
      'Assistant Executive Engineer physical verification and safety sign-off document',
      'Bi-directional energy meter calibrated and sealed by KSEB testing lab',
      'Final commissioning certificate issued and uploaded to the KSEB Urja portal'
    ]
  }
];

export const COMPLIANCE_ROWS: ComplianceRow[] = [
  {
    domain: 'Grid Anti-Islanding',
    standard: 'IEEE 1547 / IEC 62116',
    mandatedSpec: 'Trip disconnected within < 2.0s upon KSEB line loss',
    verification: 'Field load-bank simulated trip verification (< 0.8s logged)',
    status: 'CERTIFIED'
  },
  {
    domain: 'PV Module Design Quality',
    standard: 'IEC 61215 / IEC 61730',
    mandatedSpec: 'Class-A fire protection, salt-mist corrosion resistance (Severity 6)',
    verification: 'Bureau of Indian Standards (BIS) Certificate attached in handover dossier',
    status: 'CERTIFIED'
  },
  {
    domain: 'Earthing System Integrity',
    standard: 'IS 3043:2018 / IEEE 80',
    mandatedSpec: 'Earth loop resistance < 2.0 Ω (MNRE) / < 1.0 Ω (Luxel EPC)',
    verification: 'Calibrated 4-terminal Wenner fall-of-potential test report signed',
    status: 'CERTIFIED'
  },
  {
    domain: 'Atmospheric Lightning Arrester',
    standard: 'NFC 17-102 / IEC 62305',
    mandatedSpec: 'Level-I / II Early Streamer Emission with Δt ≥ 60μs',
    verification: 'Independent down-conductor copper tape run straight to deep pit',
    status: 'CERTIFIED'
  },
  {
    domain: 'Inverter Grid Synchronization',
    standard: 'CEA (Technical Standards) 2019',
    mandatedSpec: 'THD < 3%, DC injection < 0.5% of rated output current',
    verification: 'Power quality analyzer harmonics measurement graph logged',
    status: 'CERTIFIED'
  },
  {
    domain: 'LiFePO4 Storage Safety',
    standard: 'AIS 156 / IEC 62619',
    mandatedSpec: 'Dual-tier thermal runaway protection and aerosol suppression',
    verification: 'Integrated dry-contact fire tripping interface to master isolator',
    status: 'CERTIFIED'
  }
];

export const FAQS = [
  {
    q: 'How much will a solar system reduce my electricity bill?',
    a: 'In most residential homes across Kerala, an appropriately sized on-grid system reduces bi-monthly electricity bills by 80% to 90%. Any excess electricity your panels produce during the sunny hours is sent to the KSEB grid through your bidirectional net meter and credited against your night-time consumption.'
  },
  {
    q: 'How does the PM Surya Ghar government subsidy work?',
    a: 'Under the PM Surya Ghar Muft Bijli Yojana, residential consumers receive direct bank subsidies: ₹30,000 for 1 kW, ₹60,000 for 2 kW, and up to ₹78,000 for 3 kW and higher systems. LUXEL SOLAR completes the entire portal registration, installation verification, and document upload on your behalf so the amount is credited directly to your account.'
  },
  {
    q: 'Will the solar system provide power when KSEB has a power cut?',
    a: 'Standard On-Grid systems safely shut off during grid failures to protect KSEB maintenance staff. However, if you choose our Hybrid System with Lithium Battery Storage, your critical loads (fans, lights, refrigerator, television, and Wi-Fi) automatically stay powered without even a flicker when the power goes out.'
  },
  {
    q: 'Do you manage all KSEB approvals and paperwork?',
    a: 'Yes, 100%. We handle the initial feasibility request on the KSEB portal, submit the registered electrical test reports, coordinate with local section officers, and supervise the installation of the bidirectional smart net meter. You don’t have to visit any government offices.'
  },
  {
    q: 'Can you repair or upgrade a solar plant installed by another company?',
    a: 'Yes. Many homeowners approach us when their original installer becomes unreachable. Our service lab in Kottanellur diagnoses inverter faults, replaces damaged DC cables, improves grounding/earthing, and can add lithium battery storage to older systems.'
  }
];

export const TESTIMONIALS = [
  {
    quote:
      'Our monthly electricity bill was previously around ₹6,200 due to air conditioning and pump use. LUXEL SOLAR installed a 5kW on-grid system and took care of all the KSEB Soura paperwork. Our last two bills were practically zero. Very professional team.',
    name: 'Sujith & Lakshmi Varma',
    location: 'Irinjalakuda, Thrissur',
    tag: '5 kW Setup'
  },
  {
    quote:
      'During rainy seasons we regularly suffered from power failures in our area. LUXEL set up a hybrid system with a compact lithium battery. Now during power cuts we don’t even notice the switchover. The subsidy was also credited smoothly.',
    name: 'George Mathew',
    location: 'Aluva, Ernakulam',
    tag: 'Hybrid 4 kW'
  },
  {
    quote:
      'We had an old solar inverter installed 4 years ago that stopped working, and the previous installer was unresponsive. LUXEL diagnosed the problem within 24 hours at their Kottanellur lab, serviced the unit, and brought our plant back to life.',
    name: 'K. Radhakrishnan',
    location: 'Kodungallur, Thrissur',
    tag: 'Inverter Service'
  }
];
