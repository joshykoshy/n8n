import React from 'react';
import type { MetricsSnapshot } from '../types';

interface SummaryCardsProps {
  past?: MetricsSnapshot;
  present: MetricsSnapshot;
  future?: MetricsSnapshot;
}

function Stat({ label, value, suffix = '%' }: { label: string; value: number; suffix?: string }) {
  return (
    <div style={{
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid rgba(255,255,255,0.06)',
      borderRadius: 12,
      padding: '10px 12px',
      minWidth: 120,
    }}>
      <div style={{ fontSize: 11, opacity: 0.75 }}>{label}</div>
      <div style={{ fontSize: 20, fontWeight: 700 }}>{value}{suffix}</div>
    </div>
  );
}

function Card({ title, metrics }: { title: string; metrics?: MetricsSnapshot }) {
  return (
    <div style={{
      flex: 1,
      background: 'linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))',
      border: '1px solid rgba(255,255,255,0.08)',
      borderRadius: 16,
      padding: 16,
      backdropFilter: 'blur(8px)',
      minHeight: 120,
      opacity: metrics ? 1 : 0.6,
      transition: 'transform 300ms ease, opacity 300ms ease',
    }}>
      <div style={{ fontWeight: 700, marginBottom: 8 }}>{title}</div>
      {metrics ? (
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <Stat label="Profit Margin" value={metrics.profitMargin} />
          <Stat label="Efficiency" value={metrics.efficiency} />
          <Stat label="Satisfaction" value={metrics.employeeSatisfaction} />
          <Stat label="Entropy" value={metrics.entropy} suffix="" />
          <Stat label="Sustainability" value={metrics.sustainability} />
        </div>
      ) : (
        <div style={{ opacity: 0.7, fontSize: 12 }}>Select a branch node to preview</div>
      )}
    </div>
  );
}

export const SummaryCards: React.FC<SummaryCardsProps> = ({ past, present, future }) => {
  return (
    <div style={{ display: 'flex', gap: 16 }}>
      <Card title="Past Shadow" metrics={past} />
      <Card title="Present State" metrics={present} />
      <Card title="Future Projection" metrics={future} />
    </div>
  );
};
