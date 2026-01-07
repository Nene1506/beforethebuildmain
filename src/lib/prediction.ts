import { Project, PredictionResult, Risk, Mitigation, BreakdownItem } from './store';

const riskTemplates: Omit<Risk, 'id'>[] = [
  {
    title: 'Scope Creep',
    severity: 'high',
    description: 'Uncontrolled expansion of project scope may lead to budget overruns and delays.',
    mitigations: [
      { strategy: 'Implement strict change control process', costImpact: 'None', timeImpact: 'None', qualityRisk: 'Low' },
      { strategy: 'Allocate 15% buffer for scope changes', costImpact: '+15%', timeImpact: '+2 weeks', qualityRisk: 'None' },
      { strategy: 'Weekly scope review meetings', costImpact: '+2%', timeImpact: 'None', qualityRisk: 'None' },
    ]
  },
  {
    title: 'Technical Debt Accumulation',
    severity: 'medium',
    description: 'Rushing to meet deadlines may result in suboptimal code that requires future refactoring.',
    mitigations: [
      { strategy: 'Mandatory code reviews for all changes', costImpact: '+5%', timeImpact: '+1 week', qualityRisk: 'None' },
      { strategy: 'Dedicated refactoring sprints', costImpact: '+10%', timeImpact: '+2 weeks', qualityRisk: 'Low' },
    ]
  },
  {
    title: 'Resource Availability',
    severity: 'medium',
    description: 'Key team members may become unavailable due to competing priorities or turnover.',
    mitigations: [
      { strategy: 'Cross-training and documentation', costImpact: '+5%', timeImpact: 'None', qualityRisk: 'Low' },
      { strategy: 'Maintain contractor relationships', costImpact: '+8%', timeImpact: 'None', qualityRisk: 'Medium' },
    ]
  },
  {
    title: 'Integration Complexity',
    severity: 'high',
    description: 'Third-party system integrations may introduce unexpected challenges and delays.',
    mitigations: [
      { strategy: 'Early POC for all integrations', costImpact: '+5%', timeImpact: '-1 week', qualityRisk: 'None' },
      { strategy: 'Build abstraction layers', costImpact: '+10%', timeImpact: '+1 week', qualityRisk: 'Low' },
      { strategy: 'Parallel integration development', costImpact: '+15%', timeImpact: '-3 weeks', qualityRisk: 'Medium' },
    ]
  },
  {
    title: 'Performance Requirements',
    severity: 'medium',
    description: 'System may not meet performance targets under expected load conditions.',
    mitigations: [
      { strategy: 'Early load testing and optimization', costImpact: '+8%', timeImpact: '+1 week', qualityRisk: 'None' },
      { strategy: 'Scalable architecture from start', costImpact: '+12%', timeImpact: '+2 weeks', qualityRisk: 'None' },
    ]
  },
  {
    title: 'Security Vulnerabilities',
    severity: 'high',
    description: 'Application may have security flaws that require remediation.',
    mitigations: [
      { strategy: 'Security-first development practices', costImpact: '+10%', timeImpact: 'None', qualityRisk: 'None' },
      { strategy: 'Regular security audits', costImpact: '+5%', timeImpact: '+1 week', qualityRisk: 'None' },
      { strategy: 'Bug bounty program', costImpact: '+3%', timeImpact: 'None', qualityRisk: 'Low' },
    ]
  },
  {
    title: 'User Adoption',
    severity: 'low',
    description: 'End users may resist or have difficulty adopting the new system.',
    mitigations: [
      { strategy: 'User feedback sessions during development', costImpact: '+3%', timeImpact: 'None', qualityRisk: 'None' },
      { strategy: 'Comprehensive training program', costImpact: '+5%', timeImpact: '+1 week', qualityRisk: 'None' },
    ]
  },
];

export function generatePrediction(project: Project): PredictionResult {
  // Base cost calculation
  let baseCost = 50000;
  
  // Adjust for complexity
  const complexityMultiplier = {
    low: 1,
    medium: 1.8,
    high: 3,
  }[project.scopeComplexity] || 1.5;
  
  // Adjust for team size (diminishing returns)
  const teamCostMultiplier = Math.pow(project.teamSize, 0.7) * 0.5;
  
  // Adjust for experience (senior costs more but is faster)
  const experienceMultiplier = {
    junior: 0.7,
    'mid-level': 1,
    senior: 1.4,
  }[project.teamExperience] || 1;
  
  // Tech stack complexity
  const techComplexity = Math.min(project.technologyStack.length * 0.1 + 0.8, 1.5);
  
  // Calculate base cost
  baseCost = baseCost * complexityMultiplier * teamCostMultiplier * experienceMultiplier * techComplexity;
  
  // Cost range (±20%)
  const estimatedCostMin = Math.round(baseCost * 0.8);
  const estimatedCostMax = Math.round(baseCost * 1.2);
  
  // Timeline calculation (in weeks)
  let baseWeeks = 8;
  baseWeeks *= { low: 0.6, medium: 1, high: 1.6 }[project.scopeComplexity] || 1;
  baseWeeks *= { junior: 1.3, 'mid-level': 1, senior: 0.8 }[project.teamExperience] || 1;
  baseWeeks /= Math.pow(project.teamSize, 0.3); // More people = slightly faster
  
  const minWeeks = Math.round(baseWeeks * 0.85);
  const maxWeeks = Math.round(baseWeeks * 1.15);
  
  // Format timeline
  let estimatedTimeline: string;
  if (maxWeeks <= 8) {
    estimatedTimeline = `${minWeeks}-${maxWeeks} weeks`;
  } else {
    const minMonths = Math.round(minWeeks / 4);
    const maxMonths = Math.round(maxWeeks / 4);
    estimatedTimeline = `${minMonths}-${maxMonths} months`;
  }
  
  // Confidence score (affected by complexity and flexibility)
  let confidenceScore = 85;
  confidenceScore -= { low: 0, medium: 10, high: 20 }[project.scopeComplexity] || 10;
  confidenceScore += { strict: -5, moderate: 0, flexible: 5 }[project.deadlineFlexibility] || 0;
  confidenceScore += { junior: -5, 'mid-level': 0, senior: 5 }[project.teamExperience] || 0;
  confidenceScore = Math.max(50, Math.min(95, confidenceScore));
  
  // Select relevant risks
  const numRisks = project.scopeComplexity === 'high' ? 4 : project.scopeComplexity === 'medium' ? 3 : 2;
  const shuffledRisks = [...riskTemplates].sort(() => Math.random() - 0.5);
  const selectedRisks: Risk[] = shuffledRisks.slice(0, numRisks).map((r, i) => ({
    ...r,
    id: `risk-${i + 1}`,
  }));
  
  // Generate breakdown
  const breakdown: BreakdownItem[] = [
    {
      category: 'Complexity Assessment',
      explanation: `${project.scopeComplexity.charAt(0).toUpperCase() + project.scopeComplexity.slice(1)} complexity projects typically require ${project.scopeComplexity === 'high' ? 'extensive' : project.scopeComplexity === 'medium' ? 'moderate' : 'minimal'} planning and review cycles.`
    },
    {
      category: 'Team Capacity',
      explanation: `A ${project.teamSize}-person ${project.teamExperience} team provides ${project.teamExperience === 'senior' ? 'high velocity with lower risk' : project.teamExperience === 'junior' ? 'cost efficiency but may require more oversight' : 'balanced delivery capability'}.`
    },
    {
      category: 'Technology Stack',
      explanation: `Selected stack (${project.technologyStack.slice(0, 3).join(', ')}${project.technologyStack.length > 3 ? ', ...' : ''}) ${project.technologyStack.length > 4 ? 'is diverse, increasing integration complexity' : 'is well-aligned for the project type'}.`
    },
    {
      category: 'Timeline Pressure',
      explanation: `${project.deadlineFlexibility.charAt(0).toUpperCase() + project.deadlineFlexibility.slice(1)} deadline flexibility ${project.deadlineFlexibility === 'strict' ? 'increases risk of quality trade-offs' : project.deadlineFlexibility === 'flexible' ? 'allows for thorough quality assurance' : 'provides reasonable buffer for adjustments'}.`
    },
  ];
  
  return {
    estimatedCostMin,
    estimatedCostMax,
    estimatedTimeline,
    confidenceScore,
    risks: selectedRisks,
    breakdown,
  };
}
