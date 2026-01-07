import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  Layers, 
  Users, 
  Briefcase,
  Code2,
  Calendar,
  ArrowRight,
  Zap
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Navbar } from '@/components/layout/Navbar';
import { useAppStore } from '@/lib/store';

const projectTypes = [
  'Web Application',
  'Mobile Application',
  'API / Backend',
  'Data Pipeline',
  'ML / AI System',
  'Enterprise Platform',
  'E-commerce',
  'Other',
];

const complexityLevels = [
  { value: 'low', label: 'Low - Well-defined scope, minimal unknowns' },
  { value: 'medium', label: 'Medium - Some complexity, moderate integrations' },
  { value: 'high', label: 'High - Complex requirements, many dependencies' },
];

const experienceLevels = [
  { value: 'junior', label: 'Junior - 1-2 years average experience' },
  { value: 'mid-level', label: 'Mid-level - 3-5 years average experience' },
  { value: 'senior', label: 'Senior - 5+ years average experience' },
];

const deadlineOptions = [
  { value: 'strict', label: 'Strict - Fixed deadline, no flexibility' },
  { value: 'moderate', label: 'Moderate - Some buffer available' },
  { value: 'flexible', label: 'Flexible - Timeline can be adjusted' },
];

const techStacks = [
  'React', 'Vue.js', 'Angular', 'Next.js', 'Node.js', 'Python', 
  'Django', 'FastAPI', 'Java', 'Spring Boot', 'Go', 'Rust',
  'PostgreSQL', 'MongoDB', 'Redis', 'AWS', 'GCP', 'Azure',
  'Docker', 'Kubernetes', 'GraphQL', 'REST API', 'React Native', 'Flutter'
];

export default function NewProject() {
  const navigate = useNavigate();
  const { addProject, setCurrentProject } = useAppStore();
  
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    scopeComplexity: '',
    teamSize: 5,
    teamExperience: '',
    technologyStack: [] as string[],
    deadlineFlexibility: '',
  });

  const handleTechToggle = (tech: string) => {
    setFormData(prev => ({
      ...prev,
      technologyStack: prev.technologyStack.includes(tech)
        ? prev.technologyStack.filter(t => t !== tech)
        : [...prev.technologyStack, tech]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const projectId = addProject(formData);
    navigate(`/analysis/${projectId}`);
  };

  const isFormValid = formData.name && formData.type && formData.scopeComplexity && 
    formData.teamExperience && formData.deadlineFlexibility && formData.technologyStack.length > 0;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10 animate-fade-in">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl gradient-primary shadow-glow">
              <Sparkles className="h-7 w-7 text-primary-foreground" />
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
            AI-Powered Project Cost & Timeline
            <br />
            <span className="text-gradient">Prediction System</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Estimate cost, timeline, risks, and mitigation strategies using intelligent analysis
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Project Basics */}
          <div className="glass-card rounded-2xl p-6 animate-slide-up">
            <div className="flex items-center gap-2 mb-5">
              <Briefcase className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold text-foreground">Project Basics</h2>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label htmlFor="name">Project Name</Label>
                <Input
                  id="name"
                  placeholder="e.g., E-Commerce Platform Redesign"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="h-11 bg-background"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Project Type</Label>
                <Select 
                  value={formData.type} 
                  onValueChange={(value) => setFormData(prev => ({ ...prev, type: value }))}
                >
                  <SelectTrigger className="h-11 bg-background">
                    <SelectValue placeholder="Select project type" />
                  </SelectTrigger>
                  <SelectContent>
                    {projectTypes.map(type => (
                      <SelectItem key={type} value={type}>{type}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Scope & Complexity */}
          <div className="glass-card rounded-2xl p-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <div className="flex items-center gap-2 mb-5">
              <Layers className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold text-foreground">Scope & Complexity</h2>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="complexity">Scope Complexity</Label>
              <Select 
                value={formData.scopeComplexity} 
                onValueChange={(value) => setFormData(prev => ({ ...prev, scopeComplexity: value }))}
              >
                <SelectTrigger className="h-11 bg-background">
                  <SelectValue placeholder="Select complexity level" />
                </SelectTrigger>
                <SelectContent>
                  {complexityLevels.map(level => (
                    <SelectItem key={level.value} value={level.value}>{level.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Team Configuration */}
          <div className="glass-card rounded-2xl p-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="flex items-center gap-2 mb-5">
              <Users className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold text-foreground">Team Configuration</h2>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label htmlFor="teamSize">Team Size</Label>
                <div className="flex items-center gap-3">
                  <Input
                    id="teamSize"
                    type="number"
                    min={1}
                    max={100}
                    value={formData.teamSize}
                    onChange={(e) => setFormData(prev => ({ ...prev, teamSize: parseInt(e.target.value) || 1 }))}
                    className="h-11 bg-background"
                  />
                  <span className="text-muted-foreground whitespace-nowrap">people</span>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="experience">Team Experience</Label>
                <Select 
                  value={formData.teamExperience} 
                  onValueChange={(value) => setFormData(prev => ({ ...prev, teamExperience: value }))}
                >
                  <SelectTrigger className="h-11 bg-background">
                    <SelectValue placeholder="Select experience level" />
                  </SelectTrigger>
                  <SelectContent>
                    {experienceLevels.map(level => (
                      <SelectItem key={level.value} value={level.value}>{level.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Technology Stack */}
          <div className="glass-card rounded-2xl p-6 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <div className="flex items-center gap-2 mb-5">
              <Code2 className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold text-foreground">Technology Stack</h2>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {techStacks.map(tech => (
                <button
                  key={tech}
                  type="button"
                  onClick={() => handleTechToggle(tech)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    formData.technologyStack.includes(tech)
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground hover:bg-muted/80'
                  }`}
                >
                  {tech}
                </button>
              ))}
            </div>
            {formData.technologyStack.length > 0 && (
              <p className="text-sm text-muted-foreground mt-3">
                Selected: {formData.technologyStack.join(', ')}
              </p>
            )}
          </div>

          {/* Deadline */}
          <div className="glass-card rounded-2xl p-6 animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <div className="flex items-center gap-2 mb-5">
              <Calendar className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold text-foreground">Deadline Flexibility</h2>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="deadline">How flexible is your timeline?</Label>
              <Select 
                value={formData.deadlineFlexibility} 
                onValueChange={(value) => setFormData(prev => ({ ...prev, deadlineFlexibility: value }))}
              >
                <SelectTrigger className="h-11 bg-background">
                  <SelectValue placeholder="Select deadline flexibility" />
                </SelectTrigger>
                <SelectContent>
                  {deadlineOptions.map(option => (
                    <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Submit */}
          <div className="flex justify-center pt-4">
            <Button 
              type="submit" 
              variant="gradient" 
              size="xl" 
              disabled={!isFormValid}
              className="min-w-[200px]"
            >
              <Zap className="h-5 w-5 mr-2" />
              Analyze Project
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </div>
        </form>
      </main>
    </div>
  );
}
