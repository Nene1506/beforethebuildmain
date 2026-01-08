import { useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { 
  IndianRupee, 
  Clock, 
  Target,
  AlertTriangle,
  TrendingUp,
  Shield,
  Save,
  ArrowRight,
  CheckCircle2,
  Info
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useAppStore } from '@/lib/store';
import { Navbar } from '@/components/layout/Navbar';
import { cn } from '@/lib/utils';

export default function PredictionResults() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { getProjectById, updateProject } = useAppStore();
  
  const project = getProjectById(projectId || '');

  useEffect(() => {
    if (!project || !project.prediction) {
      navigate('/dashboard');
    }
  }, [project, navigate]);

  if (!project || !project.prediction) return null;

  const { prediction } = project;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const handleSaveProject = () => {
    updateProject(project.id, { status: 'planned' });
    navigate('/dashboard');
  };

  const getConfidenceColor = (score: number) => {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-warning';
    return 'text-destructive';
  };

  const getSeverityConfig = (severity: string) => {
    switch (severity) {
      case 'high':
        return { className: 'bg-destructive/10 text-destructive border-destructive/20', label: 'High' };
      case 'medium':
        return { className: 'bg-warning/10 text-warning border-warning/20', label: 'Medium' };
      default:
        return { className: 'bg-success/10 text-success border-success/20', label: 'Low' };
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
            <CheckCircle2 className="h-4 w-4 text-success" />
            Analysis Complete
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Prediction Results
          </h1>
          <p className="text-muted-foreground">
            AI-generated estimates for <span className="font-medium text-foreground">{project.name}</span>
          </p>
        </div>

        {/* Main Metrics */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {/* Estimated Cost */}
          <div className="glass-card rounded-2xl p-6 animate-slide-up">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <IndianRupee className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Estimated Cost</p>
                <p className="text-xs text-muted-foreground">Range based on complexity</p>
              </div>
            </div>
            <p className="text-2xl font-bold text-foreground">
              {formatCurrency(prediction.estimatedCostMin)} - {formatCurrency(prediction.estimatedCostMax)}
            </p>
          </div>

          {/* Timeline */}
          <div className="glass-card rounded-2xl p-6 animate-slide-up stagger-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-success/10">
                <Clock className="h-6 w-6 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Estimated Timeline</p>
                <p className="text-xs text-muted-foreground">From kickoff to delivery</p>
              </div>
            </div>
            <p className="text-2xl font-bold text-foreground">
              {prediction.estimatedTimeline}
            </p>
          </div>

          {/* Confidence */}
          <div className="glass-card rounded-2xl p-6 animate-slide-up stagger-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-warning/10">
                <Target className="h-6 w-6 text-warning" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Confidence Score</p>
                <p className="text-xs text-muted-foreground">Prediction reliability</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <p className={cn("text-2xl font-bold", getConfidenceColor(prediction.confidenceScore))}>
                {prediction.confidenceScore}%
              </p>
              <Progress value={prediction.confidenceScore} className="flex-1 h-2" />
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* Key Risk Factors */}
          <div className="glass-card rounded-2xl p-6 animate-slide-up stagger-3">
            <div className="flex items-center gap-2 mb-5">
              <AlertTriangle className="h-5 w-5 text-warning" />
              <h2 className="text-lg font-semibold text-foreground">Key Risk Factors</h2>
            </div>
            
            <div className="space-y-3">
              {prediction.risks.map((risk) => {
                const config = getSeverityConfig(risk.severity);
                return (
                  <div 
                    key={risk.id}
                    className={cn(
                      "p-4 rounded-xl border",
                      config.className
                    )}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-medium">{risk.title}</h3>
                        <p className="text-sm opacity-80 mt-1">{risk.description}</p>
                      </div>
                      <span className="text-xs font-medium px-2 py-1 rounded-full bg-current/10 whitespace-nowrap">
                        {config.label}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <Button variant="outline" className="w-full mt-4" asChild>
              <Link to={`/risk-mitigation/${project.id}`}>
                <Shield className="h-4 w-4 mr-2" />
                View Risk Mitigation
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          </div>

          {/* Prediction Breakdown */}
          <div className="glass-card rounded-2xl p-6 animate-slide-up stagger-4">
            <div className="flex items-center gap-2 mb-5">
              <TrendingUp className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold text-foreground">Prediction Breakdown</h2>
            </div>
            
            <div className="space-y-4">
              {prediction.breakdown.map((item, index) => (
                <div 
                  key={index}
                  className="p-4 rounded-xl bg-muted/50"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 shrink-0">
                      <Info className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground">{item.category}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{item.explanation}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="glass-card rounded-2xl p-6 animate-slide-up stagger-5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-foreground mb-1">
                Save This Prediction
              </h2>
              <p className="text-muted-foreground text-sm">
                Store the results to track against actual outcomes later.
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" asChild>
                <Link to={`/risk-mitigation/${project.id}`}>
                  <Shield className="h-4 w-4 mr-2" />
                  View Risk Mitigation
                </Link>
              </Button>
              <Button variant="gradient" onClick={handleSaveProject}>
                <Save className="h-4 w-4 mr-2" />
                Save Project
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
