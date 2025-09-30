"use server";

import {
  getDailyAyurvedicTip as getDailyAyurvedicTipFlow,
  type DailyAyurvedicTipInput,
  type DailyAyurvedicTipOutput,
} from "@/ai/flows/get-daily-ayurvedic-tip";

export async function getDailyAyurvedicTip(
  input: DailyAyurvedicTipInput
): Promise<DailyAyurvedicTipOutput> {
  const result = await getDailyAyurvedicTipFlow(input);
  return result;
}
