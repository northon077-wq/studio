// src/ai/flows/personalized-comic-recommendations.ts
'use server';

/**
 * @fileOverview A personalized comic book recommendation AI agent.
 * 
 * - getPersonalizedComicRecommendations - A function that generates personalized comic book recommendations.
 * - PersonalizedComicRecommendationsInput - The input type for the getPersonalizedComicRecommendations function.
 * - PersonalizedComicRecommendationsOutput - The return type for the getPersonalizedComicRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedComicRecommendationsInputSchema = z.object({
  viewingHistory: z
    .array(z.string())
    .describe('A list of comic book titles the user has viewed.'),
  preferences: z
    .string()
    .describe(
      'A description of the user\'s comic book preferences (e.g., genres, authors, themes).'
    ),
  numberOfRecommendations: z
    .number()
    .default(3)
    .describe('The number of comic book recommendations to generate.'),
});
export type PersonalizedComicRecommendationsInput = z.infer<
  typeof PersonalizedComicRecommendationsInputSchema
>;

const PersonalizedComicRecommendationsOutputSchema = z.object({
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
export type PersonalizedComicRecommendationsOutput = z.infer<
  typeof PersonalizedComicRecommendationsOutputSchema
>;

export async function getPersonalizedComicRecommendations(
  input: PersonalizedComicRecommendationsInput
): Promise<PersonalizedComicRecommendationsOutput> {
  return personalizedComicRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedComicRecommendationsPrompt',
  input: {schema: PersonalizedComicRecommendationsInputSchema},
  output: {schema: PersonalizedComicRecommendationsOutputSchema},
  prompt: `You are a comic book expert. Recommend {{numberOfRecommendations}} comic books to the user based on their viewing history and preferences.

Viewing History: {{viewingHistory}}
Preferences: {{preferences}}

Format your response as a JSON array of comic book objects, each containing the title, author, and a brief description. Adhere to the schema descriptions.
`,
});

const personalizedComicRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedComicRecommendationsFlow',
    inputSchema: PersonalizedComicRecommendationsInputSchema,
    outputSchema: PersonalizedComicRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
