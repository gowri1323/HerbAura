'use server';
/**
 * @fileOverview A flow to generate a daily Ayurvedic tip for the user.
 *
 * - getDailyAyurvedicTip - A function that returns a daily Ayurvedic tip.
 * - DailyAyurvedicTipInput - The input type for the getDailyAyurvedicTip function.
 * - DailyAyurvedicTipOutput - The return type for the getDailyAyurvedicTip function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DailyAyurvedicTipInputSchema = z.object({
  userPrakriti: z
    .string()
    .describe("The user's Prakriti (Ayurvedic constitution)."),
  currentSeason: z
    .string()
    .describe('The current season (e.g., spring, summer, fall, winter).'),
});
export type DailyAyurvedicTipInput = z.infer<typeof DailyAyurvedicTipInputSchema>;

const DailyAyurvedicTipOutputSchema = z.object({
  tip: z.string().describe('A daily Ayurvedic tip personalized for the user.'),
});
export type DailyAyurvedicTipOutput = z.infer<typeof DailyAyurvedicTipOutputSchema>;

export async function getDailyAyurvedicTip(input: DailyAyurvedicTipInput): Promise<DailyAyurvedicTipOutput> {
  return getDailyAyurvedicTipFlow(input);
}

const prompt = ai.definePrompt({
  name: 'dailyAyurvedicTipPrompt',
  input: {schema: DailyAyurvedicTipInputSchema},
  output: {schema: DailyAyurvedicTipOutputSchema},
  prompt: `You are an Ayurvedic expert. Generate a daily Ayurvedic tip for the user based on their Prakriti and the current season.\n\nUser's Prakriti: {{{userPrakriti}}}\nCurrent Season: {{{currentSeason}}}\n\nTip:`,
});

const getDailyAyurvedicTipFlow = ai.defineFlow(
  {
    name: 'getDailyAyurvedicTipFlow',
    inputSchema: DailyAyurvedicTipInputSchema,
    outputSchema: DailyAyurvedicTipOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
