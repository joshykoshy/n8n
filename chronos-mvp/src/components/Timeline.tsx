import React, { useMemo } from 'react';
import type { BranchPath, BranchNode } from '../types';

interface TimelineProps {
  nowLabel?: string;
  pastBranches: BranchPath[];
  futureBranches: BranchPath[];
  selected?: { branchId?: string; nodeId?: string };
  onSelect?: (branchId?: string, nodeId?: string) => void;
}

// Utility to map time in months to X coordinate (px)
function useTimeScale(width: number, minT: number, maxT: number) {
  return useMemo(() => {
    const span = maxT - minT || 1;
    return (t: number) => ((t - minT) / span) * width;
  }, [width, minT, maxT]);
}

function entropyColor(_base: string, entropy: number, kind: 'past' | 'future') {
  // Blend base with green/yellow/red based on entropy (0-100)
  const green = [52, 211, 153]; // #34d399
  const yellow = [245, 158, 11]; // #f59e0b
  const red = [239, 68, 68]; // #ef4444
  const stops = entropy < 40 ? green : entropy < 65 ? yellow : red;
  // base tint for past/future
  const tint = kind === 'past' ? 0.5 : 0.8;
  const [r, g, b] = stops.map((c) => Math.round(c * tint));
  return `rgba(${r}, ${g}, ${b}, 0.9)`;
}

export const Timeline: React.FC<TimelineProps> = ({
  nowLabel = 'NOW',
  pastBranches,
  futureBranches,
  selected,
  onSelect,
}) => {
  const allNodes: BranchNode[] = [
    ...pastBranches.flatMap((b) => b.nodes),
    ...futureBranches.flatMap((b) => b.nodes),
  ];
  const minT = Math.min(-6, ...allNodes.map((n) => n.t));
  const maxT = Math.max(12, ...allNodes.map((n) => n.t));

  const width = 1100;
  const height = 320;
  const scaleX = useTimeScale(width - 80, minT, maxT);

  // vertical lanes for each branch
  const pastLaneHeight = 90;
  const futureLaneHeight = 90;

  return (
    <div
      style={{
        background: 'radial-gradient(1200px 600px at 50% 0%, rgba(32,32,64,0.7), rgba(8,8,16,0.9))',
        borderRadius: 16,
        padding: 16,
        border: '1px solid rgba(255,255,255,0.06)',
        boxShadow: '0 0 30px rgba(0, 200, 255, 0.08) inset',
      }}
    >
      <svg width={width} height={height} style={{ display: 'block', margin: '0 auto' }}>
        {/* Center NOW line */}
        <line
          x1={scaleX(0) + 40}
          x2={scaleX(0) + 40}
          y1={10}
          y2={height - 10}
          stroke="rgba(80,200,255,0.9)"
          strokeWidth={2}
          filter="url(#glow)"
        />
        <text
          x={scaleX(0) + 44}
          y={22}
          fill="rgba(160,220,255,0.9)"
          style={{ fontSize: 12, fontWeight: 600, letterSpacing: 1 }}
        >
          {nowLabel}
        </text>

        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Past branches lanes (top area) */}
        {pastBranches.map((branch, i) => {
          const y = 60 + i * pastLaneHeight;
          const baseColor = branch.color;
          return (
            <g key={branch.id}>
              {/* organic-ish path: simple quadratic curve between first and last node */}
              {branch.nodes.length >= 2 && (
                <path
                  d={`M ${scaleX(branch.nodes[0].t) + 40} ${y} Q ${scaleX(0) + 40} ${
                    y - 24
                  } ${scaleX(branch.nodes[branch.nodes.length - 1].t) + 40} ${y}`}
                  fill="none"
                  stroke={entropyColor(baseColor, branch.nodes[branch.nodes.length - 1].metrics.entropy, 'past')}
                  strokeWidth={3}
                  opacity={0.7}
                  filter="url(#glow)"
                />
              )}

              {branch.nodes.map((node) => {
                const cx = scaleX(node.t) + 40;
                const cy = y;
                const isSelected = selected?.branchId === branch.id && selected?.nodeId === node.id;
                return (
                  <g key={node.id} onClick={() => onSelect?.(branch.id, node.id)} style={{ cursor: 'pointer' }}>
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isSelected ? 9 : 7}
                      fill={entropyColor(baseColor, node.metrics.entropy, 'past')}
                      stroke="rgba(255,255,255,0.25)"
                      strokeWidth={1}
                      filter="url(#glow)"
                    />
                    <text x={cx + 10} y={cy - 10} fill="rgba(200,220,255,0.8)" style={{ fontSize: 11 }}>
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </g>
          );
        })}

        {/* Future branches lanes (bottom area) */}
        {futureBranches.map((branch, i) => {
          const y = height - 60 - i * futureLaneHeight;
          const baseColor = branch.color;
          return (
            <g key={branch.id}>
              {branch.nodes.length >= 1 && (
                <path
                  d={`M ${scaleX(0) + 40} ${y} Q ${scaleX(3) + 40} ${y + 30} ${
                    scaleX(branch.nodes[branch.nodes.length - 1].t) + 40
                  } ${y}`}
                  fill="none"
                  stroke={entropyColor(baseColor, branch.nodes[branch.nodes.length - 1].metrics.entropy, 'future')}
                  strokeWidth={3}
                  opacity={0.85}
                  filter="url(#glow)"
                />
              )}

              {branch.nodes.map((node) => {
                const cx = scaleX(node.t) + 40;
                const cy = y;
                const isSelected = selected?.branchId === branch.id && selected?.nodeId === node.id;
                const confidence = node.confidence ?? 0.6;
                return (
                  <g key={node.id} onClick={() => onSelect?.(branch.id, node.id)} style={{ cursor: 'pointer' }}>
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isSelected ? 10 : 8}
                      fill={entropyColor(baseColor, node.metrics.entropy, 'future')}
                      stroke={`rgba(255,255,255,${0.15 + confidence * 0.6})`}
                      strokeWidth={2}
                      filter="url(#glow)"
                    />
                    {/* thickness by confidence */}
                    <line
                      x1={cx - 14}
                      x2={cx + 14}
                      y1={cy}
                      y2={cy}
                      stroke={`rgba(255,255,255,${0.08 + confidence * 0.3})`}
                      strokeWidth={2 + confidence * 4}
                    />
                    <text x={cx + 10} y={cy - 10} fill="rgba(200,220,255,0.85)" style={{ fontSize: 11 }}>
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </g>
          );
        })}

        {/* Time axis numbers */}
        {[-6, -3, 0, 3, 6, 9, 12].map((t) => (
          <g key={t}>
            <circle cx={scaleX(t) + 40} cy={height / 2} r={2} fill="rgba(255,255,255,0.3)" />
            <text
              x={scaleX(t) + 36}
              y={height / 2 + 16}
              fill="rgba(200,200,220,0.6)"
              style={{ fontSize: 10 }}
            >
              {t}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
};
