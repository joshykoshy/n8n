import React from 'react';
import type { Scenario } from '../types';

interface ScenarioSelectorProps {
  scenarios: Scenario[];
  value: string;
  onChange: (id: string) => void;
}

export const ScenarioSelector: React.FC<ScenarioSelectorProps> = ({ scenarios, value, onChange }) => {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <div style={{ fontWeight: 700, letterSpacing: 0.6 }}>ChronOS</div>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          background: 'rgba(255,255,255,0.06)',
          border: '1px solid rgba(255,255,255,0.12)',
          color: 'white',
          padding: '8px 12px',
          borderRadius: 10,
          outline: 'none',
          minWidth: 260,
        }}
      >
        {scenarios.map((s) => (
          <option key={s.id} value={s.id} style={{ color: 'black' }}>
            {s.industry} — {s.name}
          </option>
        ))}
      </select>
    </div>
  );
};
