"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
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
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Loader2, Apple, Wheat, Milk } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { suggestAlternativeFoods } from "./dashboard/actions";
import type { SuggestAlternativeFoodsOutput } from "@/ai/flows/suggest-alternative-foods";
import { Separator } from "@/components/ui/separator";

const formSchema = z.object({
  foodItem: z.string().min(2, "Please enter a food item."),
  dietaryRestrictions: z.string().optional(),
  seasonalAvailability: z.string().optional(),
});

type DietCategory = "allowed" | "moderation" | "avoid";

const dietData: Record<DietCategory, { title: string, description: string, imageId: string, items: {name: string, reason: string}[] }> = {
    allowed: {
        title: "Foods to Favor",
        description: "Embrace these light, warm, and nourishing foods.",
        imageId: "allowed-food",
        items: [
            { name: "Basmati Rice", reason: "Easy to digest" },
            { name: "Mung Beans", reason: "Tridoshic and cleansing" },
            { name: "Ghee", reason: "Builds Ojas (vitality)" },
            { name: "Cooked Apples", reason: "Gentle on digestion" },
        ]
    },
    moderation: {
        title: "Foods in Moderation",
        description: "Consume these with awareness of your digestion.",
        imageId: "moderation-food",
        items: [
            { name: "Yogurt", reason: "Can be heavy and channel-clogging" },
            { name: "Nuts & Seeds", reason: "Good fats but can be heavy" },
            { name: "Tofu", reason: "Can be difficult to digest for some" },
            { name: "Bananas", reason: "Can increase Kapha" },
        ]
    },
    avoid: {
        title: "Foods to Reduce",
        description: "These foods can create imbalance or Ama (toxins).",
        imageId: "avoid-food",
        items: [
            { name: "Red Meat", reason: "Heavy, difficult to digest" },
            { name: "Iced Drinks", reason: "Diminishes digestive fire (Agni)" },
            { name: "Leftovers", reason: "Lacks Prana (life force)" },
            { name: "Processed Sugar", reason: "Creates inflammation and imbalance" },
        ]
    }
};

const DietCard = ({ category }: { category: DietCategory }) => {
    const data = dietData[category];
    const image = PlaceHolderImages.find(p => p.id === data.imageId);
    return (
        <Card className="flex flex-col">
            <CardHeader>
                <CardTitle className="font-headline">{data.title}</CardTitle>
                <CardDescription>{data.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
                {image && (
                    <div className="mb-4 overflow-hidden rounded-lg">
                        <Image
                            src={image.imageUrl}
                            alt={image.description}
                            width={400}
                            height={300}
                            data-ai-hint={image.imageHint}
                            className="aspect-[4/3] w-full object-cover transition-transform hover:scale-105"
                        />
                    </div>
                )}
                <ul className="space-y-2">
                    {data.items.map(item => (
                        <li key={item.name} className="flex items-start justify-between">
                            <span className="font-semibold">{item.name}</span>
                            <span className="text-right text-sm text-muted-foreground">{item.reason}</span>
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
    )
}

export function DashboardClient() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<SuggestAlternativeFoodsOutput | null>(
    null
  );
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      foodItem: "",
      dietaryRestrictions: "vegetarian",
      seasonalAvailability: new Date().toLocaleString("default", {
        month: "long",
      }),
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    setError(null);
    try {
      const response = await suggestAlternativeFoods(values);
      setResult(response);
    } catch (e) {
      setError("Failed to get suggestions. Please try again.");
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-3xl md:text-4xl">Welcome to Your Ayurvedic Path</h1>
        <p className="text-lg text-muted-foreground">
          Discover foods that harmonize with your body and the seasons.
        </p>
      </div>

      <section>
        <h2 className="font-headline text-2xl md:text-3xl mb-4">Personalized Diet Plan</h2>
         <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
             <DietCard category="allowed"/>
             <DietCard category="moderation"/>
             <DietCard category="avoid"/>
         </div>
      </section>

      <Separator />

      <section>
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline text-2xl md:text-3xl">Alternative Food Finder</CardTitle>
            <CardDescription>
              Looking for a substitute? Find Ayurvedic alternatives that fit your
              diet.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                  <FormField
                    control={form.control}
                    name="foodItem"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Food to Replace</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., White Sugar" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="dietaryRestrictions"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Dietary Needs</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., vegan, gluten-free" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="seasonalAvailability"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Current Season</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., Summer" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <Button type="submit" disabled={isLoading} className="bg-accent text-accent-foreground hover:bg-accent/90">
                  {isLoading ? (
                    <Loader2 className="animate-spin" />
                  ) : (
                    "Find Alternatives"
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
          {(isLoading || result || error) && (
            <CardFooter className="mt-6">
              {isLoading && (
                <div className="flex w-full items-center justify-center">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              )}
              {error && <p className="text-destructive">{error}</p>}
              {result && (
                <Card className="w-full bg-primary/10">
                  <CardHeader>
                    <CardTitle className="font-headline">Suggestions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold">Alternatives:</h4>
                      <p>{result.alternativeFoods}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold">Reasoning:</h4>
                      <p className="text-muted-foreground">{result.reasoning}</p>
                    </div>
                  </CardContent>
                </Card>
              )}
            </CardFooter>
          )}
        </Card>
      </section>
    </div>
  );
}
