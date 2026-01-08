import { useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { 
  Shield, 
  AlertTriangle,
  IndianRupee,
  Clock,
  AlertCircle,
  ArrowLeft,
  ChevronDown
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { useAppStore } from '@/lib/store';
import { Navbar } from '@/components/layout/Navbar';
import { cn } from '@/lib/utils';

export default function RiskMitigation() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { getProjectById } = useAppStore();
  
  const project = getProjectById(projectId || '');

  useEffect(() => {
    if (!project || !project.prediction) {
      navigate('/dashboard');
    }
  }, [project, navigate]);

  if (!project || !project.prediction) return null;

  const { prediction } = project;

  const getSeverityConfig = (severity: string) => {
    switch (severity) {
      case 'high':
        return { 
          className: 'bg-destructive/10 text-destructive border-destructive/20', 
          iconClass: 'text-destructive',
          label: 'High Risk' 
        };
      case 'medium':
        return { 
          className: 'bg-warning/10 text-warning border-warning/20', 
          iconClass: 'text-warning',
          label: 'Medium Risk' 
        };
      default:
        return { 
          className: 'bg-success/10 text-success border-success/20', 
          iconClass: 'text-success',
          label: 'Low Risk' 
        };
    }
  };

  const getImpactColor = (impact: string) => {
    if (impact.includes('+')) return 'text-warning';
    if (impact.includes('-')) return 'text-success';
    return 'text-muted-foreground';
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <Button variant="ghost" size="sm" className="mb-4" asChild>
            <Link to={`/results/${project.id}`}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Results
            </Link>
          </Button>
          
          <div className="flex items-center gap-3 mb-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl gradient-warning shadow-md">
              <Shield className="h-6 w-6 text-warning-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">
                Risk Mitigation Strategies
              </h1>
              <p className="text-muted-foreground">
                {project.name}
              </p>
            </div>
          </div>
        </div>

        {/* Risk Cards */}
        <div className="space-y-6">
          <Accordion type="multiple" defaultValue={prediction.risks.map(r => r.id)} className="space-y-4">
            {prediction.risks.map((risk, index) => {
              const config = getSeverityConfig(risk.severity);
              
              return (
                <AccordionItem 
                  key={risk.id} 
                  value={risk.id}
                  className="glass-card rounded-2xl border-0 overflow-hidden animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <AccordionTrigger className="px-6 py-5 hover:no-underline hover:bg-muted/30 transition-colors">
                    <div className="flex items-start gap-4 text-left">
                      <div className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-lg shrink-0",
                        config.className
                      )}>
                        <AlertTriangle className={cn("h-5 w-5", config.iconClass)} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-foreground">{risk.title}</h3>
                          <span className={cn(
                            "text-xs font-medium px-2 py-0.5 rounded-full border",
                            config.className
                          )}>
                            {config.label}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">{risk.description}</p>
                      </div>
                    </div>
                  </AccordionTrigger>
                  
                  <AccordionContent className="px-6 pb-6">
                    <div className="pl-14">
                      <h4 className="font-medium text-foreground mb-4">Mitigation Strategies</h4>
                      
                      <div className="space-y-4">
                        {risk.mitigations.map((mitigation, mIndex) => (
                          <div 
                            key={mIndex}
                            className="p-4 rounded-xl bg-muted/50 border border-border/50"
                          >
                            <p className="font-medium text-foreground mb-3">
                              {mitigation.strategy}
                            </p>
                            
                            <div className="grid grid-cols-3 gap-4">
                              <div className="flex items-center gap-2">
                                <IndianRupee className="h-4 w-4 text-muted-foreground" />
                                <div>
                                  <p className="text-xs text-muted-foreground">Cost Impact</p>
                                  <p className={cn("text-sm font-medium", getImpactColor(mitigation.costImpact))}>
                                    {mitigation.costImpact}
                                  </p>
                                </div>
                              </div>
                              
                              <div className="flex items-center gap-2">
                                <Clock className="h-4 w-4 text-muted-foreground" />
                                <div>
                                  <p className="text-xs text-muted-foreground">Time Impact</p>
                                  <p className={cn("text-sm font-medium", getImpactColor(mitigation.timeImpact))}>
                                    {mitigation.timeImpact}
                                  </p>
                                </div>
                              </div>
                              
                              <div className="flex items-center gap-2">
                                <AlertCircle className="h-4 w-4 text-muted-foreground" />
                                <div>
                                  <p className="text-xs text-muted-foreground">Quality Risk</p>
                                  <p className={cn("text-sm font-medium", 
                                    mitigation.qualityRisk === 'None' ? 'text-success' : 
                                    mitigation.qualityRisk === 'Low' ? 'text-muted-foreground' : 'text-warning'
                                  )}>
                                    {mitigation.qualityRisk}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </div>

        {/* Summary */}
        <div className="glass-card rounded-2xl p-6 mt-8 animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 shrink-0">
              <Shield className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-1">Risk Management Summary</h3>
              <p className="text-sm text-muted-foreground">
                Implementing all mitigation strategies would add approximately 20-30% to the project cost 
                but could reduce timeline risk by 2-4 weeks and significantly improve delivery confidence.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
