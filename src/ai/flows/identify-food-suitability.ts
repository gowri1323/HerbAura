// src/ai/flows/identify-food-suitability.ts
'use server';

/**
 * @fileOverview This file defines a Genkit flow for identifying food suitability based on voice queries, providing Ayurvedic context.
 *
 * - identifyFoodSuitability - A function that accepts a voice query about food suitability and returns an AI-generated response.
 * - IdentifyFoodSuitabilityInput - The input type for the identifyFoodSuitability function.
 * - IdentifyFoodSuitabilityOutput - The return type for the identifyFoodSuitability function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IdentifyFoodSuitabilityInputSchema = z.object({
  voiceQuery: z.string().describe('A voice query about the suitability of a food item, e.g., \"Can I eat mango today?\"'),
});
export type IdentifyFoodSuitabilityInput = z.infer<typeof IdentifyFoodSuitabilityInputSchema>;

const IdentifyFoodSuitabilityOutputSchema = z.object({
  response: z.string().describe('The AI-generated response providing Ayurvedic context on the food suitability.'),
});
export type IdentifyFoodSuitabilityOutput = z.infer<typeof IdentifyFoodSuitabilityOutputSchema>;

export async function identifyFoodSuitability(input: IdentifyFoodSuitabilityInput): Promise<IdentifyFoodSuitabilityOutput> {
  return identifyFoodSuitabilityFlow(input);
}

const prompt = ai.definePrompt({
  name: 'identifyFoodSuitabilityPrompt',
  input: {schema: IdentifyFoodSuitabilityInputSchema},
  output: {schema: IdentifyFoodSuitabilityOutputSchema},
  prompt: `You are an Ayurvedic expert. A user has asked the following question about food suitability:
  
  {{voiceQuery}}
  
  Provide a response with Ayurvedic context.  Explain the suitability of the food for different doshas (Vata, Pitta, Kapha) if applicable.
  Be specific in your recommendation.
  Do not ask any clarifying questions.  Just answer the question to the best of your ability given your Ayurvedic expertise.
  `,
});

const identifyFoodSuitabilityFlow = ai.defineFlow(
  {
    name: 'identifyFoodSuitabilityFlow',
    inputSchema: IdentifyFoodSuitabilityInputSchema,
    outputSchema: IdentifyFoodSuitabilityOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
