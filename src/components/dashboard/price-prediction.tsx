"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Bot, Sparkles, Send } from "lucide-react";

import { generatePricePrediction, GeneratePricePredictionOutput } from "@/ai/flows/generate-price-prediction";
import { getHelpUnderstandingPredictions } from "@/ai/flows/get-help-understanding-predictions";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { cryptocurrencies } from "@/lib/mock-data";

const predictionFormSchema = z.object({
  cryptocurrency: z.string().min(1, "Please select a cryptocurrency."),
});

const helpFormSchema = z.object({
  question: z.string().min(1, "Please enter a question."),
});

export function PricePrediction() {
  const [prediction, setPrediction] = useState<GeneratePricePredictionOutput | null>(null);
  const [helpAnswer, setHelpAnswer] = useState<string | null>(null);
  const [isPredictionLoading, setIsPredictionLoading] = useState(false);
  const [isHelpLoading, setIsHelpLoading] = useState(false);
  const { toast } = useToast();

  const predictionForm = useForm<z.infer<typeof predictionFormSchema>>({
    resolver: zodResolver(predictionFormSchema),
    defaultValues: { cryptocurrency: "" },
  });

  const helpForm = useForm<z.infer<typeof helpFormSchema>>({
    resolver: zodResolver(helpFormSchema),
    defaultValues: { question: "" },
  });

  async function onPredictionSubmit(data: z.infer<typeof predictionFormSchema>) {
    setIsPredictionLoading(true);
    setPrediction(null);
    setHelpAnswer(null);
    helpForm.reset();
    try {
      const result = await generatePricePrediction(data);
      setPrediction(result);
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Prediction Failed",
        description: "Could not generate a price prediction. Please try again later.",
      });
    } finally {
      setIsPredictionLoading(false);
    }
  }

  async function onHelpSubmit(data: z.infer<typeof helpFormSchema>) {
    if (!prediction) return;
    setIsHelpLoading(true);
    setHelpAnswer(null);
    try {
      const result = await getHelpUnderstandingPredictions({
        question: data.question,
        prediction: `Prediction: ${prediction.prediction}. Reasoning: ${prediction.reasoning}`,
      });
      setHelpAnswer(result.answer);
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Help Failed",
        description: "Could not get help. Please try again later.",
      });
    } finally {
      setIsHelpLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bot className="text-primary" />
          <span>AI Price Prediction</span>
        </CardTitle>
        <CardDescription>Get AI-powered insights on crypto prices.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Form {...predictionForm}>
          <form onSubmit={predictionForm.handleSubmit(onPredictionSubmit)} className="flex items-end gap-2">
            <FormField
              control={predictionForm.control}
              name="cryptocurrency"
              render={({ field }) => (
                <FormItem className="flex-grow">
                  <FormLabel>Cryptocurrency</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a coin" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {cryptocurrencies.map(c => <SelectItem key={c.ticker} value={c.ticker}>{c.name}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isPredictionLoading}>
              <Sparkles className="mr-2 h-4 w-4" />
              Predict
            </Button>
          </form>
        </Form>
        
        {isPredictionLoading && (
          <div className="space-y-4 pt-4">
            <Skeleton className="h-8 w-1/3" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
            </div>
          </div>
        )}

        {prediction && (
          <div className="space-y-4 pt-4">
            <div className="p-4 bg-secondary/50 rounded-lg">
                <h3 className="font-bold text-lg text-primary">{prediction.prediction}</h3>
                <p className="text-sm text-muted-foreground">{prediction.reasoning}</p>
            </div>

            <Form {...helpForm}>
              <form onSubmit={helpForm.handleSubmit(onHelpSubmit)} className="space-y-2">
                <FormField
                  control={helpForm.control}
                  name="question"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs">Have a question about this prediction?</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Textarea
                            placeholder="e.g., What data did you use?"
                            {...field}
                            className="pr-12"
                            rows={2}
                          />
                          <Button type="submit" size="icon" className="absolute bottom-2 right-2 h-7 w-7" disabled={isHelpLoading}>
                            <Send className="h-4 w-4" />
                          </Button>
                        </div>
                      </FormControl>
                    </FormItem>
                  )}
                />
              </form>
            </Form>

            {isHelpLoading && <Skeleton className="h-10 w-full" />}
            {helpAnswer && <div className="text-sm p-3 bg-secondary/50 rounded-lg">{helpAnswer}</div>}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
