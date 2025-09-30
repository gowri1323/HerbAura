"use server";

import {
  generateRecipeFromIngredients,
  type GenerateRecipeFromIngredientsInput,
  type GenerateRecipeFromIngredientsOutput,
} from "@/ai/flows/generate-recipe-from-ingredients";

export async function getRecipe(
  input: GenerateRecipeFromIngredientsInput
): Promise<GenerateRecipeFromIngredientsOutput> {
  const result = await generateRecipeFromIngredients(input);
  return result;
}
