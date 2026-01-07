import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  Sparkles, 
  Brain,
  ChartBar,
  Shield,
  CheckCircle2
} from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { generatePrediction } from '@/lib/prediction';

const analysisSteps = [
  { id: 1, label: 'Understanding project context', icon: Sparkles },
  { id: 2, label: 'Analyzing historical patterns', icon: Brain },
  { id: 3, label: 'Evaluating risks and uncertainties', icon: Shield },
  { id: 4, label: 'Generating predictions', icon: ChartBar },
];

export default function AnalysisScreen() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { getProjectById, updateProject } = useAppStore();
  
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const project = getProjectById(projectId || '');

  useEffect(() => {
    if (!project) {
      navigate('/dashboard');
      return;
    }

    // Simulate analysis process
    const stepDuration = 1500;
    let step = 0;

    const interval = setInterval(() => {
      step++;
      setCurrentStep(step);
      setCompletedSteps(prev => [...prev, step]);
      setProgress((step / analysisSteps.length) * 100);

      if (step >= analysisSteps.length) {
        clearInterval(interval);
        
        // Generate prediction and update project
        setTimeout(() => {
          const prediction = generatePrediction(project);
          updateProject(project.id, { prediction });
          navigate(`/results/${project.id}`);
        }, 800);
      }
    }, stepDuration);

    return () => clearInterval(interval);
  }, [project, navigate, updateProject]);

  if (!project) return null;

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        <div className="glass-card rounded-3xl p-8 sm:p-12 text-center">
          {/* Animated Icon */}
          <div className="relative mb-8">
            <div className="flex h-24 w-24 items-center justify-center rounded-full gradient-primary mx-auto shadow-glow">
              <Sparkles className="h-12 w-12 text-primary-foreground animate-pulse" />
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-32 w-32 rounded-full border-2 border-primary/20 animate-ping" />
            </div>
          </div>

          <h1 className="text-2xl font-bold text-foreground mb-2">
            Analyzing Your Project
          </h1>
          <p className="text-muted-foreground mb-8">
            Our AI is processing <span className="font-medium text-foreground">{project.name}</span>
          </p>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div 
                className="h-full gradient-primary transition-all duration-700 ease-out rounded-full"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-sm text-muted-foreground mt-2">{Math.round(progress)}% complete</p>
          </div>

          {/* Steps */}
          <div className="space-y-4">
            {analysisSteps.map((step) => {
              const isCompleted = completedSteps.includes(step.id);
              const isCurrent = currentStep === step.id - 1;
              const Icon = step.icon;

              return (
                <div
                  key={step.id}
                  className={`flex items-center gap-4 p-4 rounded-xl transition-all duration-500 ${
                    isCompleted 
                      ? 'bg-success/10' 
                      : isCurrent 
                        ? 'bg-primary/10' 
                        : 'bg-muted/50'
                  }`}
                >
                  <div className={`flex h-10 w-10 items-center justify-center rounded-lg transition-all ${
                    isCompleted 
                      ? 'bg-success text-success-foreground' 
                      : isCurrent 
                        ? 'gradient-primary text-primary-foreground animate-pulse' 
                        : 'bg-muted text-muted-foreground'
                  }`}>
                    {isCompleted ? (
                      <CheckCircle2 className="h-5 w-5" />
                    ) : (
                      <Icon className="h-5 w-5" />
                    )}
                  </div>
                  <span className={`text-sm font-medium ${
                    isCompleted || isCurrent ? 'text-foreground' : 'text-muted-foreground'
                  }`}>
                    {step.label}
                  </span>
                </div>
              );
            })}
          </div>

          <p className="text-xs text-muted-foreground mt-8">
            This typically takes 5-10 seconds
          </p>
        </div>
      </div>
    </div>
  );
}
