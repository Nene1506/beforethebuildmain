import { Link } from 'react-router-dom';
import { 
  Plus, 
  TrendingUp, 
  Clock, 
  AlertTriangle,
  CheckCircle2,
  Loader2,
  FileText
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/lib/store';
import { Navbar } from '@/components/layout/Navbar';
import { ProjectCard } from '@/components/ProjectCard';

export default function Dashboard() {
  const { user, projects } = useAppStore();

  const stats = {
    totalProjects: projects.length,
    inProgress: projects.filter(p => p.status === 'in-progress').length,
    completed: projects.filter(p => p.status === 'completed').length,
    planned: projects.filter(p => p.status === 'planned').length,
  };

  const recentProjects = [...projects]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime()
    )
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Welcome Section */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Welcome back{user?.email ? `, ${user.email.split('@')[0]}` : ''}!
          </h1>
          <p className="text-muted-foreground">
            Here's an overview of your project predictions and insights.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="glass-card rounded-xl p-5 animate-fade-in stagger-1">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <FileText className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {stats.totalProjects}
                </p>
                <p className="text-sm text-muted-foreground">
                  Total Projects
                </p>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-xl p-5 animate-fade-in stagger-2">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-warning/10">
                <Loader2 className="h-5 w-5 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {stats.inProgress}
                </p>
                <p className="text-sm text-muted-foreground">
                  In Progress
                </p>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-xl p-5 animate-fade-in stagger-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10">
                <CheckCircle2 className="h-5 w-5 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {stats.completed}
                </p>
                <p className="text-sm text-muted-foreground">
                  Completed
                </p>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-xl p-5 animate-fade-in stagger-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                <Clock className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {stats.planned}
                </p>
                <p className="text-sm text-muted-foreground">
                  Planned
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Action */}
        <div className="glass-card rounded-2xl p-6 mb-8 animate-slide-up">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-1">
                Start a New Prediction
              </h2>
              <p className="text-muted-foreground">
                Get AI-powered cost and timeline estimates for your next project.
              </p>
            </div>
            <Button variant="gradient" size="lg" asChild>
              <Link to="/new-project">
                <Plus className="h-5 w-5 mr-2" />
                Create New Project
              </Link>
            </Button>
          </div>
        </div>

        {/* Recent Projects */}
        <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-foreground">
              Recent Projects
            </h2>
            <Button variant="ghost" asChild>
              <Link
                to="/projects"
                className="text-primary hover:text-primary/80"
              >
                View All
              </Link>
            </Button>
          </div>

          {recentProjects.length === 0 ? (
            <div className="glass-card rounded-2xl p-12 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted mx-auto mb-4">
                <FileText className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                No projects yet
              </h3>
              <p className="text-muted-foreground mb-6">
                Create your first project to get started with AI predictions.
              </p>
              <Button variant="gradient" asChild>
                <Link to="/new-project">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Project
                </Link>
              </Button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {recentProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  className={`animate-fade-in stagger-${index + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
