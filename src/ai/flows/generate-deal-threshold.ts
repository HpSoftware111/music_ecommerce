'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating a deal threshold based on a user's description.
 *
 * - generateDealThreshold - A function that takes a description of a desired deal and generates a deal threshold.
 * - GenerateDealThresholdInput - The input type for the generateDealThreshold function.
 * - GenerateDealThresholdOutput - The return type for the generateDealThreshold function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDealThresholdInputSchema = z.object({
  dealDescription: z
    .string()
    .describe("A description of the deal the user is looking for.  For example, 'a discount on Nike shoes at Foot Locker'."),
});
export type GenerateDealThresholdInput = z.infer<typeof GenerateDealThresholdInputSchema>;

const GenerateDealThresholdOutputSchema = z.object({
  threshold: z
    .string()
    .describe("A deal threshold that can be used to identify deals matching the user's description."),
});
export type GenerateDealThresholdOutput = z.infer<typeof GenerateDealThresholdOutputSchema>;

export async function generateDealThreshold(
  input: GenerateDealThresholdInput
): Promise<GenerateDealThresholdOutput> {
  return generateDealThresholdFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateDealThresholdPrompt',
  input: {schema: GenerateDealThresholdInputSchema},
  output: {schema: GenerateDealThresholdOutputSchema},
  prompt: `You are an expert at creating deal thresholds.  A deal threshold is a string that can be used to identify deals matching a user's description.

  The user is looking for the following deal:
  {{dealDescription}}

  Generate a deal threshold that can be used to identify deals matching this description:
  `, // No Handlebars needed here
});

const generateDealThresholdFlow = ai.defineFlow(
  {
    name: 'generateDealThresholdFlow',
    inputSchema: GenerateDealThresholdInputSchema,
    outputSchema: GenerateDealThresholdOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
