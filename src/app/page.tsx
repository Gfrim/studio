
"use client";

import { useState, useCallback } from "react";
import { Header } from "@/components/header";
import { ProposalForm } from "@/components/proposal-form";
import { HealthScore } from "@/components/health-score";
import { AIFeedbackPanel } from "@/components/ai-feedback-panel";
import type { AIFeedback, HealthBreakdown, Proposal, ProposalAnalysisOutput } from "@/lib/types";
import { analyzeProposal } from "@/ai/flows/analyze-proposal-flow";
import { useToast } from "@/hooks/use-toast";

const initialBreakdown: HealthBreakdown = {
    clarity: 0,
    milestones: 0,
    technicalCompleteness: 0,
    alignment: 0,
};

const initialAIFeedback: AIFeedback[] = [
    { id: 'start', title: 'Ready to Begin?', description: "Fill out your proposal from start to finish. When you reach the final 'Review' step, you'll be able to trigger a deep AI analysis of your entire document." },
];

export default function Home() {
  const [score, setScore] = useState(0);
  const [breakdown, setBreakdown] = useState<HealthBreakdown>(initialBreakdown);
  const [aiFeedback, setAIFeedback] = useState<AIFeedback[]>(initialAIFeedback);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [guidelines, setGuidelines] = useState("");
  const { toast } = useToast();

  const handleAnalysis = useCallback(async (proposal: Proposal) => {
    setIsAnalyzing(true);
    setAIFeedback([]);
    setScore(0);
    setBreakdown(initialBreakdown);

    try {
      const result: ProposalAnalysisOutput = await analyzeProposal({ ...proposal, guidelines });

      if (result && result.healthScore) {
          setScore(result.healthScore.overall);
          setBreakdown({
              clarity: result.healthScore.clarity,
              milestones: result.healthScore.milestones,
              technicalCompleteness: result.healthScore.technicalCompleteness,
              alignment: result.healthScore.alignment,
          });
      }

      if (result && result.feedback) {
        if (result.feedback.length > 0) {
           const formattedFeedback: AIFeedback[] = result.feedback.map((f, i) => ({
                id: `${f.category}-${i}`,
                title: f.title,
                description: f.message,
                field: f.field,
           }));
           setAIFeedback(formattedFeedback);
        } else {
            setAIFeedback([{ id: 'no-feedback', title: 'Looking Good!', description: "The AI didn't find any specific issues on this step. Continue to the next one!" }]);
        }
      }

    } catch (error) {
      console.error("Analysis failed:", error);
      toast({
        variant: "destructive",
        title: "Analysis Unavailable",
        description: "An unexpected error occurred while analyzing the proposal. Please try again.",
      });
      setAIFeedback(initialAIFeedback);
      setScore(0);
      setBreakdown(initialBreakdown);
    } finally {
      setIsAnalyzing(false);
    }
  }, [guidelines, toast]);

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1 container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2">
            <ProposalForm 
              onAnalyze={handleAnalysis} 
              isAnalyzing={isAnalyzing} 
              guidelines={guidelines}
              onGuidelinesChange={setGuidelines}
            />
          </div>
          <div className="space-y-8 lg:sticky lg:top-24">
            <HealthScore score={score} breakdown={breakdown} isLoading={isAnalyzing} />
            <AIFeedbackPanel feedback={aiFeedback} isLoading={isAnalyzing} />
          </div>
        </div>
      </main>
    </div>
  );
}
