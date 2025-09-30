'use server';
/**
 * @fileOverview AI agent that generates Ayurvedic recipes from a list of ingredients.
 *
 * - generateRecipeFromIngredients - A function that generates a recipe based on the given ingredients.
 * - GenerateRecipeFromIngredientsInput - The input type for the generateRecipeFromIngredients function.
 * - GenerateRecipeFromIngredientsOutput - The return type for the generateRecipeFromIngredients function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRecipeFromIngredientsInputSchema = z.object({
  ingredients: z
    .string()
    .describe('A comma-separated list of ingredients to include in the recipe.'),
});
export type GenerateRecipeFromIngredientsInput = z.infer<
  typeof GenerateRecipeFromIngredientsInputSchema
>;

const GenerateRecipeFromIngredientsOutputSchema = z.object({
  recipeName: z.string().describe('The name of the generated recipe.'),
  ingredients: z
    .string()
    .describe('The ingredients required for the recipe, with quantities.'),
  instructions: z.string().describe('Step-by-step instructions to prepare the recipe.'),
  ayurvedaSuitabilityScore: z
    .number()
    .describe(
      'A score indicating how well the recipe aligns with Ayurvedic principles (0-100).' /* removed validation */
    ),
  nutrientBreakdown: z
    .string()
    .describe('A breakdown of the nutritional content of the recipe.'),
  substitutionSuggestions: z
    .string()
    .describe(
      'Suggestions for ingredient substitutions to better align with Ayurvedic principles or dietary restrictions.'
    ),
});
export type GenerateRecipeFromIngredientsOutput = z.infer<
  typeof GenerateRecipeFromIngredientsOutputSchema
>;

export async function generateRecipeFromIngredients(
  input: GenerateRecipeFromIngredientsInput
): Promise<GenerateRecipeFromIngredientsOutput> {
  return generateRecipeFromIngredientsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRecipeFromIngredientsPrompt',
  input: {schema: GenerateRecipeFromIngredientsInputSchema},
  output: {schema: GenerateRecipeFromIngredientsOutputSchema},
  prompt: `You are an Ayurvedic chef who specializes in creating recipes based on the provided ingredients.

  Based on the provided ingredients, generate a unique and tasty Ayurvedic recipe. Provide the recipe name, list of ingredients with quantities, step-by-step cooking instructions, an Ayurveda suitability score (0-100), a nutrient breakdown, and suggestions for ingredient substitutions.

  Ingredients: {{{ingredients}}}

  Format your output as a JSON object that satisfies the following schema:
  ${JSON.stringify(
    GenerateRecipeFromIngredientsOutputSchema.describe(
      'The schema for the recipe output.'
    )
  )}
  `,
});

const generateRecipeFromIngredientsFlow = ai.defineFlow(
  {
    name: 'generateRecipeFromIngredientsFlow',
    inputSchema: GenerateRecipeFromIngredientsInputSchema,
    outputSchema: GenerateRecipeFromIngredientsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
