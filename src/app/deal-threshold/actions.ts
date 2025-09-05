"use server";

import { z } from "zod";
import { generateDealThreshold } from "@/ai/flows/generate-deal-threshold";

const formSchema = z.object({
  dealDescription: z
    .string()
    .min(10, "Please describe the deal in more detail.")
    .max(200, "Description is too long."),
});

type State = {
  success: boolean;
  message: string;
  threshold: string;
  errors?: {
    dealDescription?: string[];
  };
};

export async function handleGenerateDealThreshold(
  prevState: State,
  formData: FormData
): Promise<State> {
  const validatedFields = formSchema.safeParse({
    dealDescription: formData.get("dealDescription"),
  });

  if (!validatedFields.success) {
    return {
      success: false,
      message: "Validation failed.",
      threshold: "",
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await generateDealThreshold({
      dealDescription: validatedFields.data.dealDescription,
    });
    
    if (result.threshold) {
      return {
        success: true,
        message: "Threshold generated successfully.",
        threshold: result.threshold,
      };
    } else {
      return {
        success: false,
        message: "AI failed to generate a threshold. Please try a different description.",
        threshold: "",
      };
    }
  } catch (error) {
    console.error(error);
    return {
      success: false,
      message: "An unexpected error occurred. Please try again.",
      threshold: "",
    };
  }
}
