'use server';

/**
 * @fileOverview AI-powered price prediction flow for cryptocurrencies.
 *
 * - generatePricePrediction - A function that predicts the price of a selected cryptocurrency.
 * - GeneratePricePredictionInput - The input type for the generatePricePrediction function.
 * - GeneratePricePredictionOutput - The return type for the generatePricePrediction function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePricePredictionInputSchema = z.object({
  cryptocurrency: z.string().describe('The ticker symbol of the cryptocurrency.'),
});
export type GeneratePricePredictionInput = z.infer<typeof GeneratePricePredictionInputSchema>;

const GeneratePricePredictionOutputSchema = z.object({
  prediction: z.string().describe('The predicted price of the cryptocurrency.'),
  reasoning: z.string().describe('The reasoning behind the prediction.'),
});
export type GeneratePricePredictionOutput = z.infer<typeof GeneratePricePredictionOutputSchema>;

export async function generatePricePrediction(input: GeneratePricePredictionInput): Promise<GeneratePricePredictionOutput> {
  return generatePricePredictionFlow(input);
}

const getMarketData = ai.defineTool(
  {
    name: 'getMarketData',
    description: 'Returns the current and historical market data for a cryptocurrency.',
    inputSchema: z.object({
      ticker: z.string().describe('The ticker symbol of the cryptocurrency.'),
    }),
    outputSchema: z.string(),
  },
  async (input) => {
    // TODO: Implement the logic to fetch market data from an external API
    // For now, return a placeholder string
    return `Current and historical market data for ${input.ticker} will be here`;
  }
);

const prompt = ai.definePrompt({
  name: 'generatePricePredictionPrompt',
  input: {schema: GeneratePricePredictionInputSchema},
  output: {schema: GeneratePricePredictionOutputSchema},
  tools: [getMarketData],
  prompt: `You are a cryptocurrency investment advisor. Predict the price of {{cryptocurrency}} and the reasoning behind that prediction. Use the getMarketData tool to obtain the latest market data. Return the predicted price and reasoning.
`,
});

const generatePricePredictionFlow = ai.defineFlow(
  {
    name: 'generatePricePredictionFlow',
    inputSchema: GeneratePricePredictionInputSchema,
    outputSchema: GeneratePricePredictionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
