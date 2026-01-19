'use server';

import { pharmacistAidedVerification, PharmacistAidedVerificationInput } from "@/ai/flows/pharmacist-aided-verification";
import { z } from 'zod';

const ActionInputSchema = z.object({
  medicinePhotoDataUri: z.string(),
  medicineDetails: z.string(),
});

export async function verifyMedicineAction(formData: FormData) {
  try {
    const input = ActionInputSchema.parse({
      medicinePhotoDataUri: formData.get('medicinePhotoDataUri'),
      medicineDetails: formData.get('medicineDetails'),
    });

    const result = await pharmacistAidedVerification(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    const message = error instanceof Error ? error.message : "An unexpected error occurred.";
    return { success: false, error: message };
  }
}
