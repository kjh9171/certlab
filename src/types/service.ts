export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceFeature {
  index: string;
  tag: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface WorkflowStep {
  week: string;
  title: string;
  description: string;
}

export type PricingTierId = 'Basic' | 'Pro' | 'Enterprise';

export interface PricingTier {
  id: PricingTierId;
  name: string;
  price: number;
  target: string;
  summary: string;
  features: string[];
  recommended: boolean;
}

export interface ComparisonRow {
  criterion: string;
  inHouse: string;
  subscription: string;
  highlight?: string;
}

export interface AddOn {
  title: string;
  price: string;
  description: string;
}

export interface ManifestoBlock {
  title: string;
  body: string;
}

export interface VcisoContent {
  navItems: NavItem[];
  domainBar: string[];
  manifesto: ManifestoBlock[];
  comparisonRows: ComparisonRow[];
  serviceFeatures: ServiceFeature[];
  workflowSteps: WorkflowStep[];
  pricingTiers: PricingTier[];
  addOns: AddOn[];
}
