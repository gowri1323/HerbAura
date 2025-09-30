import { config } from 'dotenv';
config();

import '@/ai/flows/generate-recipe-from-ingredients.ts';
import '@/ai/flows/get-daily-ayurvedic-tip.ts';
import '@/ai/flows/identify-food-suitability.ts';
import '@/ai/flows/suggest-alternative-foods.ts';