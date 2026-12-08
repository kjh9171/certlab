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

/* ── vCISO value proposition ───────────────────────────────────────────── */

export interface VcisoModelRow {
  criterion: string;
  hire: string;
  consulting: string;
  vciso: string;
  highlight?: string;
}

export interface VcisoRole {
  index: string;
  title: string;
  description: string;
  capabilities: string[];
  workspace: string;
}

/* ── AI SecuSuite workspaces ──────────────────────────────────────────── */

export type ServicePhaseId = 'phase-1' | 'phase-2' | 'phase-3';

export interface ServicePhase {
  id: ServicePhaseId;
  step: string;
  title: string;
  tier: string;
  description: string;
}

export interface ServiceWorkspace {
  id: string;
  name: string;
  phase: ServicePhaseId;
  badge: string;
  tagline: string;
  description: string;
  /** Deployed workspace URL. Empty or localhost URLs open the pre-notification modal. */
  url: string;
  deliverables: string[];
}

/* ── Sample audit evidence ────────────────────────────────────────────── */

export type EvidenceStatus = '적합' | '보완 필요' | '부분 이행';

export interface EvidenceControlRow {
  id: string;
  item: string;
  status: EvidenceStatus;
  evidence: string;
  owner: string;
  checkedAt: string;
}

export type VulnerabilitySeverity = 'Critical' | 'High' | 'Medium' | 'Low';
export type RemediationStatus = '조치 완료' | '조치 중' | '조치 예정';

export interface EvidenceVulnerabilityRow {
  id: string;
  title: string;
  severity: VulnerabilitySeverity;
  status: RemediationStatus;
  dueDate: string;
}
