// src/ai/flows/personalized-recommendations.ts
'use server';

/**
 * @fileOverview A personalized comic book recommendation AI agent.
 *
 * - getPersonalizedRecommendations - A function that generates personalized comic book recommendations.
 * - PersonalizedRecommendationsInput - The input type for the getPersonalizedRecommendations function.
 * - PersonalizedRecommendationsOutput - The return type for the getPersonalizedRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedRecommendationsInputSchema = z.object({
  viewingHistory: z
    .array(z.string())
    .describe('A list of comic book titles the user has viewed.'),
  preferences: z
    .string()
    .describe(
      'A description of the user\u0027s comic book preferences (e.g., genres, authors, themes).'
    ),
  numberOfRecommendations: z
    .number()
    .default(3)
    .describe('The number of comic book recommendations to generate.'),
});
export type PersonalizedRecommendationsInput = z.infer<
  typeof PersonalizedRecommendationsInputSchema
>;

const PersonalizedRecommendationsOutputSchema = z.object({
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
export type PersonalizedRecommendationsOutput = z.infer<
  typeof PersonalizedRecommendationsOutputSchema
>;

export async function getPersonalizedRecommendations(
  input: PersonalizedRecommendationsInput
): Promise<PersonalizedRecommendationsOutput> {
  return personalizedRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedRecommendationsPrompt',
  input: {schema: PersonalizedRecommendationsInputSchema},
  output: {schema: PersonalizedRecommendationsOutputSchema},
  prompt: `You are a comic book expert. Recommend {{numberOfRecommendations}} comic books to the user based on their viewing history and preferences.

Viewing History: {{viewingHistory}}
Preferences: {{preferences}}

Format your response as a JSON array of comic book objects, each containing the title, author, and a brief description. Adhere to the schema descriptions.
`,
});

const personalizedRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedRecommendationsFlow',
    inputSchema: PersonalizedRecommendationsInputSchema,
    outputSchema: PersonalizedRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
