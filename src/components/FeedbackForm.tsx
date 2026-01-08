import { useState } from 'react';
import { Send, Sparkles, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useAppStore } from '@/lib/store';

interface FeedbackFormProps {
  projectId: string;
}

export function FeedbackForm({ projectId }: FeedbackFormProps) {
  const { addFeedback } = useAppStore();
  const [feedback, setFeedback] = useState({
    actualCost: 0,
    actualTimeline: '',
    issuesFaced: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Save feedback to Zustand store
    addFeedback(projectId, {
      actualCost: feedback.actualCost,
      actualDuration: feedback.actualTimeline,
      majorIssues: feedback.issuesFaced,
    });

    setIsSubmitted(true);

    toast({
      title: "Thank you for your feedback!",
      description: "Your input helps improve future predictions.",
    });
  };

  if (isSubmitted) {
    return (
      <div className="bg-success/10 rounded-2xl p-10 text-center border border-success/20">
        <div className="w-20 h-20 mx-auto mb-5 rounded-2xl bg-success/20 flex items-center justify-center">
          <Sparkles className="w-10 h-10 text-success" />
        </div>
        <h3 className="text-xl font-bold text-foreground mb-2">Feedback Submitted!</h3>
        <p className="text-muted-foreground">
          Thank you for helping us improve our predictions.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-semibold text-foreground mb-2.5">
            Actual Cost ($)
          </label>
          <Input
            type="number"
            placeholder="e.g., 50000"
            value={feedback.actualCost || ''}
            onChange={(e) => setFeedback({ ...feedback, actualCost: Number(e.target.value) })}
            className="bg-background h-12 text-base"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-foreground mb-2.5">
            Actual Timeline (weeks)
          </label>
          <Input
            type="text"
            placeholder="e.g., 12"
            value={feedback.actualTimeline}
            onChange={(e) => setFeedback({ ...feedback, actualTimeline: e.target.value })}
            className="bg-background h-12 text-base"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-foreground mb-2.5">
          Issues Faced
        </label>
        <Textarea
          placeholder="Describe any challenges or unexpected issues..."
          value={feedback.issuesFaced}
          onChange={(e) => setFeedback({ ...feedback, issuesFaced: e.target.value })}
          className="bg-background min-h-[120px] text-base"
        />
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 bg-muted/50 rounded-xl border border-border/30">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Info className="w-4 h-4" />
          <span>This feedback helps improve future predictions.</span>
        </div>
        <Button type="submit" variant="hero" size="lg" className="w-full sm:w-auto">
          <Send className="w-4 h-4 mr-2" />
          Submit Feedback
        </Button>
      </div>
    </form>
  );
}
