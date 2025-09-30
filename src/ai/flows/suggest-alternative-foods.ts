'use server';

/**
 * @fileOverview Provides alternative food suggestions based on dietary restrictions and seasonal availability.
 *
 * - suggestAlternativeFoods - A function to suggest alternative foods.
 * - SuggestAlternativeFoodsInput - The input type for the suggestAlternativeFoods function.
 * - SuggestAlternativeFoodsOutput - The return type for the suggestAlternativeFoods function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestAlternativeFoodsInputSchema = z.object({
  foodItem: z.string().describe('The food item to find an alternative for.'),
  dietaryRestrictions: z
    .string()
    .describe(
      'A comma-separated list of dietary restrictions, such as vegetarian, vegan, gluten-free, etc.'
    ),
  seasonalAvailability: z
    .string()
    .describe(
      'The current season or month to consider seasonal availability, e.g., Summer or July.'
    ),
});
export type SuggestAlternativeFoodsInput = z.infer<
  typeof SuggestAlternativeFoodsInputSchema
>;

const SuggestAlternativeFoodsOutputSchema = z.object({
  alternativeFoods: z
    .string()
    .describe(
      'A comma-separated list of suggested alternative foods, considering dietary restrictions and seasonal availability.'
    ),
  reasoning: z
    .string()
    .describe(
      'A brief explanation of why these alternatives are suitable, considering the input parameters.'
    ),
});
export type SuggestAlternativeFoodsOutput = z.infer<
  typeof SuggestAlternativeFoodsOutputSchema
>;

export async function suggestAlternativeFoods(
  input: SuggestAlternativeFoodsInput
): Promise<SuggestAlternativeFoodsOutput> {
  return suggestAlternativeFoodsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestAlternativeFoodsPrompt',
  input: {schema: SuggestAlternativeFoodsInputSchema},
  output: {schema: SuggestAlternativeFoodsOutputSchema},
  prompt: `You are a helpful assistant that suggests alternative foods based on dietary restrictions and seasonal availability.

  The user is looking for an alternative to {{foodItem}}. The user has the following dietary restrictions: {{dietaryRestrictions}}. The current season is {{seasonalAvailability}}.

  Suggest alternative foods that are suitable for the user, and provide a brief explanation of why these alternatives are suitable.
  Format the alternatives as a comma-separated list.
`,
});

const suggestAlternativeFoodsFlow = ai.defineFlow(
  {
    name: 'suggestAlternativeFoodsFlow',
    inputSchema: SuggestAlternativeFoodsInputSchema,
    outputSchema: SuggestAlternativeFoodsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
