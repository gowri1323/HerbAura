"use server";

import {
  suggestAlternativeFoods as suggestAlternativeFoodsFlow,
  type SuggestAlternativeFoodsInput,
  type SuggestAlternativeFoodsOutput,
} from "@/ai/flows/suggest-alternative-foods";

export async function suggestAlternativeFoods(
  input: SuggestAlternativeFoodsInput
): Promise<SuggestAlternativeFoodsOutput> {
  const result = await suggestAlternativeFoodsFlow(input);
  return result;
}
