import React from 'react';

interface EntropyOrbProps {
  value: number; // 0-100, lower is better
  size?: number;
}

export const EntropyOrb: React.FC<EntropyOrbProps> = ({ value, size = 160 }) => {
  const glowColor = value < 40 ? 'rgba(52,211,153,0.85)' : value < 65 ? 'rgba(245,158,11,0.85)' : 'rgba(239,68,68,0.9)';

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: `radial-gradient(${glowColor}, rgba(10,10,20,0.8))`,
        boxShadow: `0 0 40px ${glowColor}, inset 0 0 30px rgba(255,255,255,0.04)`,
        display: 'grid',
        placeItems: 'center',
        border: '1px solid rgba(255,255,255,0.06)',
        position: 'relative',
      }}
    >
      <div style={{ color: 'white', textAlign: 'center' }}>
        <div style={{ fontSize: 12, opacity: 0.8, letterSpacing: 1 }}>ENTROPY</div>
        <div style={{ fontSize: 36, fontWeight: 700 }}>{value}</div>
      </div>
      {/* breathing ring */}
      <div
        style={{
          position: 'absolute',
          inset: -8,
          borderRadius: '50%',
          border: `1px solid ${glowColor}`,
          opacity: 0.35,
          animation: 'pulse 3s ease-in-out infinite',
        }}
      />
      <style>
        {`
        @keyframes pulse {
          0% { transform: scale(0.95); opacity: 0.25; }
          50% { transform: scale(1.05); opacity: 0.5; }
          100% { transform: scale(0.95); opacity: 0.25; }
        }
      `}
      </style>
    </div>
  );
};
