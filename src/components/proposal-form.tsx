
"use client";

import { useState } from "react";
import { useForm, useFieldArray, type FieldName } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PartyPopper, ChevronLeft, ChevronRight, Eraser, Bot, PlusCircle, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { proposalSchema, type Proposal, ProposalStep } from "@/lib/types";
import { cn } from "@/lib/utils";
import { GuidelinesDialog } from "@/components/guidelines-dialog";

const emptyProposal: Proposal = {
  title: "",
  teamName: "",
  summary: "",
  problem: "",
  solution: "",
  targetAudience: "",
  impact: "",
  technicalDetails: "",
  milestones: [{ name: "Initial Scaffolding", duration: "1 Week", description: "Setup project structure", deliverables: "GitHub repo", budget: 0 }],
  teamExperience: "",
  budget: 0,
};

const proposalSteps: ProposalStep[] = [
  { id: 'overview', name: 'Project Overview', fields: ['title', 'teamName', 'summary'] },
  { id: 'problemSolution', name: 'Problem & Solution', fields: ['problem', 'solution'] },
  { id: 'impact', name: 'Impact & Audience', fields: ['targetAudience', 'impact'] },
  { id: 'technical', name: 'Technical Details', fields: ['technicalDetails'] },
  { id: 'team', name: 'Team Experience', fields: ['teamExperience'] },
  { id: 'milestones', name: 'Milestones', fields: ['milestones'] },
  { id: 'funding', name: 'Budget', fields: ['budget'] },
  { id: 'review', name: 'Review & Analyze', fields: [] },
];

const allFields = proposalSteps.flatMap(s => s.fields).filter(f => f) as FieldName<Proposal>[];

type ProposalFormProps = {
  onAnalyze: (data: Proposal) => Promise<void>;
  isAnalyzing: boolean;
  guidelines: string;
  onGuidelinesChange: (guidelines: string) => void;
};

export function ProposalForm({ onAnalyze, isAnalyzing, guidelines, onGuidelinesChange }: ProposalFormProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const form = useForm<Proposal>({
    resolver: zodResolver(proposalSchema),
    defaultValues: emptyProposal,
    mode: "onBlur",
  });
  
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "milestones"
  });

  const handleClear = () => {
    form.reset(emptyProposal);
    setCurrentStep(0);
  };
  
  const handleAnalysis = async () => {
    const isValid = await form.trigger(allFields);
    if (!isValid) {
      // Find the first step with an error and navigate to it
      for (let i = 0; i < proposalSteps.length; i++) {
        const step = proposalSteps[i];
        const hasError = step.fields.some(field => form.formState.errors[field as keyof Proposal]);
        if (hasError) {
          setCurrentStep(i);
          break;
        }
      }
      return;
    }
    onAnalyze(form.getValues());
  };

  const handleNext = async () => {
    const fieldsToValidate = proposalSteps[currentStep].fields;
    const isValid = await form.trigger(fieldsToValidate as FieldName<Proposal>[]);

    if (isValid && currentStep < proposalSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };
  
  const renderStep = () => {
    const stepId = proposalSteps[currentStep].id;
    switch (stepId) {
      case 'overview':
        return (
          <div key={stepId} className="space-y-4">
            <FormField name="title" control={form.control} render={({ field }) => (
              <FormItem>
                <FormLabel>Proposal Title</FormLabel>
                <FormControl><Input {...field} placeholder="My Awesome Project" /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField name="teamName" control={form.control} render={({ field }) => (
              <FormItem>
                <FormLabel>Team Name</FormLabel>
                <FormControl><Input {...field} placeholder="The A-Team" /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField name="summary" control={form.control} render={({ field }) => (
              <FormItem>
                <FormLabel>Summary / Abstract</FormLabel>
                <FormControl><Textarea {...field} rows={5} placeholder="A brief, high-level overview of your project." /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
          </div>
        );
      case 'problemSolution':
        return (
          <div key={stepId} className="space-y-6">
            <FormField name="problem" control={form.control} render={({ field }) => (
              <FormItem>
                <FormLabel>Problem Statement</FormLabel>
                <FormControl><Textarea {...field} rows={6} placeholder="What specific problem does your project address?" /></FormControl>
                <FormDescription>Clearly define the pain point you are solving for your target audience.</FormDescription>
                <FormMessage />
              </FormItem>
            )} />
            <FormField name="solution" control={form.control} render={({ field }) => (
              <FormItem>
                <FormLabel>Proposed Solution</FormLabel>
                <FormControl><Textarea {...field} rows={6} placeholder="How will your project solve this problem?" /></FormControl>
                <FormDescription>Describe your solution in detail, including key features and technology.</FormDescription>
                <FormMessage />
              </FormItem>
            )} />
          </div>
        );
      case 'impact':
        return (
          <div key={stepId} className="space-y-6">
            <FormField name="targetAudience" control={form.control} render={({ field }) => (
              <FormItem>
                <FormLabel>Target Audience</FormLabel>
                <FormControl><Textarea {...field} rows={6} placeholder="Who are the primary users or beneficiaries of your project?" /></FormControl>
                <FormDescription>Be specific about the user personas or groups you are targeting.</FormDescription>
                <FormMessage />
              </FormItem>
            )} />
            <FormField name="impact" control={form.control} render={({ field }) => (
              <FormItem>
                <FormLabel>Impact</FormLabel>
                <FormControl><Textarea {...field} rows={6} placeholder="What is the potential long-term impact of your project on the ecosystem?" /></FormControl>
                <FormDescription>Describe how your project contributes to the broader goals of the community or platform.</FormDescription>
                <FormMessage />
              </FormItem>
            )} />
          </div>
        );
      case 'technical':
        return (
          <div key={stepId} className="space-y-6">
            <FormField name="technicalDetails" control={form.control} render={({ field }) => (
              <FormItem>
                <FormLabel>Technical Implementation Details</FormLabel>
                <FormControl><Textarea {...field} rows={12} placeholder="Describe the architecture, technologies, and implementation plan." /></FormControl>
                <FormDescription>Provide enough detail for a technical reviewer to assess feasibility. This section is used for the "Technical Completeness" score.</FormDescription>
                <FormMessage />
              </FormItem>
            )} />
          </div>
        );
      case 'team':
        return (
          <div key={stepId}>
            <FormField name="teamExperience" control={form.control} render={({ field }) => (
              <FormItem>
                <FormLabel>Team Experience & Bio</FormLabel>
                <FormControl><Textarea {...field} rows={10} placeholder="Describe your team's background, relevant skills, and past accomplishments." /></FormControl>
                <FormDescription>Why is your team the best to tackle this project? Link to portfolios or GitHub profiles if relevant.</FormDescription>
                <FormMessage />
              </FormItem>
            )} />
          </div>
        );
      case 'milestones':
         return (
            <div key={stepId} className="space-y-4">
                <div>
                    <FormLabel>Project Milestones</FormLabel>
                    <FormDescription>
                        Define specific, measurable, achievable, relevant, and time-bound (SMART) milestones.
                    </FormDescription>
                </div>
                 {fields.map((field, index) => (
                    <div key={field.id} className="flex items-start gap-2 p-4 rounded-md border">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
                            <FormField
                                control={form.control}
                                name={`milestones.${index}.name`}
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Milestone {index + 1} Name</FormLabel>
                                        <FormControl>
                                            <Input {...field} placeholder="e.g., Launch MVP" />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                             <FormField
                                control={form.control}
                                name={`milestones.${index}.duration`}
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Estimated Duration</FormLabel>
                                        <FormControl>
                                            <Input {...field} placeholder="e.g., 3 Weeks" />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name={`milestones.${index}.description`}
                                render={({ field }) => (
                                    <FormItem className="md:col-span-2">
                                        <FormLabel>Description</FormLabel>
                                        <FormControl>
                                            <Textarea {...field} placeholder="Describe what this milestone entails." />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name={`milestones.${index}.deliverables`}
                                render={({ field }) => (
                                    <FormItem className="md:col-span-2">
                                        <FormLabel>Deliverables</FormLabel>
                                        <FormControl>
                                            <Textarea {...field} placeholder="List the specific outputs for this milestone." />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name={`milestones.${index}.budget`}
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Budget (USD)</FormLabel>
                                        <FormControl>
                                            <Input type="number" {...field} onChange={e => field.onChange(parseInt(e.target.value, 10) || 0)} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                        <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)} className="shrink-0">
                            <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                    </div>
                ))}
                 <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="mt-2"
                    onClick={() => append({ name: '', duration: '', description: '', deliverables: '', budget: 0 })}
                >
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add Milestone
                </Button>
                 <FormField
                    name="milestones"
                    render={() => (
                        <FormItem>
                           <FormMessage className="mt-2" />
                        </FormItem>
                    )}
                 />
            </div>
        );
      case 'funding':
        return (
          <div key={stepId} className="space-y-4">
            <FormField name="budget" control={form.control} render={({ field }) => (
              <FormItem>
                <FormLabel>Total Requested Budget (USD)</FormLabel>
                <FormControl><Input type="number" {...field} onChange={e => field.onChange(parseInt(e.target.value, 10) || 0)} /></FormControl>
                <FormDescription>This should be the sum of all your milestone budgets.</FormDescription>
                <FormMessage />
              </FormItem>
            )} />
          </div>
        );
      case 'review':
        const formData = form.getValues();
        return (
          <div key={stepId} className="space-y-6 text-center">
            <div className="flex flex-col items-center gap-4">
                <PartyPopper className="h-16 w-16 text-accent" />
                <h3 className="text-2xl font-bold">Ready for Feedback?</h3>
                <p className="text-muted-foreground max-w-md mx-auto">
                    You've reached the final step. Click the button below to submit your entire proposal for a comprehensive AI evaluation based on DeepFunding's criteria.
                </p>
                <Button type="button" size="lg" onClick={handleAnalysis} disabled={isAnalyzing}>
                    <Bot className={cn("mr-2 h-5 w-5", isAnalyzing && "animate-spin")} />
                    {isAnalyzing ? "Analyzing Proposal..." : "Analyze Proposal"}
                </Button>
            </div>
            <div className="space-y-4 rounded-lg border bg-card text-card-foreground shadow-sm p-4 max-h-96 overflow-y-auto text-left">
                {Object.entries(formData).map(([key, value]) => {
                  if (key === 'milestones') {
                    return (
                       <div key={key}>
                        <h4 className="font-semibold text-sm capitalize">{key.replace(/([A-Z])/g, ' $1')}</h4>
                        <div className="text-sm text-muted-foreground p-2 bg-muted rounded-md mt-1 break-words whitespace-pre-wrap">
                          {(value as Proposal['milestones']).map((m, i) => (
                            <div key={i} className="border-b last:border-b-0 py-2">
                              <p><strong>Name:</strong> {m.name} ({m.duration})</p>
                              <p><strong>Description:</strong> {m.description}</p>
                              <p><strong>Deliverables:</strong> {m.deliverables}</p>
                              <p><strong>Budget:</strong> ${m.budget.toLocaleString()}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )
                  }
                  return (
                    <div key={key}>
                        <h4 className="font-semibold text-sm capitalize">{key.replace(/([A-Z])/g, ' $1')}</h4>
                        <p className="text-sm text-muted-foreground p-2 bg-muted rounded-md mt-1 break-words whitespace-pre-wrap">{String(value) || "Not provided"}</p>
                    </div>
                )})}
            </div>
          </div>
        )
      default:
        return null;
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
          <div className="flex-1">
            <CardTitle>Create a New Proposal</CardTitle>
            <CardDescription>Fill out the form step-by-step to get AI feedback.</CardDescription>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <GuidelinesDialog value={guidelines} onSave={onGuidelinesChange} />
            <Button type="button" variant="outline" size="sm" onClick={handleClear} disabled={isAnalyzing}>
                <Eraser className="mr-2 h-4 w-4" />
                Clear Form
            </Button>
          </div>
        </div>
         <div className="mt-4 overflow-x-auto pb-4">
            <div className="flex items-start justify-between min-w-[500px]">
                {proposalSteps.map((step, index) => (
                    <div key={step.id} className="flex items-center w-full">
                        <div className="flex flex-col items-center w-24 text-center">
                            <div className={cn(
                                "w-8 h-8 rounded-full flex items-center justify-center border-2 shrink-0",
                                index === currentStep ? "bg-primary border-primary text-primary-foreground" : "bg-muted border-border",
                                index < currentStep && "bg-accent border-accent text-accent-foreground"
                            )}>
                                {index + 1}
                            </div>
                            <p className={cn(
                                "text-xs mt-1 max-w-full break-words",
                                index === currentStep ? "text-primary font-semibold" : "text-muted-foreground"
                            )}>{step.name}</p>
                        </div>
                        {index < proposalSteps.length - 1 && (
                             <div className={cn("flex-auto border-t-2", index < currentStep ? "border-accent" : "border-border")} />
                        )}
                    </div>
                ))}
            </div>
        </div>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
            <div className="min-h-[350px]">
              {renderStep()}
            </div>
          </form>
        </Form>
      </CardContent>
      <CardFooter className="flex justify-between pt-4 border-t border-border gap-2">
            <div>
                 {currentStep > 0 && currentStep < proposalSteps.length -1 && (
                    <Button type="button" variant="outline" onClick={handleBack} disabled={isAnalyzing}>
                        <ChevronLeft className="mr-2 h-4 w-4" />
                        Back
                    </Button>
                )}
            </div>
            <div>
                {currentStep < proposalSteps.length - 1 && (
                    <Button type="button" onClick={handleNext} disabled={isAnalyzing}>
                        Next
                        <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                )}
            </div>
      </CardFooter>
    </Card>
  );
}
