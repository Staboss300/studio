"use server";

import { intelligentTicketTriage } from "@/ai/flows/intelligent-ticket-triage";
import { z } from "zod";

const triageSchema = z.object({
  description: z.string().min(10, { message: "A descrição deve ter pelo menos 10 caracteres." }),
});

export async function getTriageSuggestion(prevState: any, formData: FormData) {
  const validatedFields = triageSchema.safeParse({
    description: formData.get('description'),
  });

  if (!validatedFields.success) {
    return {
      error: "A descrição é muito curta.",
    };
  }

  try {
    const result = await intelligentTicketTriage({ ticketDescription: validatedFields.data.description });
    return { suggestion: result };
  } catch (error) {
    console.error(error);
    return { error: "Ocorreu um erro ao usar a IA para sugestões." };
  }
}
