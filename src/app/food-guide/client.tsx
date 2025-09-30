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
  CardFooter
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
import { Loader2, Mic, Camera, Sparkles } from "lucide-react";
import { identifyFoodSuitability } from "./actions";
import type { IdentifyFoodSuitabilityOutput } from "@/ai/flows/identify-food-suitability";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const formSchema = z.object({
  voiceQuery: z
    .string()
    .min(5, "Please ask a more detailed question.")
    .max(200, "Your question is too long."),
});

export function FoodGuideClient() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<IdentifyFoodSuitabilityOutput | null>(
    null
  );
  const [error, setError] = useState<string | null>(null);
  
  const arImage = PlaceHolderImages.find(p => p.id === 'ar-scanner-placeholder');

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      voiceQuery: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    setError(null);
    try {
      const response = await identifyFoodSuitability(values);
      setResult(response);
    } catch (e) {
      setError("Failed to get answer. Please try again.");
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2 text-2xl md:text-3xl">
            <Mic className="h-8 w-8 text-primary" /> Voice Food Query
          </CardTitle>
          <CardDescription>
            Ask about a food's Ayurvedic properties. For example: "Is watermelon
            good for pitta dosha?"
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="voiceQuery"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="sr-only">Your Question</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Can I eat mango today?"
                        className="min-h-[100px] resize-none"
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
                    <Sparkles className="mr-2 h-4 w-4" /> Ask HerbAura AI
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
        {(isLoading || result || error) && (
            <CardFooter>
                 {isLoading && (
                    <div className="flex w-full items-center justify-center p-8">
                        <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    </div>
                )}
                {error && <p className="text-destructive">{error}</p>}
                {result && (
                    <Card className="w-full bg-primary/10">
                        <CardHeader>
                            <CardTitle className="font-headline">Ayurvedic Insight</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="whitespace-pre-wrap font-body">{result.response}</p>
                        </CardContent>
                    </Card>
                )}
            </CardFooter>
        )}
      </Card>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2 text-2xl md:text-3xl">
            <Camera className="h-8 w-8 text-primary" /> AR Food Scanner
          </CardTitle>
          <CardDescription>
            Point your camera at a food item to get instant Ayurvedic insights.
            (Coming Soon)
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center gap-4 text-center">
            {arImage && (
                 <Image
                    src={arImage.imageUrl}
                    alt={arImage.description}
                    width={400}
                    height={600}
                    data-ai-hint={arImage.imageHint}
                    className="w-full max-w-sm rounded-lg border-4 border-muted object-cover"
                />
            )}
         
          <Button variant="secondary" disabled>
            <Camera className="mr-2 h-4 w-4" />
            Launch AR Scanner
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
