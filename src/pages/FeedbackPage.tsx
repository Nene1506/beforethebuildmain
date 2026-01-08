import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { 
  MessageSquare, 
  ArrowLeft,
 IndianRupee,
  Clock,
  AlertCircle,
  Save,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useAppStore } from '@/lib/store';
import { Navbar } from '@/components/layout/Navbar';

export default function FeedbackPage() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { getProjectById, addFeedback } = useAppStore();
  
  const project = getProjectById(projectId || '');

  const [formData, setFormData] = useState({
    actualCost: '',
    actualDuration: '',
    majorIssues: '',
  });

  useEffect(() => {
    if (!project) {
      navigate('/dashboard');
    } else if (project.feedback) {
      setFormData({
        actualCost: project.feedback.actualCost.toString(),
        actualDuration: project.feedback.actualDuration,
        majorIssues: project.feedback.majorIssues,
      });
    }
  }, [project, navigate]);

  if (!project) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addFeedback(project.id, {
      actualCost: parseFloat(formData.actualCost) || 0,
      actualDuration: formData.actualDuration,
      majorIssues: formData.majorIssues,
    });
    navigate(`/project/${project.id}`);
  };

  const isReadOnly = !!project.feedback;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <Button variant="ghost" size="sm" className="mb-4" asChild>
            <Link to={`/project/${project.id}`}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Project
            </Link>
          </Button>
          
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl gradient-primary shadow-glow">
              <MessageSquare className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">
                {isReadOnly ? 'Feedback Submitted' : 'Project Feedback'}
              </h1>
              <p className="text-muted-foreground">
                {project.name}
              </p>
            </div>
          </div>
        </div>

        {/* Info Banner */}
        <div className="glass-card rounded-xl p-4 mb-6 animate-slide-up flex items-start gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 shrink-0">
            <Sparkles className="h-4 w-4 text-primary" />
          </div>
          <div>
            <p className="text-sm text-foreground font-medium">Help improve future predictions</p>
            <p className="text-sm text-muted-foreground">
              Your feedback helps our AI learn from real project outcomes and provide more accurate estimates.
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="glass-card rounded-2xl p-6 animate-slide-up stagger-1">
            <div className="flex items-center gap-2 mb-5">
              <IndianRupee className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold text-foreground">Actual Cost</h2>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="actualCost">What was the final project cost?</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                <Input
                  id="actualCost"
                  type="number"
                  placeholder="e.g., 150000"
                  value={formData.actualCost}
                  onChange={(e) => setFormData(prev => ({ ...prev, actualCost: e.target.value }))}
                  className="h-11 bg-background pl-7"
                  disabled={isReadOnly}
                />
              </div>
              {project.prediction && (
                <p className="text-xs text-muted-foreground">
                  Original estimate: ${project.prediction.estimatedCostMin.toLocaleString()} - ${project.prediction.estimatedCostMax.toLocaleString()}
                </p>
              )}
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 animate-slide-up stagger-2">
            <div className="flex items-center gap-2 mb-5">
              <Clock className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold text-foreground">Actual Duration</h2>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="actualDuration">How long did the project take?</Label>
              <Input
                id="actualDuration"
                type="text"
                placeholder="e.g., 6 months"
                value={formData.actualDuration}
                onChange={(e) => setFormData(prev => ({ ...prev, actualDuration: e.target.value }))}
                className="h-11 bg-background"
                disabled={isReadOnly}
              />
              {project.prediction && (
                <p className="text-xs text-muted-foreground">
                  Original estimate: {project.prediction.estimatedTimeline}
                </p>
              )}
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 animate-slide-up stagger-3">
            <div className="flex items-center gap-2 mb-5">
              <AlertCircle className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold text-foreground">Major Issues</h2>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="majorIssues">What major issues or challenges did you face?</Label>
              <Textarea
                id="majorIssues"
                placeholder="Describe any significant challenges, delays, or unexpected problems..."
                value={formData.majorIssues}
                onChange={(e) => setFormData(prev => ({ ...prev, majorIssues: e.target.value }))}
                className="min-h-[120px] bg-background resize-none"
                disabled={isReadOnly}
              />
            </div>
          </div>

          {!isReadOnly && (
            <div className="flex justify-center pt-4">
              <Button 
                type="submit" 
                variant="gradient" 
                size="lg" 
                className="min-w-[200px]"
                disabled={!formData.actualCost || !formData.actualDuration}
              >
                <Save className="h-4 w-4 mr-2" />
                Submit Feedback
              </Button>
            </div>
          )}

          {isReadOnly && (
            <div className="glass-card rounded-xl p-4 flex items-center gap-3 animate-slide-up stagger-4">
              <CheckCircle2 className="h-5 w-5 text-success shrink-0" />
              <p className="text-sm text-muted-foreground">
                Thank you for your feedback! This data helps improve our prediction accuracy.
              </p>
            </div>
          )}
        </form>
      </main>
    </div>
  );
}
