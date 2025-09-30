"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Loader2, Sparkles, Star, ClipboardList } from "lucide-react";
import { getRecipe } from "./actions";
import type { GenerateRecipeFromIngredientsOutput } from "@/ai/flows/generate-recipe-from-ingredients";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from "@/components/ui/chart";
import { Bar, BarChart, XAxis, YAxis } from "recharts";

const formSchema = z.object({
  ingredients: z
    .string()
    .min(3, "Please enter at least one ingredient.")
    .max(300, "Ingredient list is too long."),
});

const chartConfig = {
  value: {
    label: "Value",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;

export function RecipeBuilderClient() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] =
    useState<GenerateRecipeFromIngredientsOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const recipeImage = PlaceHolderImages.find(p => p.id === 'recipe-placeholder');

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      ingredients: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    setError(null);
    try {
      const response = await getRecipe(values);
      setResult(response);
    } catch (e) {
      setError("Failed to generate recipe. Please try again.");
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }

  const parseNutrientData = (nutrientString: string) => {
    return nutrientString.split(',').map(item => {
        const parts = item.trim().split(':');
        return {
            name: parts[0]?.trim() || 'N/A',
            value: parseFloat(parts[1]?.trim()) || 0
        };
    }).filter(item => item.value > 0);
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
      <div className="lg:col-span-1">
        <Card className="shadow-lg sticky top-8">
          <CardHeader>
            <CardTitle className="font-headline text-2xl md:text-3xl">Recipe Intelligence</CardTitle>
            <CardDescription>
              Enter ingredients you have, and our AI will create a unique
              Ayurvedic recipe for you.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6"
              >
                <FormField
                  control={form.control}
                  name="ingredients"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Ingredients</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="e.g., rice, mung beans, ginger, turmeric"
                          className="min-h-[120px] resize-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading} className="w-full">
                  {isLoading ? (
                    <Loader2 className="animate-spin" />
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-4 w-4" /> Generate Recipe
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-2">
        <div className="space-y-8">
            {isLoading && (
                <Card className="flex items-center justify-center p-16">
                    <div className="flex flex-col items-center gap-4">
                        <Loader2 className="h-12 w-12 animate-spin text-primary" />
                        <p className="text-muted-foreground">Crafting your recipe...</p>
                    </div>
                </Card>
            )}
            {error && <p className="text-destructive">{error}</p>}

            {!isLoading && !result && (
                <Card className="flex flex-col items-center justify-center p-16 text-center">
                    <ClipboardList className="h-16 w-16 text-muted-foreground/50" />
                    <h3 className="mt-4 font-headline text-xl">Your Recipe Awaits</h3>
                    <p className="text-muted-foreground">Enter ingredients to see your personalized recipe here.</p>
                </Card>
            )}

            {result && (
                <Card className="shadow-lg">
                    <CardHeader>
                        <div className="flex items-start justify-between">
                            <div>
                                <CardTitle className="font-headline text-3xl md:text-4xl">{result.recipeName}</CardTitle>
                                <CardDescription>A unique Ayurvedic creation just for you.</CardDescription>
                            </div>
                            <Badge variant="secondary" className="flex items-center gap-2 text-lg">
                                <Star className="h-5 w-5 text-accent" />
                                {result.ayurvedaSuitabilityScore}/100
                            </Badge>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {recipeImage && (
                            <div className="overflow-hidden rounded-lg">
                                <Image
                                    src={recipeImage.imageUrl}
                                    alt={recipeImage.description}
                                    width={600}
                                    height={400}
                                    data-ai-hint={recipeImage.imageHint}
                                    className="w-full object-cover"
                                />
                            </div>
                        )}

                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                            <div>
                                <h3 className="font-headline text-xl mb-2">Ingredients</h3>
                                <p className="whitespace-pre-wrap font-body text-muted-foreground">{result.ingredients}</p>
                            </div>
                            <div>
                                <h3 className="font-headline text-xl mb-2">Substitutions</h3>
                                <p className="whitespace-pre-wrap font-body text-muted-foreground">{result.substitutionSuggestions}</p>
                            </div>
                        </div>
                        
                        <Separator/>
                        
                        <div>
                            <h3 className="font-headline text-xl mb-2">Instructions</h3>
                            <div className="prose prose-sm max-w-none whitespace-pre-wrap font-body text-foreground dark:prose-invert">
                                {result.instructions}
                            </div>
                        </div>

                        <Separator/>

                        <div>
                            <h3 className="font-headline text-xl mb-2">Nutrient Breakdown</h3>
                            <Card className="bg-muted/50">
                                <CardContent className="pt-6">
                                    <ChartContainer config={chartConfig} className="h-[250px] w-full">
                                        <BarChart accessibilityLayer data={parseNutrientData(result.nutrientBreakdown)} layout="vertical" margin={{ left: 10, right: 10 }}>
                                            <XAxis type="number" hide />
                                            <YAxis dataKey="name" type="category" tickLine={false} axisLine={false} tickMargin={10} width={80} />
                                            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                                            <Bar dataKey="value" fill="var(--color-value)" radius={4} />
                                        </BarChart>
                                    </ChartContainer>
                                </CardContent>
                            </Card>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
      </div>
    </div>
  );
}
