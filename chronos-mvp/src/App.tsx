import { useMemo, useState } from 'react';
import './App.css';
import { scenarios as seedScenarios } from './data/scenarios';
import type { BranchPath, Scenario } from './types';
import { ScenarioSelector } from './components/ScenarioSelector';
import { Timeline } from './components/Timeline';
import { EntropyOrb } from './components/EntropyOrb';
import { SummaryCards } from './components/SummaryCards';

function App() {
  const [scenarioId, setScenarioId] = useState<string>(seedScenarios[0].id);
  const scenario: Scenario = useMemo(
    () => seedScenarios.find((s) => s.id === scenarioId) ?? seedScenarios[0],
    [scenarioId],
  );

  const pastBranches = scenario.branches.filter((b) => b.kind === 'past') as BranchPath[];
  const futureBranches = scenario.branches.filter((b) => b.kind === 'future') as BranchPath[];

  const [selected, setSelected] = useState<{ branchId?: string; nodeId?: string }>({});

  const selectedBranch = useMemo(() => scenario.branches.find((b) => b.id === selected.branchId), [scenario, selected.branchId]);
  const selectedNode = useMemo(() => selectedBranch?.nodes.find((n) => n.id === selected.nodeId), [selectedBranch, selected.nodeId]);

  const pastLast = pastBranches[0]?.nodes[pastBranches[0].nodes.length - 1];
  const futureShown = selectedNode?.metrics ?? futureBranches[0]?.nodes[0]?.metrics;

  return (
    <div
      style={{
        minHeight: '100vh',
        color: 'white',
        background:
          'radial-gradient(1200px 600px at 50% -10%, rgba(24,24,48,1), rgba(8,8,16,1))',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '20px 16px', display: 'grid', gap: 16 }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <ScenarioSelector
            scenarios={seedScenarios}
            value={scenarioId}
            onChange={(id) => {
              setScenarioId(id);
              setSelected({});
            }}
          />
          <div style={{ opacity: 0.75, fontSize: 12 }}>The Time-Conscious Enterprise OS</div>
        </div>

        {/* Main layout: Timeline + Sidebar */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 16 }}>
          <Timeline
            pastBranches={pastBranches}
            futureBranches={futureBranches}
            selected={selected}
            onSelect={(branchId, nodeId) => setSelected({ branchId, nodeId })}
          />
          <div
            style={{
              background: 'linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 16,
              padding: 16,
              display: 'grid',
              gap: 16,
              alignContent: 'start',
            }}
          >
            <EntropyOrb value={(selectedNode?.metrics.entropy ?? scenario.present.entropy)} />
            <div style={{ display: 'grid', gap: 8 }}>
              <MetricBar label="Workflow Efficiency" value={selectedNode?.metrics.efficiency ?? scenario.present.efficiency} />
              <MetricBar label="Communication Clarity" value={Math.round((selectedNode?.metrics.efficiency ?? scenario.present.efficiency) * 0.92)} />
              <MetricBar label="Resource Allocation" value={Math.round((selectedNode?.metrics.efficiency ?? scenario.present.efficiency) * 0.88)} />
            </div>
          </div>
        </div>

        {/* Bottom summary cards */}
        <SummaryCards past={pastLast?.metrics} present={scenario.present} future={futureShown} />
      </div>
    </div>
  );
}

function MetricBar({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div style={{ fontSize: 12, marginBottom: 6, opacity: 0.85 }}>{label}</div>
      <div
        style={{
          height: 10,
          borderRadius: 10,
          background: 'rgba(255,255,255,0.06)',
          border: '1px solid rgba(255,255,255,0.08)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${value}%`,
            height: '100%',
            background: 'linear-gradient(90deg, #1ad1b9, #7c3aed)',
            boxShadow: '0 0 12px rgba(124, 58, 237, 0.4)',
          }}
        />
      </div>
    </div>
  );
}

export default App;
