import type { Scenario } from '../types';

// Seed data for MVP demo across industries
export const scenarios: Scenario[] = [
  {
    id: 'logistics-transnova',
    name: 'TransNova Logistics',
    industry: 'Logistics',
    description:
      'Regional logistics network with route optimization opportunities and fleet allocation trade-offs.',
    present: {
      profitMargin: 12,
      efficiency: 62,
      employeeSatisfaction: 68,
      entropy: 58,
      sustainability: 44,
    },
    branches: [
      {
        id: 'past-keep-fleet-ai-routing',
        name: 'Shadow: Keep Fleet, Add AI Routing',
        kind: 'past',
        color: '#7dd3fc',
        nodes: [
          {
            id: 'p1',
            t: -6,
            label: 'Decision Point: Keep Fleet, Deploy Routing AI',
            description:
              'Alternate decision: Keep fleet size and deploy predictive routing 6 months ago.',
            metrics: {
              profitMargin: 23,
              efficiency: 75,
              employeeSatisfaction: 72,
              entropy: 43,
              sustainability: 58,
            },
          },
          {
            id: 'p2',
            t: -3,
            label: 'Shadow Outcome (3mo ago)',
            metrics: {
              profitMargin: 20,
              efficiency: 71,
              employeeSatisfaction: 70,
              entropy: 46,
              sustainability: 55,
            },
          },
        ],
      },
      {
        id: 'future-ai-routing',
        name: 'Invest in Predictive Routing AI',
        kind: 'future',
        color: '#34d399',
        nodes: [
          {
            id: 'f1',
            t: 3,
            label: 'Pilot Deployed',
            metrics: {
              profitMargin: 14,
              efficiency: 68,
              employeeSatisfaction: 70,
              entropy: 52,
              sustainability: 48,
            },
            confidence: 0.7,
          },
          {
            id: 'f2',
            t: 6,
            label: 'Scale to All Regions',
            metrics: {
              profitMargin: 22,
              efficiency: 75,
              employeeSatisfaction: 73,
              entropy: 42,
              sustainability: 57,
            },
            confidence: 0.6,
          },
        ],
      },
      {
        id: 'future-status-quo',
        name: 'Keep Current System',
        kind: 'future',
        color: '#f59e0b',
        nodes: [
          {
            id: 'f3',
            t: 6,
            label: 'Stagnation',
            metrics: {
              profitMargin: 11,
              efficiency: 60,
              employeeSatisfaction: 66,
              entropy: 72,
              sustainability: 42,
            },
            confidence: 0.8,
          },
        ],
      },
      {
        id: 'future-ev-partnership',
        name: 'Partner with EV Startup',
        kind: 'future',
        color: '#a78bfa',
        nodes: [
          {
            id: 'f4',
            t: 6,
            label: 'EV Rollout',
            metrics: {
              profitMargin: 25,
              efficiency: 74,
              employeeSatisfaction: 74,
              entropy: 45,
              sustainability: 72,
            },
            confidence: 0.5,
          },
          {
            id: 'f5',
            t: 12,
            label: 'Network Optimization with EV Fleet',
            metrics: {
              profitMargin: 30,
              efficiency: 78,
              employeeSatisfaction: 76,
              entropy: 40,
              sustainability: 82,
            },
            confidence: 0.5,
          },
        ],
      },
    ],
  },
  {
    id: 'retail-aurora',
    name: 'Aurora Retail',
    industry: 'Retail',
    description: 'Omnichannel retailer exploring dynamic pricing and supply optimization.',
    present: {
      profitMargin: 9,
      efficiency: 58,
      employeeSatisfaction: 65,
      entropy: 61,
      sustainability: 38,
    },
    branches: [
      {
        id: 'past-dynamic-pricing',
        name: 'Shadow: Dynamic Pricing Pilot',
        kind: 'past',
        color: '#7dd3fc',
        nodes: [
          {
            id: 'r-p1',
            t: -6,
            label: 'Pilot Dynamic Pricing',
            metrics: {
              profitMargin: 15,
              efficiency: 64,
              employeeSatisfaction: 66,
              entropy: 52,
              sustainability: 41,
            },
          },
        ],
      },
      {
        id: 'future-ml-forecast',
        name: 'Invest in ML Demand Forecasting',
        kind: 'future',
        color: '#34d399',
        nodes: [
          {
            id: 'r-f1',
            t: 6,
            label: 'Optimized Inventory',
            metrics: {
              profitMargin: 17,
              efficiency: 68,
              employeeSatisfaction: 67,
              entropy: 48,
              sustainability: 43,
            },
            confidence: 0.65,
          },
        ],
      },
    ],
  },
];
