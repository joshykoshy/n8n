export type MetricKey =
  | 'profitMargin'
  | 'efficiency'
  | 'employeeSatisfaction'
  | 'entropy'
  | 'sustainability';

export interface MetricsSnapshot {
  profitMargin: number; // percentage 0-100
  efficiency: number; // percentage 0-100
  employeeSatisfaction: number; // percentage 0-100
  entropy: number; // 0-100 (lower is better)
  sustainability: number; // percentage 0-100
}

export interface BranchNode {
  id: string;
  t: number; // months from now, negative = past, positive = future
  label: string;
  description?: string;
  metrics: MetricsSnapshot;
  confidence?: number; // 0-1 confidence for future nodes
}

export interface BranchPath {
  id: string;
  name: string;
  kind: 'past' | 'future';
  color: string; // base color; gradient determined by entropy
  nodes: BranchNode[]; // ordered by time
}

export interface Scenario {
  id: string;
  name: string;
  industry: 'Logistics' | 'Retail' | 'Manufacturing' | 'Energy' | 'Healthcare';
  description: string;
  present: MetricsSnapshot;
  branches: BranchPath[]; // includes at least one 'past' and multiple 'future'
}

export interface SubMetric {
  key: MetricKey;
  label: string;
  value: number;
  unit?: string;
}

export interface TimelineSelection {
  scenarioId: string;
  selectedBranchId?: string; // undefined => NOW/present
  selectedNodeId?: string; // optional
}
