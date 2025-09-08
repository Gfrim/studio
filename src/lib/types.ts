
import { z } from "zod";

export const milestoneSchema = z.object({
  name: z.string().min(1, "Milestone name is required."),
  duration: z.string().min(1, "Milestone duration is required."),
  description: z.string().min(1, "Milestone description is required."),
  deliverables: z.string().min(1, "Milestone deliverables are required."),
  budget: z.number().min(0, "Budget must be a positive number.").or(z.literal(0)),
});
export type Milestone = z.infer<typeof milestoneSchema>;

export const proposalSchema = z.object({
  title: z.string().min(1, "Title is required."),
  teamName: z.string().min(1, "Team name is required."),
  summary: z.string().min(1, "Summary is required."),
  problem: z.string().min(1, "Problem statement is required."),
  solution: z.string().min(1, "Solution is required."),
  targetAudience: z.string().min(1, "Target audience is required."),
  impact: z.string().min(1, "Impact is required."),
  technicalDetails: z.string().min(1, "Technical details are required."),
  milestones: z.array(milestoneSchema).min(1, "At least one milestone is required."),
  teamExperience: z.string().min(1, "Team experience is required."),
  budget: z.number().min(0, "Budget must be a positive number.").or(z.literal(0)),
});

export type Proposal = z.infer<typeof proposalSchema>;

export const ProposalStepSchema = z.object({
  id: z.string(),
  name: z.string(),
  fields: z.array(z.string()),
});
export type ProposalStep = z.infer<typeof ProposalStepSchema>;


export const ProposalAnalysisInputSchema = proposalSchema.extend({
  guidelines: z.string().optional().describe("Optional guidelines for the funding round or challenge."),
}).partial();
export type ProposalAnalysisInput = z.infer<typeof ProposalAnalysisInputSchema>;


const FeedbackItemSchema = z.object({
  type: z.enum(['positive', 'suggestion', 'warning', 'error']).describe('The type of feedback.'),
  category: z.enum(['clarity', 'alignment', 'completeness', 'technical', 'team', 'milestones']).describe('The category of feedback.'),
  title: z.string().describe('A brief, descriptive title for the feedback item.'),
  message: z.string().describe('The detailed feedback message with actionable suggestions for the user.'),
  field: z.string().optional().describe('The specific form field this feedback relates to, if applicable.'),
});

const HealthScoreBreakdownSchema = z.object({
  overall: z.number().min(0).max(100).describe("The overall health score of the proposal, from 0 to 100."),
  clarity: z.number().min(0).max(100).describe('A score from 0 to 100 representing the clarity of the proposal.'),
  milestones: z.number().min(0).max(100).describe("A score from 0 to 100 for the project's milestones and timeline."),
  technicalCompleteness: z.number().min(0).max(100).describe('A score from 0 to 100 representing the technical soundness of the proposal.'),
  alignment: z.number().min(0).max(100).describe("A score from 0 to 100 representing the alignment with funding goals."),
});

export const ProposalAnalysisOutputSchema = z.object({
  feedback: z.array(FeedbackItemSchema).describe('An array of feedback items for the proposal.'),
  healthScore: HealthScoreBreakdownSchema.describe("A breakdown of the proposal's health score."),
});
export type ProposalAnalysisOutput = z.infer<typeof ProposalAnalysisOutputSchema>;


export interface Feedback {
  id: string;
  user: {
    name: string;
    avatarUrl: string;
  };
  comment: string;
  timestamp: string;
}

export interface HealthInsight {
  id: string;
  text: string;
  isPositive: boolean;
}

export interface HealthBreakdown {
  clarity: number;
  milestones: number;
  technicalCompleteness: number;
  alignment: number;
}

export type AIFeedback = {
  id: string;
  title: string;
  description: string;
  field?: string;
};
