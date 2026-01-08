import { useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { 
  IndianRupee, 
  Clock, 
  Target,
  ArrowLeft,
  FileText,
  Calendar,
  Loader2,
  CheckCircle2,
  MessageSquare
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useAppStore } from '@/lib/store';
import { Navbar } from '@/components/layout/Navbar';
import { cn } from '@/lib/utils';
import { FeedbackForm } from '@/components/FeedbackForm';

const statusConfig = {
  planned: {
    label: 'Planned',
    icon: Clock,
    className: 'bg-muted text-muted-foreground',
  },
  'in-progress': {
    label: 'In Progress',
    icon: Loader2,
    className: 'bg-warning/10 text-warning',
  },
  completed: {
    label: 'Completed',
    icon: CheckCircle2,
    className: 'bg-success/10 text-success',
  },
};

export default function ProjectView() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { getProjectById, updateProject } = useAppStore();
  
  const project = getProjectById(projectId || '');

  useEffect(() => {
    if (!project) {
      navigate('/dashboard');
    }
  }, [project, navigate]);

  if (!project) return null;

  const status = statusConfig[project.status];
  const StatusIcon = status.icon;
  const prediction = project.prediction;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const handleStatusChange = (newStatus: 'planned' | 'in-progress' | 'completed') => {
    updateProject(project.id, { status: newStatus });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <Button variant="ghost" size="sm" className="mb-4" asChild>
            <Link to="/projects">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Projects
            </Link>
          </Button>
          
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 shrink-0">
                <FileText className="h-7 w-7 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground mb-1">
                  {project.name}
                </h1>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <span>{project.type}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    Created {formatDate(project.createdAt)}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium',
                  status.className
                )}
              >
                <StatusIcon
                  className={cn(
                    'h-4 w-4',
                    project.status === 'in-progress' && 'animate-spin'
                  )}
                />
                {status.label}
              </span>
            </div>
          </div>
        </div>

        {/* Status Selector */}
        <div className="glass-card rounded-2xl p-4 mb-6 animate-slide-up">
          <span className="text-sm font-medium text-foreground">
            Update Status:
          </span>
          <div className="flex flex-wrap gap-2 mt-2">
            {Object.entries(statusConfig).map(([key, config]) => {
              const Icon = config.icon;
              return (
                <button
                  key={key}
                  onClick={() =>
                    handleStatusChange(key as 'planned' | 'in-progress' | 'completed')
                  }
                  className={cn(
                    'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all',
                    project.status === key
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground hover:bg-muted/80'
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {config.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Prediction Metrics */}
        {prediction && (
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="glass-card rounded-xl p-5 animate-slide-up stagger-1">
              <div className="flex items-center gap-3 mb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <IndianRupee className="h-5 w-5 text-primary" />
                </div>
                <span className="text-sm text-muted-foreground">Estimated Cost</span>
              </div>
              <p className="text-xl font-bold text-foreground">
                {formatCurrency(prediction.estimatedCostMin)} – {formatCurrency(prediction.estimatedCostMax)}
              </p>
            </div>

            <div className="glass-card rounded-xl p-5 animate-slide-up stagger-2">
              <div className="flex items-center gap-3 mb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10">
                  <Clock className="h-5 w-5 text-success" />
                </div>
                <span className="text-sm text-muted-foreground">Timeline</span>
              </div>
              <p className="text-xl font-bold text-foreground">{prediction.estimatedTimeline}</p>
            </div>

            <div className="glass-card rounded-xl p-5 animate-slide-up stagger-3">
              <div className="flex items-center gap-3 mb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-warning/10">
                  <Target className="h-5 w-5 text-warning" />
                </div>
                <span className="text-sm text-muted-foreground">Confidence</span>
              </div>
              <div className="flex items-center gap-3">
                <p className="text-xl font-bold text-foreground">{prediction.confidenceScore}%</p>
                <Progress value={prediction.confidenceScore} className="flex-1 h-2" />
              </div>
            </div>
          </div>
        )}

        {/* Feedback Section */}
        <section className="animate-fade-up" style={{ animationDelay: '0.8s' }}>
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
              <MessageSquare className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground">Help Us Improve</h2>
              <p className="text-muted-foreground">Share your actual results after project completion</p>
            </div>
          </div>
          <div className="glass-card rounded-2xl p-8 shadow-card">
            <FeedbackForm projectId={project.id} />
          </div>
        </section>
      </main>
    </div>
  );
}
