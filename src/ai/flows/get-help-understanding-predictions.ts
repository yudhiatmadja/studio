'use server';

/**
 * @fileOverview Provides helpful answers to user questions about price predictions.
 *
 * - getHelpUnderstandingPredictions - A function that answers user questions about price predictions.
 * - GetHelpUnderstandingPredictionsInput - The input type for the getHelpUnderstandingPredictions function.
 * - GetHelpUnderstandingPredictionsOutput - The return type for the getHelpUnderstandingPredictions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetHelpUnderstandingPredictionsInputSchema = z.object({
  question: z.string().describe('The user question about the price prediction.'),
  prediction: z.string().describe('The price prediction being questioned.'),
});
export type GetHelpUnderstandingPredictionsInput = z.infer<
  typeof GetHelpUnderstandingPredictionsInputSchema
>;

const GetHelpUnderstandingPredictionsOutputSchema = z.object({
  answer: z
    .string()
    .describe('The helpful answer to the user question about the price prediction.'),
});
export type GetHelpUnderstandingPredictionsOutput = z.infer<
  typeof GetHelpUnderstandingPredictionsOutputSchema
>;

export async function getHelpUnderstandingPredictions(
  input: GetHelpUnderstandingPredictionsInput
): Promise<GetHelpUnderstandingPredictionsOutput> {
  return getHelpUnderstandingPredictionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'getHelpUnderstandingPredictionsPrompt',
  input: {schema: GetHelpUnderstandingPredictionsInputSchema},
  output: {schema: GetHelpUnderstandingPredictionsOutputSchema},
  prompt: `You are an AI assistant helping users understand cryptocurrency price predictions.

  A user has asked the following question about a prediction. Answer it as helpfully as possible.

  Prediction: {{{prediction}}}
  Question: {{{question}}}
  `,
});

const getHelpUnderstandingPredictionsFlow = ai.defineFlow(
  {
    name: 'getHelpUnderstandingPredictionsFlow',
    inputSchema: GetHelpUnderstandingPredictionsInputSchema,
    outputSchema: GetHelpUnderstandingPredictionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
