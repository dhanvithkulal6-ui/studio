'use server';

/**
 * @fileOverview AI-powered assistant for pharmacists to verify medicine authenticity and suitability for donation.
 *
 * - pharmacistAidedVerification - A function that handles the medicine verification process.
 * - PharmacistAidedVerificationInput - The input type for the pharmacistAidedVerification function.
 * - PharmacistAidedVerificationOutput - The return type for the pharmacistAidedVerification function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PharmacistAidedVerificationInputSchema = z.object({
  medicinePhotoDataUri: z
    .string()
    .describe(
      "A photo of the medicine, including its packaging and labeling, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  medicineDetails: z
    .string()
    .describe('The details of the medicine, including name, batch number, expiry date, packaging status, and price.'),
});
export type PharmacistAidedVerificationInput = z.infer<typeof PharmacistAidedVerificationInputSchema>;

const PharmacistAidedVerificationOutputSchema = z.object({
  verificationResult: z
    .string()
    .describe(
      'The AI suggestion on whether to approve or reject the medicine listing, along with a justification.'
    ),
  suitabilityForDonation: z.boolean().describe('Whether the AI suggests the medicine is suitable for donation.'),
});
export type PharmacistAidedVerificationOutput = z.infer<typeof PharmacistAidedVerificationOutputSchema>;

export async function pharmacistAidedVerification(
  input: PharmacistAidedVerificationInput
): Promise<PharmacistAidedVerificationOutput> {
  return pharmacistAidedVerificationFlow(input);
}

const pharmacistAidedVerificationPrompt = ai.definePrompt({
  name: 'pharmacistAidedVerificationPrompt',
  input: {schema: PharmacistAidedVerificationInputSchema},
  output: {schema: PharmacistAidedVerificationOutputSchema},
  prompt: `You are an AI assistant helping licensed pharmacists to verify the authenticity and suitability of medicines for donation.

  Based on the provided image and details of the medicine, provide a suggestion on whether to approve or reject the listing. Include a justification for your suggestion.
  Consider the price of the medicine when evaluating its suitability for a donation platform. A high price might be unusual.

  Medicine Details: {{{medicineDetails}}}
  Medicine Photo: {{media url=medicinePhotoDataUri}}

  The output should be a JSON object with keys 'verificationResult' and 'suitabilityForDonation'.
  Set suitabilityForDonation to true if you suggest approving the listing, and false if you suggest rejecting it.
  The verificationResult must contain the AI's reasoning and justification for the suggestion.
  `,
});

const pharmacistAidedVerificationFlow = ai.defineFlow(
  {
    name: 'pharmacistAidedVerificationFlow',
    inputSchema: PharmacistAidedVerificationInputSchema,
    outputSchema: PharmacistAidedVerificationOutputSchema,
  },
  async input => {
    const {output} = await pharmacistAidedVerificationPrompt(input);
    return output!;
  }
);
