import { create } from 'zustand';

export interface Project {
  id: string;
  name: string;
  type: string;
  scopeComplexity: string;
  teamSize: number;
  teamExperience: string;
  technologyStack: string[];
  deadlineFlexibility: string;
  status: 'planned' | 'in-progress' | 'completed';
  createdAt: Date;
  prediction?: PredictionResult;
  feedback?: ProjectFeedback;
}

export interface PredictionResult {
  estimatedCostMin: number;
  estimatedCostMax: number;
  estimatedTimeline: string;
  confidenceScore: number;
  risks: Risk[];
  breakdown: BreakdownItem[];
}

export interface Risk {
  id: string;
  title: string;
  severity: 'low' | 'medium' | 'high';
  description: string;
  mitigations: Mitigation[];
}

export interface Mitigation {
  strategy: string;
  costImpact: string;
  timeImpact: string;
  qualityRisk: string;
}

export interface BreakdownItem {
  category: string;
  explanation: string;
}

export interface ProjectFeedback {
  actualCost: number;
  actualDuration: string;
  majorIssues: string;
  submittedAt: Date;
}

interface User {
  email: string;
  role: string;
}

interface AppState {
  user: User | null;
  projects: Project[];
  currentProject: Project | null;
  isAuthenticated: boolean;
  login: (email: string, role: string) => void;
  logout: () => void;
  addProject: (project: Omit<Project, 'id' | 'createdAt' | 'status'>) => string;
  updateProject: (id: string, updates: Partial<Project>) => void;
  setCurrentProject: (project: Project | null) => void;
  getProjectById: (id: string) => Project | undefined;
  addFeedback: (projectId: string, feedback: Omit<ProjectFeedback, 'submittedAt'>) => void;
}

// Demo data
const demoProjects: Project[] = [
  {
    id: 'demo-1',
    name: 'E-Commerce Platform Redesign',
    type: 'Web Application',
    scopeComplexity: 'high',
    teamSize: 8,
    teamExperience: 'senior',
    technologyStack: ['React', 'Node.js', 'PostgreSQL'],
    deadlineFlexibility: 'moderate',
    status: 'in-progress',
    createdAt: new Date('2024-01-15'),
    prediction: {
      estimatedCostMin: 180000,
      estimatedCostMax: 240000,
      estimatedTimeline: '5-7 months',
      confidenceScore: 78,
      risks: [
        {
          id: 'r1',
          title: 'Integration Complexity',
          severity: 'high',
          description: 'Multiple third-party integrations may cause delays',
          mitigations: [
            { strategy: 'Start integrations early in parallel', costImpact: '+5%', timeImpact: '-2 weeks', qualityRisk: 'Low' },
            { strategy: 'Use middleware layer', costImpact: '+10%', timeImpact: 'None', qualityRisk: 'None' },
          ]
        },
        {
          id: 'r2',
          title: 'Scope Creep',
          severity: 'medium',
          description: 'Feature requests may expand project scope',
          mitigations: [
            { strategy: 'Strict change control process', costImpact: 'None', timeImpact: 'None', qualityRisk: 'Low' },
            { strategy: 'Buffer budget allocation', costImpact: '+15%', timeImpact: '+2 weeks', qualityRisk: 'None' },
          ]
        }
      ],
      breakdown: [
        { category: 'Team Size Impact', explanation: 'Larger team enables parallel workstreams but requires more coordination' },
        { category: 'Technology Stack', explanation: 'Mature stack with strong community support reduces uncertainty' },
        { category: 'Complexity Assessment', explanation: 'High complexity requires additional testing and review cycles' },
      ]
    }
  },
  {
    id: 'demo-2',
    name: 'Mobile Banking App',
    type: 'Mobile Application',
    scopeComplexity: 'medium',
    teamSize: 5,
    teamExperience: 'mid-level',
    technologyStack: ['React Native', 'Firebase'],
    deadlineFlexibility: 'strict',
    status: 'planned',
    createdAt: new Date('2024-02-01'),
    prediction: {
      estimatedCostMin: 95000,
      estimatedCostMax: 130000,
      estimatedTimeline: '3-4 months',
      confidenceScore: 82,
      risks: [
        {
          id: 'r3',
          title: 'Security Compliance',
          severity: 'high',
          description: 'Banking regulations require extensive security measures',
          mitigations: [
            { strategy: 'Engage security consultant early', costImpact: '+8%', timeImpact: 'None', qualityRisk: 'None' },
            { strategy: 'Use certified security libraries', costImpact: '+3%', timeImpact: '-1 week', qualityRisk: 'Low' },
          ]
        }
      ],
      breakdown: [
        { category: 'Deadline Pressure', explanation: 'Strict deadline increases risk of quality trade-offs' },
        { category: 'Team Experience', explanation: 'Mid-level team may need additional time for complex features' },
      ]
    }
  },
  {
    id: 'demo-3',
    name: 'Internal Dashboard',
    type: 'Web Application',
    scopeComplexity: 'low',
    teamSize: 3,
    teamExperience: 'senior',
    technologyStack: ['Vue.js', 'Python', 'MongoDB'],
    deadlineFlexibility: 'flexible',
    status: 'completed',
    createdAt: new Date('2023-11-01'),
    prediction: {
      estimatedCostMin: 35000,
      estimatedCostMax: 50000,
      estimatedTimeline: '6-8 weeks',
      confidenceScore: 91,
      risks: [
        {
          id: 'r4',
          title: 'Data Migration',
          severity: 'low',
          description: 'Existing data needs to be migrated to new system',
          mitigations: [
            { strategy: 'Automated migration scripts', costImpact: '+2%', timeImpact: 'None', qualityRisk: 'Low' },
          ]
        }
      ],
      breakdown: [
        { category: 'Low Complexity', explanation: 'Well-defined scope with minimal unknowns' },
        { category: 'Senior Team', explanation: 'Experienced developers reduce estimation uncertainty' },
      ]
    },
    feedback: {
      actualCost: 42000,
      actualDuration: '7 weeks',
      majorIssues: 'Minor delay due to holiday season',
      submittedAt: new Date('2024-01-10'),
    }
  }
];

export const useAppStore = create<AppState>((set, get) => ({
  user: null,
  projects: [],
  currentProject: null,
  isAuthenticated: false,

  login: (email: string, role: string) => {
    set({ 
      user: { email, role }, 
      isAuthenticated: true,
      projects: demoProjects 
    });
  },

  logout: () => {
    set({ user: null, isAuthenticated: false, projects: [], currentProject: null });
  },

  addProject: (projectData) => {
    const id = `project-${Date.now()}`;
    const newProject: Project = {
      ...projectData,
      id,
      status: 'planned',
      createdAt: new Date(),
    };
    set((state) => ({ projects: [...state.projects, newProject] }));
    return id;
  },

  updateProject: (id: string, updates: Partial<Project>) => {
    set((state) => ({
      projects: state.projects.map((p) =>
        p.id === id ? { ...p, ...updates } : p
      ),
    }));
  },

  setCurrentProject: (project) => {
    set({ currentProject: project });
  },

  getProjectById: (id: string) => {
    return get().projects.find((p) => p.id === id);
  },

  addFeedback: (projectId: string, feedback) => {
    set((state) => ({
      projects: state.projects.map((p) =>
        p.id === projectId
          ? { ...p, feedback: { ...feedback, submittedAt: new Date() } }
          : p
      ),
    }));
  },
}));
