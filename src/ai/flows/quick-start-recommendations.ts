// src/ai/flows/quick-start-recommendations.ts
'use server';

/**
 * @fileOverview A quick-start comic book recommendation AI agent for new users.
 *
 * - getQuickStartRecommendations - A function that generates comic book recommendations based on user prompt.
 * - QuickStartRecommendationsInput - The input type for the getQuickStartRecommendations function.
 * - QuickStartRecommendationsOutput - The return type for the getQuickStartRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const QuickStartRecommendationsInputSchema = z.object({
  prompt: z
    .string()
    .describe(
      'A description of the types of comics the user enjoys (e.g., \'dark fantasy manga with strong female leads\').'
    ),
  numberOfRecommendations: z
    .number()
    .default(3)
    .describe('The number of comic book recommendations to generate.'),
});
export type QuickStartRecommendationsInput = z.infer<
  typeof QuickStartRecommendationsInputSchema
>;

const QuickStartRecommendationsOutputSchema = z.object({
  recommendations: z.array(
    z.object({
      title: z.string().describe('The title of the recommended comic book.'),
      author: z.string().describe('The author of the recommended comic book.'),
      description: z
        .string()
        .describe('A brief description of the recommended comic book.'),
    })
  ),
});
export type QuickStartRecommendationsOutput = z.infer<
  typeof QuickStartRecommendationsOutputSchema
>;

export async function getQuickStartRecommendations(
  input: QuickStartRecommendationsInput
): Promise<QuickStartRecommendationsOutput> {
  return quickStartRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'quickStartRecommendationsPrompt',
  input: {schema: QuickStartRecommendationsInputSchema},
  output: {schema: QuickStartRecommendationsOutputSchema},
  prompt: `You are a comic book expert. Recommend {{numberOfRecommendations}} comic books to the user based on their prompt describing what they like.\n\nPrompt: {{prompt}}\n\nFormat your response as a JSON array of comic book objects, each containing the title, author, and a brief description. Adhere to the schema descriptions.\n`,
});

const quickStartRecommendationsFlow = ai.defineFlow(
  {
    name: 'quickStartRecommendationsFlow',
    inputSchema: QuickStartRecommendationsInputSchema,
    outputSchema: QuickStartRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
