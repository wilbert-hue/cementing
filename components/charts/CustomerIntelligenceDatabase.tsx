'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

interface CustomerData {
  // Customer Information
  sNo: number
  customerCompanyName: string
  businessOverview: string
  customerTypeWellOwnership: string
  wellCementingApplicationUseCase: string
  annualRevenueDrillingBudgetSignal: string
  sizeOperatingScale: string
  // Contact Details
  keyContactPerson: string
  designationDecisionMakerRole: string
  emailAddress: string
  telephoneWhatsapp: string
  linkedInProfile: string
  website: string
  // Buying Drivers (Proposition 2+)
  wellCementingPurchaseCriteria: string
  wellIntegrityPainPoints: string
  reservoirWellboreComplexityIssues: string
  hseRegulatoryComplianceRequirements: string
  cementingRiskExposure: string
  drillingCampaignAssetRenewalBuyingTriggers: string
  // Purchasing Behaviour Metrics (Proposition 3)
  budgetOwner: string
  procurementModel: string
  vendorSelectionCriteria: string
  preferredEngagementMode: string
  preferredServiceContractType: string
  // Solution Requirements (Proposition 3)
  preferredCementingServiceType: string
  slurryEquipmentTestingRequirement: string
  fieldDeploymentTechnicalServiceRequirement: string
  // CMI Insights (Proposition 3)
  potentialCustomerDetails: string
  additionalCMINotes: string
}

// Sample data for Global Well Cementing Services Market customers
const sampleCustomerData: CustomerData[] = [
  {
    sNo: 1,
    customerCompanyName: 'Saudi Aramco',
    businessOverview: "World's largest state-owned oil producer, extensive onshore & offshore drilling programs across the GCC",
    customerTypeWellOwnership: 'National Oil Company (NOC) - Operator',
    wellCementingApplicationUseCase: 'Well Construction, Primary Cementing, P&A',
    annualRevenueDrillingBudgetSignal: '$35,000M+ annual capex',
    sizeOperatingScale: 'Very Large (10,000+ active wells)',
    keyContactPerson: 'Abdullah Al-Ghamdi',
    designationDecisionMakerRole: 'VP - Drilling & Well Completions',
    emailAddress: 'a.ghamdi@aramco.com',
    telephoneWhatsapp: '+966 13 872 0000',
    linkedInProfile: 'linkedin.com/in/aghamdi-aramco',
    website: 'www.aramco.com',
    wellCementingPurchaseCriteria: 'Zonal isolation reliability, HPHT slurry performance, local content compliance',
    wellIntegrityPainPoints: 'Gas migration in HPHT carbonate reservoirs, sustained casing pressure',
    reservoirWellboreComplexityIssues: 'Deep HPHT carbonate reservoirs, extended-reach horizontal wells',
    hseRegulatoryComplianceRequirements: 'Saudi Aramco EMS, ISO 14001, zero-incident HSE mandate',
    cementingRiskExposure: 'High - large HPHT well count, offshore Safaniya/Manifa fields',
    drillingCampaignAssetRenewalBuyingTriggers: 'Master Gas System expansion, offshore rig reactivation program',
    budgetOwner: 'Drilling & Well Completions VP, Corporate Procurement',
    procurementModel: 'Long-term Master Services Agreement (MSA)',
    vendorSelectionCriteria: 'Track record in HPHT wells, in-Kingdom manufacturing (IKTVA)',
    preferredEngagementMode: 'Integrated well services contract',
    preferredServiceContractType: 'Multi-year frame agreement',
    preferredCementingServiceType: 'Primary Cementing, Casing Leak Repair',
    slurryEquipmentTestingRequirement: 'HPHT slurry design lab, real-time cement bond logging',
    fieldDeploymentTechnicalServiceRequirement: '24/7 field engineering support, offshore crew rotation',
    potentialCustomerDetails: 'Strategic account - largest single cementing spend in GCC',
    additionalCMINotes: 'Prioritizes IKTVA localization; incumbent share concentrated with 2-3 majors'
  },
  {
    sNo: 2,
    customerCompanyName: 'ExxonMobil Corporation',
    businessOverview: 'Major IOC with upstream operations spanning Permian Basin, Guyana deepwater, and LNG assets',
    customerTypeWellOwnership: 'International Oil Company (IOC) - Operator',
    wellCementingApplicationUseCase: 'Well Construction, Squeeze Cementing, Offshore Cementing',
    annualRevenueDrillingBudgetSignal: '$26,000M+ annual capex',
    sizeOperatingScale: 'Very Large (Global multi-basin operator)',
    keyContactPerson: 'Sarah Whitfield',
    designationDecisionMakerRole: 'Global Well Construction Manager',
    emailAddress: 's.whitfield@exxonmobil.com',
    telephoneWhatsapp: '+1 713 656 3636',
    linkedInProfile: 'linkedin.com/in/swhitfield-xom',
    website: 'www.exxonmobil.com',
    wellCementingPurchaseCriteria: 'Deepwater riser cementing reliability, cost-per-foot efficiency',
    wellIntegrityPainPoints: 'Barrier verification in deepwater Guyana wells, salt-zone cementing',
    reservoirWellboreComplexityIssues: 'Ultra-deepwater (>2000m), salt formations, high-pressure Permian laterals',
    hseRegulatoryComplianceRequirements: 'BSEE (US), Guyana EPA, corporate OIMS standard',
    cementingRiskExposure: 'High - deepwater blowout preventer barrier dependency',
    drillingCampaignAssetRenewalBuyingTriggers: 'Stabroek Block FPSO expansion, Permian rig count increase',
    budgetOwner: 'Global Well Construction Manager, Regional Drilling VPs',
    procurementModel: 'Global framework agreement with regional call-offs',
    vendorSelectionCriteria: 'Deepwater track record, digital cement job simulation capability',
    preferredEngagementMode: 'Integrated project management team',
    preferredServiceContractType: 'Multi-year global frame agreement',
    preferredCementingServiceType: 'Primary Cementing, Squeeze Cementing',
    slurryEquipmentTestingRequirement: 'Deepwater foam cement systems, real-time cement evaluation logging',
    fieldDeploymentTechnicalServiceRequirement: 'Offshore vessel-based crews, digital job execution dashboards',
    potentialCustomerDetails: 'High-value global account; Guyana growth phase driving new spend',
    additionalCMINotes: 'Consolidating vendor panel; opportunity for digital-service differentiation'
  },
  {
    sNo: 3,
    customerCompanyName: 'Shell plc',
    businessOverview: 'Major IOC with deepwater Gulf of Mexico, North Sea, and integrated gas portfolio',
    customerTypeWellOwnership: 'International Oil Company (IOC) - Operator',
    wellCementingApplicationUseCase: 'Well Construction, Well Abandonment, Offshore Cementing',
    annualRevenueDrillingBudgetSignal: '$24,000M+ annual capex',
    sizeOperatingScale: 'Very Large (Global multi-basin operator)',
    keyContactPerson: 'Mark Bennett',
    designationDecisionMakerRole: 'Head of Wells Engineering - Europe',
    emailAddress: 'm.bennett@shell.com',
    telephoneWhatsapp: '+44 20 7934 1234',
    linkedInProfile: 'linkedin.com/in/mbennett-shell',
    website: 'www.shell.com',
    wellCementingPurchaseCriteria: 'North Sea P&A cost efficiency, low-carbon slurry formulations',
    wellIntegrityPainPoints: 'Aging North Sea platform well integrity, legacy casing corrosion',
    reservoirWellboreComplexityIssues: 'Mature North Sea fields, complex multilateral wells',
    hseRegulatoryComplianceRequirements: 'UK OGA decommissioning guidelines, NOGEPA (Netherlands)',
    cementingRiskExposure: 'High - large legacy North Sea P&A liability',
    drillingCampaignAssetRenewalBuyingTriggers: 'North Sea decommissioning wave, platform end-of-life programs',
    budgetOwner: 'Head of Wells Engineering, Decommissioning Program Office',
    procurementModel: 'Regional framework agreement, competitive tender for P&A campaigns',
    vendorSelectionCriteria: 'P&A cost leadership, low-carbon cement additive innovation',
    preferredEngagementMode: 'Campaign-based batch execution',
    preferredServiceContractType: 'Multi-year regional frame agreement',
    preferredCementingServiceType: 'Plugging and Abandonment Cementing Services',
    slurryEquipmentTestingRequirement: 'Low-carbon slurry lab testing, plug integrity verification tools',
    fieldDeploymentTechnicalServiceRequirement: 'Platform-based crews, remote P&A monitoring',
    potentialCustomerDetails: 'Large-scale North Sea P&A opportunity through 2030',
    additionalCMINotes: 'Sustainability scoring increasingly weighted in vendor selection'
  },
  {
    sNo: 4,
    customerCompanyName: 'ONGC (Oil and Natural Gas Corporation)',
    businessOverview: "India's largest state-owned E&P company, onshore and offshore basins across the Indian coastline",
    customerTypeWellOwnership: 'National Oil Company (NOC) - Operator',
    wellCementingApplicationUseCase: 'Well Construction, Water Shutoff, Onshore Cementing',
    annualRevenueDrillingBudgetSignal: '$3,200M annual capex',
    sizeOperatingScale: 'Large (Bombay High, KG Basin operations)',
    keyContactPerson: 'Rajiv Malhotra',
    designationDecisionMakerRole: 'GM - Drilling Services',
    emailAddress: 'r.malhotra@ongc.co.in',
    telephoneWhatsapp: '+91 22 2676 4000',
    linkedInProfile: 'linkedin.com/in/rmalhotra-ongc',
    website: 'www.ongcindia.com',
    wellCementingPurchaseCriteria: 'Cost-competitive slurry, water shutoff efficacy in mature fields',
    wellIntegrityPainPoints: 'Water breakthrough in Bombay High wells, cement bond degradation',
    reservoirWellboreComplexityIssues: 'Mature offshore carbonate reservoirs, high water-cut wells',
    hseRegulatoryComplianceRequirements: 'DGH (India) guidelines, MoEFCC offshore norms',
    cementingRiskExposure: 'Medium-High - aging offshore platforms in Bombay High',
    drillingCampaignAssetRenewalBuyingTriggers: 'Bombay High redevelopment phase, KG Basin deepwater push',
    budgetOwner: 'GM Drilling Services, Regional Asset Managers',
    procurementModel: 'Public tender (GeM/e-tender) with rate contracts',
    vendorSelectionCriteria: 'L1 pricing with technical qualification, local service base',
    preferredEngagementMode: 'Rate contract with call-off orders',
    preferredServiceContractType: 'Annual rate contract',
    preferredCementingServiceType: 'Water Shutoff Cementing Services',
    slurryEquipmentTestingRequirement: 'Conformance/water shutoff gel testing, cement bond log analysis',
    fieldDeploymentTechnicalServiceRequirement: 'Offshore platform crews, onshore Gujarat/Assam field teams',
    potentialCustomerDetails: 'High-volume tender-driven account, price-sensitive',
    additionalCMINotes: 'Public procurement cycle - plan bids around annual tender calendar'
  },
  {
    sNo: 5,
    customerCompanyName: 'Petrobras',
    businessOverview: 'Brazilian NOC leading pre-salt ultra-deepwater development in the Santos and Campos basins',
    customerTypeWellOwnership: 'National Oil Company (NOC) - Operator',
    wellCementingApplicationUseCase: 'Well Construction, Primary Cementing, Deepwater Offshore',
    annualRevenueDrillingBudgetSignal: '$14,500M annual capex',
    sizeOperatingScale: 'Very Large (Pre-salt ultra-deepwater fleet)',
    keyContactPerson: 'Fernanda Costa',
    designationDecisionMakerRole: 'Well Construction Director - Pre-Salt',
    emailAddress: 'f.costa@petrobras.com.br',
    telephoneWhatsapp: '+55 21 3224 1510',
    linkedInProfile: 'linkedin.com/in/fcosta-petrobras',
    website: 'www.petrobras.com.br',
    wellCementingPurchaseCriteria: 'Ultra-deepwater salt-zone cementing reliability, high-pressure slurry stability',
    wellIntegrityPainPoints: 'Salt creep affecting casing/cement integrity, CO2-rich gas corrosion',
    reservoirWellboreComplexityIssues: 'Pre-salt carbonate reservoirs under thick salt, water depths >2000m',
    hseRegulatoryComplianceRequirements: 'ANP (Brazil) well integrity standards, IBAMA environmental licensing',
    cementingRiskExposure: 'High - pre-salt HPHT ultra-deepwater wells',
    drillingCampaignAssetRenewalBuyingTriggers: 'Buzios and Mero field FPSO ramp-up, new pre-salt exploration blocks',
    budgetOwner: 'Well Construction Director, Corporate Supply Chain',
    procurementModel: 'Long-term global tender with local content requirements',
    vendorSelectionCriteria: 'Salt-zone cementing expertise, Brazilian local content (CNPB)',
    preferredEngagementMode: 'Dedicated deepwater fleet-based service team',
    preferredServiceContractType: 'Multi-year global frame agreement',
    preferredCementingServiceType: 'Primary Cementing Services',
    slurryEquipmentTestingRequirement: 'Salt-saturated slurry design lab, HPHT rheology testing',
    fieldDeploymentTechnicalServiceRequirement: 'Semi-submersible/drillship-based crews, real-time job monitoring',
    potentialCustomerDetails: 'Top-tier pre-salt account with multi-year growth trajectory',
    additionalCMINotes: 'Local content rules favor vendors with in-country manufacturing base'
  },
  {
    sNo: 6,
    customerCompanyName: 'CNPC (China National Petroleum Corporation)',
    businessOverview: "China's largest integrated NOC with extensive onshore shale gas and tight oil operations",
    customerTypeWellOwnership: 'National Oil Company (NOC) - Operator',
    wellCementingApplicationUseCase: 'Well Construction, Gas Shutoff, Onshore Unconventional',
    annualRevenueDrillingBudgetSignal: '$18,000M annual capex',
    sizeOperatingScale: 'Very Large (Sichuan, Tarim, Daqing basins)',
    keyContactPerson: 'Li Wei',
    designationDecisionMakerRole: 'Deputy Chief Engineer - Well Engineering',
    emailAddress: 'li.wei@cnpc.com.cn',
    telephoneWhatsapp: '+86 10 5998 1234',
    linkedInProfile: 'linkedin.com/in/liwei-cnpc',
    website: 'www.cnpc.com.cn',
    wellCementingPurchaseCriteria: 'Shale gas zonal isolation, high-volume cost efficiency',
    wellIntegrityPainPoints: 'Gas channeling in Sichuan shale wells, multi-stage frac cement integrity',
    reservoirWellboreComplexityIssues: 'Deep shale gas (>4000m), high-angle horizontal laterals',
    hseRegulatoryComplianceRequirements: 'MEE (China) environmental standards, NEA well integrity codes',
    cementingRiskExposure: 'Medium-High - high well count shale gas development',
    drillingCampaignAssetRenewalBuyingTriggers: 'Sichuan shale gas expansion targets, deep Tarim exploration',
    budgetOwner: 'Deputy Chief Engineer, Regional Bureau Procurement',
    procurementModel: 'Centralized state tender with regional execution',
    vendorSelectionCriteria: 'Domestic manufacturing capacity, shale cementing technology',
    preferredEngagementMode: 'High-volume batch pad drilling service model',
    preferredServiceContractType: 'Annual volume-based rate agreement',
    preferredCementingServiceType: 'Gas Shutoff Cementing Services',
    slurryEquipmentTestingRequirement: 'Lightweight/foamed cement lab, gas migration control additives',
    fieldDeploymentTechnicalServiceRequirement: 'High-throughput pad crews, automated bulk cement plants',
    potentialCustomerDetails: 'Large-volume domestic account, competitive on price and scale',
    additionalCMINotes: 'State tender cycles favor established domestic service providers'
  },
  {
    sNo: 7,
    customerCompanyName: 'ADNOC (Abu Dhabi National Oil Company)',
    businessOverview: 'UAE state energy group expanding offshore and onshore oil/gas capacity under 2030 growth plan',
    customerTypeWellOwnership: 'National Oil Company (NOC) - Operator',
    wellCementingApplicationUseCase: 'Well Construction, Squeeze Cementing, Offshore & Onshore',
    annualRevenueDrillingBudgetSignal: '$15,000M annual capex',
    sizeOperatingScale: 'Very Large (Upper Zakum, onshore concessions)',
    keyContactPerson: 'Khalid Al-Mazrouei',
    designationDecisionMakerRole: 'Director - Wells & Reservoir Engineering',
    emailAddress: 'k.mazrouei@adnoc.ae',
    telephoneWhatsapp: '+971 2 602 0000',
    linkedInProfile: 'linkedin.com/in/kmazrouei-adnoc',
    website: 'www.adnoc.ae',
    wellCementingPurchaseCriteria: 'Sour gas H2S-resistant slurry, offshore artificial island logistics',
    wellIntegrityPainPoints: 'H2S corrosion in sour gas reservoirs, high-salinity brine cement compatibility',
    reservoirWellboreComplexityIssues: 'Sour carbonate reservoirs, artificial island offshore wells',
    hseRegulatoryComplianceRequirements: 'ADNOC HSE Code of Practice, UAE Ministry of Energy standards',
    cementingRiskExposure: 'High - sour gas well integrity criticality',
    drillingCampaignAssetRenewalBuyingTriggers: '5 million bpd capacity expansion program, sour gas development',
    budgetOwner: 'Director Wells & Reservoir Engineering, Group Procurement',
    procurementModel: 'Long-term Integrated Development Team (IDT) agreement',
    vendorSelectionCriteria: 'Sour service qualification, In-Country Value (ICV) certification',
    preferredEngagementMode: 'Integrated development team embedded on-site',
    preferredServiceContractType: 'Multi-year IDT frame agreement',
    preferredCementingServiceType: 'Squeeze Cementing Services',
    slurryEquipmentTestingRequirement: 'H2S-resistant slurry lab, corrosion-resistant additive testing',
    fieldDeploymentTechnicalServiceRequirement: 'Artificial island logistics support, sour service certified crews',
    potentialCustomerDetails: 'Strategic growth account tied to 2030 capacity expansion',
    additionalCMINotes: 'ICV scoring is a significant weighting factor in vendor evaluation'
  },
  {
    sNo: 8,
    customerCompanyName: 'Occidental Petroleum Corporation',
    businessOverview: 'Independent E&P leader in the Permian Basin with growing carbon capture and storage business',
    customerTypeWellOwnership: 'Independent Exploration & Production Company - Operator',
    wellCementingApplicationUseCase: 'Well Construction, Well Repair, Permian Unconventional',
    annualRevenueDrillingBudgetSignal: '$3,800M annual capex',
    sizeOperatingScale: 'Large (Permian Basin, DJ Basin operator)',
    keyContactPerson: 'Jennifer Alvarez',
    designationDecisionMakerRole: 'VP - Drilling & Completions',
    emailAddress: 'j.alvarez@oxy.com',
    telephoneWhatsapp: '+1 713 215 7000',
    linkedInProfile: 'linkedin.com/in/jalvarez-oxy',
    website: 'www.oxy.com',
    wellCementingPurchaseCriteria: 'Cost-per-well efficiency, multi-well pad standardization',
    wellIntegrityPainPoints: 'Casing deformation from frac-hits, cement channeling in tight laterals',
    reservoirWellboreComplexityIssues: 'Stacked-pay Permian laterals, closely spaced multi-well pads',
    hseRegulatoryComplianceRequirements: 'Texas RRC, EPA Class VI (for CCS wells)',
    cementingRiskExposure: 'Medium - high well count, standardized pad drilling',
    drillingCampaignAssetRenewalBuyingTriggers: 'Permian rig count ramp, Stratos DAC/CCS project development',
    budgetOwner: 'VP Drilling & Completions, Basin Operations Managers',
    procurementModel: 'Basin-level master service agreement',
    vendorSelectionCriteria: 'Pad efficiency, digital job tracking, CCS well experience',
    preferredEngagementMode: 'Dedicated basin crew with pad-to-pad continuity',
    preferredServiceContractType: 'Annual basin-level MSA',
    preferredCementingServiceType: 'Well Repair and Intervention Cementing',
    slurryEquipmentTestingRequirement: 'CO2-resistant slurry for CCS wells, real-time bond log evaluation',
    fieldDeploymentTechnicalServiceRequirement: 'Permian field crews, CCS injection well specialists',
    potentialCustomerDetails: 'Fast-growing CCS-adjacent account with cross-sell potential',
    additionalCMINotes: 'Early mover in CO2-resistant cement systems for Class VI wells'
  },
  {
    sNo: 9,
    customerCompanyName: 'QatarEnergy',
    businessOverview: "Qatar's state energy company, dominant operator of the North Field LNG expansion",
    customerTypeWellOwnership: 'National Oil Company (NOC) - Operator',
    wellCementingApplicationUseCase: 'Well Construction, Primary Cementing, Offshore Gas',
    annualRevenueDrillingBudgetSignal: '$12,500M annual capex',
    sizeOperatingScale: 'Very Large (North Field expansion program)',
    keyContactPerson: 'Mohammed Al-Kuwari',
    designationDecisionMakerRole: 'Wells Engineering Manager',
    emailAddress: 'm.kuwari@qatarenergy.qa',
    telephoneWhatsapp: '+974 4013 2000',
    linkedInProfile: 'linkedin.com/in/mkuwari-qatarenergy',
    website: 'www.qatarenergy.qa',
    wellCementingPurchaseCriteria: 'Sour gas slurry reliability, offshore rig-share efficiency',
    wellIntegrityPainPoints: 'H2S/CO2 corrosion in North Field gas wells, deep gas well pressure control',
    reservoirWellboreComplexityIssues: 'Deep offshore sour gas reservoirs, high-rate gas wells',
    hseRegulatoryComplianceRequirements: 'Qatar Ministry of Environment, QatarEnergy HSE-MS',
    cementingRiskExposure: 'High - sour gas offshore wells with high flow rates',
    drillingCampaignAssetRenewalBuyingTriggers: 'North Field East/South LNG train expansion drilling campaign',
    budgetOwner: 'Wells Engineering Manager, LNG Expansion Program Office',
    procurementModel: 'Long-term offshore drilling services frame agreement',
    vendorSelectionCriteria: 'Sour gas certification, offshore rig-share logistics capability',
    preferredEngagementMode: 'Rig-based integrated crew',
    preferredServiceContractType: 'Multi-year offshore frame agreement',
    preferredCementingServiceType: 'Primary Cementing Services',
    slurryEquipmentTestingRequirement: 'Sour-resistant slurry lab, high-pressure gas well cement testing',
    fieldDeploymentTechnicalServiceRequirement: 'Offshore jack-up crews, sour service certified personnel',
    potentialCustomerDetails: 'High-value account tied to North Field expansion through 2027',
    additionalCMINotes: 'Drilling campaign timeline is the key trigger for near-term RFPs'
  },
  {
    sNo: 10,
    customerCompanyName: 'Equinor ASA',
    businessOverview: 'Norwegian IOC/NOC hybrid with North Sea legacy assets and growing geothermal & CCS portfolio',
    customerTypeWellOwnership: 'International Oil Company (IOC) - Operator',
    wellCementingApplicationUseCase: 'Well Abandonment, Well Repair, North Sea Offshore',
    annualRevenueDrillingBudgetSignal: '$10,200M annual capex',
    sizeOperatingScale: 'Large (North Sea, Norwegian Continental Shelf)',
    keyContactPerson: 'Ingrid Solberg',
    designationDecisionMakerRole: 'Head of Well Integrity & P&A',
    emailAddress: 'i.solberg@equinor.com',
    telephoneWhatsapp: '+47 51 99 00 00',
    linkedInProfile: 'linkedin.com/in/isolberg-equinor',
    website: 'www.equinor.com',
    wellCementingPurchaseCriteria: 'Low-carbon slurry footprint, cost-efficient P&A campaigns',
    wellIntegrityPainPoints: 'Legacy well barrier verification, plug integrity in mature NCS fields',
    reservoirWellboreComplexityIssues: 'Mature Norwegian Continental Shelf fields, subsea well clusters',
    hseRegulatoryComplianceRequirements: 'Norwegian PSA well integrity regulations, NORSOK D-010',
    cementingRiskExposure: 'Medium-High - large legacy P&A backlog',
    drillingCampaignAssetRenewalBuyingTriggers: 'NCS decommissioning schedule, geothermal pilot well program',
    budgetOwner: 'Head of Well Integrity & P&A, Category Management',
    procurementModel: 'Category-based frame agreement with sustainability KPIs',
    vendorSelectionCriteria: 'Emissions-reduction commitments, subsea P&A track record',
    preferredEngagementMode: 'Platform/subsea campaign-based execution',
    preferredServiceContractType: 'Multi-year category frame agreement',
    preferredCementingServiceType: 'Well Abandonment and Decommissioning Cementing',
    slurryEquipmentTestingRequirement: 'Low-carbon cement formulation lab, plug verification logging tools',
    fieldDeploymentTechnicalServiceRequirement: 'Subsea intervention vessels, remote plug monitoring',
    potentialCustomerDetails: 'Sustainability-forward account with geothermal cross-sell potential',
    additionalCMINotes: 'Carbon-intensity reporting increasingly embedded in RFP scoring'
  },
  {
    sNo: 11,
    customerCompanyName: 'Kosmos Energy',
    businessOverview: 'Independent E&P focused on frontier and emerging basins across West Africa and the Gulf of Mexico',
    customerTypeWellOwnership: 'Independent Exploration & Production Company - Operator',
    wellCementingApplicationUseCase: 'Well Construction, Casing Leak Repair, Offshore West Africa',
    annualRevenueDrillingBudgetSignal: '$450M annual capex',
    sizeOperatingScale: 'Medium (Ghana, Mauritania/Senegal, Gulf of Mexico)',
    keyContactPerson: 'David Owusu',
    designationDecisionMakerRole: 'Drilling Manager - West Africa',
    emailAddress: 'd.owusu@kosmosenergy.com',
    telephoneWhatsapp: '+233 30 274 4200',
    linkedInProfile: 'linkedin.com/in/dowusu-kosmos',
    website: 'www.kosmosenergy.com',
    wellCementingPurchaseCriteria: 'Deepwater rig-share cost efficiency, remote logistics support',
    wellIntegrityPainPoints: 'Limited local service infrastructure, casing integrity in high-pressure Tortue field',
    reservoirWellboreComplexityIssues: 'Deepwater Tortue/Ahmeyim gas field, HPHT Gulf of Mexico wells',
    hseRegulatoryComplianceRequirements: 'Ghana Petroleum Commission, BSEE (US GoM)',
    cementingRiskExposure: 'Medium - fewer wells but high per-well complexity',
    drillingCampaignAssetRenewalBuyingTriggers: 'Greater Tortue Ahmeyim Phase 2 development',
    budgetOwner: 'Drilling Manager, JV Partner Operating Committee',
    procurementModel: 'Project-specific competitive tender',
    vendorSelectionCriteria: 'Frontier basin logistics capability, JV partner alignment',
    preferredEngagementMode: 'Project-based dedicated crew mobilization',
    preferredServiceContractType: 'Single-campaign service contract',
    preferredCementingServiceType: 'Casing Leak Repair Cementing Services',
    slurryEquipmentTestingRequirement: 'HPHT slurry testing, remote-site quality control lab',
    fieldDeploymentTechnicalServiceRequirement: 'FPSO-based crews, remote mobilization logistics support',
    potentialCustomerDetails: 'Growth account tied to Tortue Phase 2 FID',
    additionalCMINotes: 'JV partner (BP) influences vendor shortlisting decisions'
  },
  {
    sNo: 12,
    customerCompanyName: 'Pertamina',
    businessOverview: "Indonesia's state energy company operating mature onshore fields and geothermal assets across the archipelago",
    customerTypeWellOwnership: 'National Oil Company (NOC) - Operator',
    wellCementingApplicationUseCase: 'Well Repair, Water Shutoff, Onshore Mature Fields',
    annualRevenueDrillingBudgetSignal: '$2,100M annual capex',
    sizeOperatingScale: 'Large (Java, Sumatra onshore & geothermal fields)',
    keyContactPerson: 'Budi Santoso',
    designationDecisionMakerRole: 'Head of Well Services',
    emailAddress: 'b.santoso@pertamina.com',
    telephoneWhatsapp: '+62 21 3815 111',
    linkedInProfile: 'linkedin.com/in/bsantoso-pertamina',
    website: 'www.pertamina.com',
    wellCementingPurchaseCriteria: 'Geothermal high-temperature slurry stability, cost efficiency in mature fields',
    wellIntegrityPainPoints: 'High-temperature cement degradation in geothermal wells, mature well workovers',
    reservoirWellboreComplexityIssues: 'Geothermal wells >300°C, mature onshore sandstone reservoirs',
    hseRegulatoryComplianceRequirements: 'Indonesia MEMR regulations, SKK Migas HSE standards',
    cementingRiskExposure: 'Medium - geothermal thermal cycling risk',
    drillingCampaignAssetRenewalBuyingTriggers: 'Geothermal capacity expansion targets, mature field workover program',
    budgetOwner: 'Head of Well Services, Regional Asset Directors',
    procurementModel: 'State-owned enterprise tender process',
    vendorSelectionCriteria: 'Geothermal cementing expertise, high-temperature slurry qualification',
    preferredEngagementMode: 'Regional service base with call-out crews',
    preferredServiceContractType: 'Annual rate contract',
    preferredCementingServiceType: 'Water Shutoff Cementing Services',
    slurryEquipmentTestingRequirement: 'High-temperature slurry curing lab, thermal cycling test rigs',
    fieldDeploymentTechnicalServiceRequirement: 'Onshore geothermal field crews, remote well-pad access logistics',
    potentialCustomerDetails: 'Geothermal expansion aligns with segment growth priority',
    additionalCMINotes: 'State tender rules require local partnership/joint venture structure'
  },
  {
    sNo: 13,
    customerCompanyName: 'Ormat Technologies',
    businessOverview: 'Leading geothermal power developer with projects across North America, Kenya, and Indonesia',
    customerTypeWellOwnership: 'Geothermal Project Developer - Owner/Operator',
    wellCementingApplicationUseCase: 'Well Construction, Geothermal Well Cementing',
    annualRevenueDrillingBudgetSignal: '$180M annual capex',
    sizeOperatingScale: 'Medium (30+ geothermal power plants globally)',
    keyContactPerson: 'Rachel Kim',
    designationDecisionMakerRole: 'Director - Well Engineering',
    emailAddress: 'r.kim@ormat.com',
    telephoneWhatsapp: '+1 775 356 9029',
    linkedInProfile: 'linkedin.com/in/rkim-ormat',
    website: 'www.ormat.com',
    wellCementingPurchaseCriteria: 'High-temperature cement durability, thermal cycling resistance',
    wellIntegrityPainPoints: 'Cement degradation from repeated thermal cycling, corrosive brine exposure',
    reservoirWellboreComplexityIssues: 'High-temperature geothermal reservoirs (200-300°C), corrosive brines',
    hseRegulatoryComplianceRequirements: 'US BLM geothermal leasing rules, state environmental permits',
    cementingRiskExposure: 'Medium-High - specialized thermal cement engineering requirement',
    drillingCampaignAssetRenewalBuyingTriggers: 'New geothermal plant development, well workover/replacement cycle',
    budgetOwner: 'Director Well Engineering, Project Finance Team',
    procurementModel: 'Project-based competitive bid',
    vendorSelectionCriteria: 'Geothermal-specific cement formulation expertise, small-crew mobility',
    preferredEngagementMode: 'Specialized geothermal cementing crew',
    preferredServiceContractType: 'Project-specific service contract',
    preferredCementingServiceType: 'Primary Cementing Services',
    slurryEquipmentTestingRequirement: 'Geothermal-grade cement lab, corrosion-resistant additive testing',
    fieldDeploymentTechnicalServiceRequirement: 'Small-footprint geothermal field crews, remote site access',
    potentialCustomerDetails: 'Core account in fast-growing geothermal segment',
    additionalCMINotes: 'Values specialized technical expertise over scale/price'
  },
  {
    sNo: 14,
    customerCompanyName: 'Fervo Energy',
    businessOverview: 'Enhanced geothermal systems (EGS) developer pioneering horizontal drilling for next-gen geothermal power',
    customerTypeWellOwnership: 'Geothermal Project Developer - Owner/Operator',
    wellCementingApplicationUseCase: 'Well Construction, Enhanced Geothermal Systems',
    annualRevenueDrillingBudgetSignal: '$95M annual capex',
    sizeOperatingScale: 'Small-Medium (Cape Station, Utah FORGE projects)',
    keyContactPerson: 'Tyler Brennan',
    designationDecisionMakerRole: 'VP - Drilling Operations',
    emailAddress: 't.brennan@fervoenergy.com',
    telephoneWhatsapp: '+1 415 555 0182',
    linkedInProfile: 'linkedin.com/in/tbrennan-fervo',
    website: 'www.fervoenergy.com',
    wellCementingPurchaseCriteria: 'Innovation partnership, horizontal EGS well cementing R&D collaboration',
    wellIntegrityPainPoints: 'Cementing horizontal laterals in hard crystalline rock at extreme temperatures',
    reservoirWellboreComplexityIssues: 'Enhanced geothermal horizontal laterals, temperatures >200°C in granite',
    hseRegulatoryComplianceRequirements: 'US DOE geothermal demonstration project guidelines, state permits',
    cementingRiskExposure: 'Medium - novel well design with limited historical precedent',
    drillingCampaignAssetRenewalBuyingTriggers: 'Cape Station commercial-scale development ramp-up',
    budgetOwner: 'VP Drilling Operations, Technology Partnerships Team',
    procurementModel: 'Strategic technology partnership / negotiated contract',
    vendorSelectionCriteria: 'R&D collaboration willingness, horizontal drilling cementing innovation',
    preferredEngagementMode: 'Joint engineering development team',
    preferredServiceContractType: 'Pilot-to-scale partnership agreement',
    preferredCementingServiceType: 'Primary Cementing Services',
    slurryEquipmentTestingRequirement: 'Ultra-high-temperature slurry R&D lab, horizontal placement simulation',
    fieldDeploymentTechnicalServiceRequirement: 'Innovation-focused field engineering team, on-site R&D support',
    potentialCustomerDetails: 'Emerging high-growth account, technology partnership entry point',
    additionalCMINotes: 'Early-stage account best approached via joint innovation programs, not price'
  },
  {
    sNo: 15,
    customerCompanyName: 'Occidental Low Carbon Ventures (1PointFive)',
    businessOverview: 'Carbon capture, utilization & storage subsidiary developing direct air capture and CO2 sequestration wells',
    customerTypeWellOwnership: 'Carbon Capture and Storage Project Operator',
    wellCementingApplicationUseCase: 'Well Construction, CO2 Injection & Monitoring Wells',
    annualRevenueDrillingBudgetSignal: '$550M annual capex',
    sizeOperatingScale: 'Small-Medium (Stratos DAC hub, Class VI injection wells)',
    keyContactPerson: 'Priya Nair',
    designationDecisionMakerRole: 'Director - Well Integrity & Subsurface',
    emailAddress: 'p.nair@1pointfive.com',
    telephoneWhatsapp: '+1 713 985 5100',
    linkedInProfile: 'linkedin.com/in/pnair-1pointfive',
    website: 'www.1pointfive.com',
    wellCementingPurchaseCriteria: 'CO2-resistant cement systems, long-term (100-year) zonal isolation assurance',
    wellIntegrityPainPoints: 'CO2-cement carbonation over long-term storage horizons, MMV compliance',
    reservoirWellboreComplexityIssues: 'Deep saline aquifer injection zones, Class VI regulatory well design',
    hseRegulatoryComplianceRequirements: 'EPA Class VI UIC permitting, long-term monitoring/verification (MMV) rules',
    cementingRiskExposure: 'High - regulatory scrutiny on long-term containment integrity',
    drillingCampaignAssetRenewalBuyingTriggers: 'Stratos DAC hub scale-up, new Class VI permit approvals',
    budgetOwner: 'Director Well Integrity & Subsurface, CCUS Program Finance',
    procurementModel: 'Specialized sole-source/negotiated contract for CO2 wells',
    vendorSelectionCriteria: 'CO2-resistant cement R&D capability, Class VI regulatory experience',
    preferredEngagementMode: 'Dedicated CCUS well integrity engineering team',
    preferredServiceContractType: 'Multi-year CCUS program agreement',
    preferredCementingServiceType: 'Primary Cementing Services',
    slurryEquipmentTestingRequirement: 'CO2-resistant cement formulation lab, long-term carbonation testing',
    fieldDeploymentTechnicalServiceRequirement: 'Class VI-certified field crews, MMV instrumentation integration support',
    potentialCustomerDetails: 'High-priority account in fastest-growing end-user segment (CCS)',
    additionalCMINotes: 'Regulatory-grade documentation and long-term performance data are key differentiators'
  }
]

interface PropositionProps {
  title: string
  isOpen: boolean
  onToggle: () => void
  children: React.ReactNode
}

function Proposition({ title, isOpen, onToggle, children }: PropositionProps) {
  return (
    <div className="border border-gray-200 rounded-lg mb-4">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 py-4 bg-white hover:bg-gray-50 rounded-lg transition-colors"
      >
        <span className="text-lg font-semibold text-black">{title}</span>
        {isOpen ? (
          <ChevronUp className="h-5 w-5 text-gray-500" />
        ) : (
          <ChevronDown className="h-5 w-5 text-gray-500" />
        )}
      </button>
      {isOpen && (
        <div className="px-2 pb-4 bg-white rounded-b-lg">
          {children}
        </div>
      )}
    </div>
  )
}

interface CustomerIntelligenceDatabaseProps {
  title?: string
  height?: number
}

export default function CustomerIntelligenceDatabase({ title }: CustomerIntelligenceDatabaseProps) {
  const [openProposition, setOpenProposition] = useState<number | null>(1)

  const toggleProposition = (num: number) => {
    setOpenProposition(openProposition === num ? null : num)
  }

  // Shared header cells for "Customer Information" + "Contact Details" (common to all propositions)
  const renderBaseHeaderCells = () => (
    <>
      <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[60px]">S.No.</th>
      <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">Customer / Company Name</th>
      <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[220px]">Business Overview</th>
      <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">Customer Type and Well Ownership Responsibility</th>
      <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">Well Cementing Application / Use Case</th>
      <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">Annual Revenue in US$ Million / Drilling Budget Signal</th>
      <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">Size / Operating Scale</th>
      <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap min-w-[130px]">Key Contact Person</th>
      <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap min-w-[170px]">Designation / Decision-Maker Role</th>
      <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap min-w-[150px]">Email Address</th>
      <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap min-w-[150px]">Telephone / WhatsApp Number</th>
      <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap min-w-[150px]">LinkedIn Profile</th>
      <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap min-w-[130px]">Website</th>
    </>
  )

  const renderBaseDataCells = (customer: CustomerData) => (
    <>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black text-center">{customer.sNo}</td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black font-medium">{customer.customerCompanyName}</td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.businessOverview}</td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.customerTypeWellOwnership}</td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.wellCementingApplicationUseCase}</td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.annualRevenueDrillingBudgetSignal}</td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.sizeOperatingScale}</td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.keyContactPerson}</td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.designationDecisionMakerRole}</td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
        <a href={`mailto:${customer.emailAddress}`}>{customer.emailAddress}</a>
      </td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.telephoneWhatsapp}</td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
        <a href={`https://${customer.linkedInProfile}`} target="_blank" rel="noopener noreferrer">{customer.linkedInProfile}</a>
      </td>
      <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
        <a href={`https://${customer.website}`} target="_blank" rel="noopener noreferrer">{customer.website}</a>
      </td>
    </>
  )

  // Proposition 1 - Basic: Customer Information + Contact Details
  const renderProposition1Table = () => (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th colSpan={7} className="bg-[#E8C4A0] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Customer Information
            </th>
            <th colSpan={6} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Contact Details
            </th>
          </tr>
          <tr className="bg-gray-100">
            {renderBaseHeaderCells()}
          </tr>
        </thead>
        <tbody>
          {sampleCustomerData.map((customer, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              {renderBaseDataCells(customer)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  // Proposition 2 - Advance: Basic + Buying Drivers
  const renderProposition2Table = () => (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th colSpan={7} className="bg-[#E8C4A0] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Customer Information
            </th>
            <th colSpan={6} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Contact Details
            </th>
            <th colSpan={6} className="bg-[#9370DB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-white">
              Buying Drivers
            </th>
          </tr>
          <tr className="bg-gray-100">
            {renderBaseHeaderCells()}
            <th className="bg-[#DDA0DD] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">Well Cementing Purchase Criteria</th>
            <th className="bg-[#DDA0DD] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">Well Integrity Pain Points</th>
            <th className="bg-[#DDA0DD] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[220px]">Reservoir / Wellbore Complexity Issues</th>
            <th className="bg-[#DDA0DD] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[220px]">HSE and Regulatory Compliance Requirements</th>
            <th className="bg-[#DDA0DD] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">Cementing Risk Exposure</th>
            <th className="bg-[#DDA0DD] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[240px]">Drilling Campaign / Asset Renewal Buying Triggers</th>
          </tr>
        </thead>
        <tbody>
          {sampleCustomerData.map((customer, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              {renderBaseDataCells(customer)}
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.wellCementingPurchaseCriteria}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.wellIntegrityPainPoints}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.reservoirWellboreComplexityIssues}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.hseRegulatoryComplianceRequirements}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.cementingRiskExposure}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.drillingCampaignAssetRenewalBuyingTriggers}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  // Proposition 3 - Premium: Advance + Purchasing Behaviour Metrics + Solution Requirements + CMI Insights
  const renderProposition3Table = () => (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th colSpan={7} className="bg-[#E8C4A0] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Customer Information
            </th>
            <th colSpan={6} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Contact Details
            </th>
            <th colSpan={6} className="bg-[#9370DB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-white">
              Buying Drivers
            </th>
            <th colSpan={5} className="bg-[#DEB887] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Purchasing Behaviour Metrics
            </th>
            <th colSpan={3} className="bg-[#77B38B] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-white">
              Solution Requirements
            </th>
            <th colSpan={2} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              CMI Insights
            </th>
          </tr>
          <tr className="bg-gray-100">
            {renderBaseHeaderCells()}
            <th className="bg-[#DDA0DD] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">Well Cementing Purchase Criteria</th>
            <th className="bg-[#DDA0DD] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">Well Integrity Pain Points</th>
            <th className="bg-[#DDA0DD] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[220px]">Reservoir / Wellbore Complexity Issues</th>
            <th className="bg-[#DDA0DD] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[220px]">HSE and Regulatory Compliance Requirements</th>
            <th className="bg-[#DDA0DD] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">Cementing Risk Exposure</th>
            <th className="bg-[#DDA0DD] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[240px]">Drilling Campaign / Asset Renewal Buying Triggers</th>
            <th className="bg-[#F0DDBB] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">Budget Owner</th>
            <th className="bg-[#F0DDBB] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">Procurement Model</th>
            <th className="bg-[#F0DDBB] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">Vendor Selection Criteria</th>
            <th className="bg-[#F0DDBB] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">Preferred Engagement Mode</th>
            <th className="bg-[#F0DDBB] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">Preferred Service Contract Type</th>
            <th className="bg-[#A8D5BA] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">Preferred Cementing Service Type</th>
            <th className="bg-[#A8D5BA] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[220px]">Slurry / Equipment / Testing Requirement</th>
            <th className="bg-[#A8D5BA] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[240px]">Field Deployment / Technical Service Requirement</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[220px]">Potential Customer Details</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[220px]">Additional CMI Notes</th>
          </tr>
        </thead>
        <tbody>
          {sampleCustomerData.map((customer, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              {renderBaseDataCells(customer)}
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.wellCementingPurchaseCriteria}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.wellIntegrityPainPoints}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.reservoirWellboreComplexityIssues}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.hseRegulatoryComplianceRequirements}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.cementingRiskExposure}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.drillingCampaignAssetRenewalBuyingTriggers}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.budgetOwner}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.procurementModel}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.vendorSelectionCriteria}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.preferredEngagementMode}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.preferredServiceContractType}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.preferredCementingServiceType}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.slurryEquipmentTestingRequirement}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.fieldDeploymentTechnicalServiceRequirement}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.potentialCustomerDetails}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.additionalCMINotes}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  return (
    <div className="w-full">
      <h2 className="text-xl font-bold text-black mb-1">{title || 'Customer Intelligence'}</h2>
      <p className="text-sm text-black mb-6">
        Global Well Cementing Services Market - Customer Database: verified directory and insight on customers
        (National Oil Companies, International Oil Companies, Independent Exploration &amp; Production Companies,
        Regional Upstream Oil &amp; Gas Operators, Geothermal &amp; Energy Transition Well Developers)
      </p>

      <Proposition
        title="Proposition 1 - Basic"
        isOpen={openProposition === 1}
        onToggle={() => toggleProposition(1)}
      >
        {renderProposition1Table()}
      </Proposition>

      <Proposition
        title="Proposition 2 - Advance"
        isOpen={openProposition === 2}
        onToggle={() => toggleProposition(2)}
      >
        {renderProposition2Table()}
      </Proposition>

      <Proposition
        title="Proposition 3 - Premium"
        isOpen={openProposition === 3}
        onToggle={() => toggleProposition(3)}
      >
        {renderProposition3Table()}
      </Proposition>
    </div>
  )
}
