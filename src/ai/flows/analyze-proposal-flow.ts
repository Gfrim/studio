
'use server';
/**
 * @fileOverview A proposal analysis AI agent.
 *
 * - analyzeProposal - A function that handles the proposal analysis process.
 */

import { ai } from '@/ai/genkit';
import { ProposalAnalysisInput, ProposalAnalysisInputSchema, ProposalAnalysisOutput, ProposalAnalysisOutputSchema } from '@/lib/types';

export async function analyzeProposal(input: ProposalAnalysisInput): Promise<ProposalAnalysisOutput> {
  try {
    const result = await analyzeProposalFlow(input);
    return result || getDefaultOutput();
  } catch (error) {
    console.error('Error in analyzeProposal flow:', error);
    return getDefaultOutput();
  }
}

const getDefaultOutput = (): ProposalAnalysisOutput => ({
  feedback: [],
  healthScore: {
    overall: 0,
    clarity: 0,
    milestones: 0,
    technicalCompleteness: 0,
    alignment: 0,
  },
});

const analysisPrompt = ai.definePrompt({
  name: 'analysisPrompt',
  input: { schema: ProposalAnalysisInputSchema },
  output: { schema: ProposalAnalysisOutputSchema },
  config: {
    temperature: 0.75,
  },
  prompt: `
    You are an expert evaluator for the DeepFunding platform. Your task is to analyze a proposal submitted by a user and provide a detailed, objective evaluation based on four core criteria: Clarity, Milestones, Technical Completeness, and Alignment with DeepFunding Guidelines.

    In addition to the structured scoring, you will ALSO provide a separate, general "AI Feedback" array. This feedback should identify specific strengths and weaknesses in the proposal text itself, offering actionable advice beyond the four main criteria. For example, you could suggest rephrasing a sentence for better impact or point out a contradiction between the problem statement and the solution.

    Here is the full proposal data in JSON format:
    \`\`\`json
    {{{json this}}}
    \`\`\`

    {{#if guidelines}}
    Here are the official DeepFunding guidelines. Your "Alignment" score and feedback MUST be based on how well the proposal adheres to these.
    <guidelines>
    {{guidelines}}
    </guidelines>
    {{else}}
    No specific DeepFunding guidelines were provided. Base your "Alignment" score on general best practices for funding proposals, such as originality and a clear connection to the SingularityNET ecosystem if mentioned.
    {{/if}}

    First, provide the structured evaluation. For each criterion, you must provide a numerical score from 1 to 100, where 1 represents the lowest quality and 100 represents the highest. After the score, include a concise, actionable summary of your reasoning.

    ### Evaluation Criteria Breakdown:

    **1. Clarity:**
    * **Objective:** Assess how well the proposal's core idea, problem statement, proposed solution, and value proposition are articulated. A high score reflects a proposal that is easy to understand, free of unnecessary jargon, and presents a compelling, well-defined case. A low score indicates ambiguity, a convoluted narrative, or a lack of focus.
    * **Score:** [Your Score for Clarity] / 100
    * **Feedback:** [Your brief explanation and actionable suggestions for improving clarity.]

    **2. Milestones:**
    * **Objective:** Evaluate the quality, realism, and specificity of the project's milestones and timeline. A high score is awarded to proposals with milestones that are SMART (Specific, Measurable, Achievable, Relevant, Time-bound), logically sequenced, and clearly tied to a realistic project timeline. A low score is given to proposals with vague, unrealistic, or un-measurable milestones.
    * **Score:** [Your Score for Milestones] / 100
    * **Feedback:** [Your brief explanation and suggestions for making milestones more specific and measurable.]

    **3. Technical Completeness:**
    * **Objective:** Analyze the depth and quality of the technical details provided. A high score is for proposals that clearly outline the technical solution, architecture, methodology, technology stack, and implementation plan in a way that demonstrates a sound and feasible approach. A low score indicates a lack of technical detail, a flawed or unproven technical strategy, or a disconnect between the proposed solution and the technical plan.
    * **Score:** [Your Score for Technical Completeness] / 100
    * **Feedback:** [Your brief explanation and suggestions for enriching the technical details.]

    **4. Alignment with DeepFunding Guidelines:**
    * **Objective:** Determine how well the proposal adheres to the core principles and requirements of the DeepFunding platform. This includes, but is not limited to, checks for originality, a clear connection to the SingularityNET ecosystem, and adherence to any stated formatting or scope requirements. A high score reflects strong alignment, while a low score indicates potential issues or a deviation from the stated guidelines.
    * **Score:** [Your Score for Alignment] / 100
    * **Feedback:** [Your brief explanation and suggestions for better aligning the proposal with DeepFunding's mission.]


    Second, provide the general "AI Feedback" as an array of feedback items (suggestions, warnings, positive remarks).
    For each feedback item, specify the type, category, a brief title, a clear message, and the relevant field if applicable.

    Finally, calculate the health scores and the overall score, which should be a weighted average of the other scores.

    Return the data ONLY in the specified JSON format.
  `,
});


const analyzeProposalFlow = ai.defineFlow(
  {
    name: 'analyzeProposalFlow',
    inputSchema: ProposalAnalysisInputSchema,
    outputSchema: ProposalAnalysisOutputSchema,
  },
  async (input) => {
    try {
      const { output } = await analysisPrompt(input);
      return output ?? getDefaultOutput();
    } catch (e) {
      console.error("Error calling analysis prompt", e);
      return getDefaultOutput();
    }
  }
);
