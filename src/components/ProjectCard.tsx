import { Link } from 'react-router-dom';
import { 
  Clock, 
  IndianRupee, 
  AlertTriangle,
  CheckCircle2,
  Loader2,
  FileText,
  ArrowRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Project } from '@/lib/store';

interface ProjectCardProps {
  project: Project;
  className?: string;
  style?: React.CSSProperties;
}

const statusConfig = {
  'planned': {
    label: 'Planned',
    icon: Clock,
    className: 'bg-muted text-muted-foreground',
  },
  'in-progress': {
    label: 'In Progress',
    icon: Loader2,
    className: 'bg-warning/10 text-warning',
  },
  'completed': {
    label: 'Completed',
    icon: CheckCircle2,
    className: 'bg-success/10 text-success',
  },
};

export function ProjectCard({ project, className, style }: ProjectCardProps) {
  const status = statusConfig[project.status];
  const StatusIcon = status.icon;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <Link
      to={`/project/${project.id}`}
      style={style}
      className={cn(
        "glass-card rounded-xl p-5 block group hover:shadow-lg transition-all duration-300",
        className
      )}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <FileText className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
              {project.name}
            </h3>
            <p className="text-sm text-muted-foreground">{project.type}</p>
          </div>
        </div>
        <div className={cn(
          "flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium",
          status.className
        )}>
          <StatusIcon className={cn("h-3 w-3", project.status === 'in-progress' && "animate-spin")} />
          {status.label}
        </div>
      </div>

      {project.prediction && (
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="flex items-center gap-2 p-2.5 rounded-lg bg-muted/50">
            <IndianRupee className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Est. Cost</p>
              <p className="text-sm font-semibold text-foreground">
                {formatCurrency(project.prediction.estimatedCostMin)} - {formatCurrency(project.prediction.estimatedCostMax)}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 p-2.5 rounded-lg bg-muted/50">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Timeline</p>
              <p className="text-sm font-semibold text-foreground">
                {project.prediction.estimatedTimeline}
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between pt-3 border-t border-border/50">
        {project.prediction && (
          <div className="flex items-center gap-1.5 text-sm">
            <AlertTriangle className="h-4 w-4 text-warning" />
            <span className="text-muted-foreground">
              {project.prediction.risks.length} risk{project.prediction.risks.length !== 1 ? 's' : ''} identified
            </span>
          </div>
        )}
        <div className="flex items-center gap-1 text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity ml-auto">
          View Details
          <ArrowRight className="h-4 w-4" />
        </div>
      </div>
    </Link>
  );
}
