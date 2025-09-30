"use server";

import {
  identifyFoodSuitability as identifyFoodSuitabilityFlow,
  type IdentifyFoodSuitabilityInput,
  type IdentifyFoodSuitabilityOutput,
} from "@/ai/flows/identify-food-suitability";

export async function identifyFoodSuitability(
  input: IdentifyFoodSuitabilityInput
): Promise<IdentifyFoodSuitabilityOutput> {
  const result = await identifyFoodSuitabilityFlow(input);
  return result;
}
