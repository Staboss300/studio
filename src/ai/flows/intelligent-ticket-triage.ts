'use server';

/**
 * @fileOverview An intelligent ticket triage AI agent.
 *
 * - intelligentTicketTriage - A function that handles the ticket triage process.
 * - IntelligentTicketTriageInput - The input type for the intelligentTicketTriage function.
 * - IntelligentTicketTriageOutput - The return type for the intelligentTicketTriage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IntelligentTicketTriageInputSchema = z.object({
  ticketDescription: z.string().describe('The description of the ticket.'),
});
export type IntelligentTicketTriageInput = z.infer<typeof IntelligentTicketTriageInputSchema>;

const IntelligentTicketTriageOutputSchema = z.object({
  suggestedCategory: z.string().describe('The suggested category for the ticket.'),
  suggestedTechnician: z.string().describe('The suggested technician for the ticket.'),
  justification: z.string().describe('The justification for the category and technician suggestions.'),
});
export type IntelligentTicketTriageOutput = z.infer<typeof IntelligentTicketTriageOutputSchema>;

export async function intelligentTicketTriage(input: IntelligentTicketTriageInput): Promise<IntelligentTicketTriageOutput> {
  return intelligentTicketTriageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'intelligentTicketTriagePrompt',
  input: {schema: IntelligentTicketTriageInputSchema},
  output: {schema: IntelligentTicketTriageOutputSchema},
  prompt: `You are an AI assistant that analyzes ticket descriptions and suggests the most appropriate category and technician.

  Analyze the following ticket description and suggest a category and technician:

  Ticket Description: {{{ticketDescription}}}

  Your response should include the suggested category, technician, and a brief justification for your suggestions.
  Consider historical data and keywords in the ticket description to make the best suggestions.
  `,
});

const intelligentTicketTriageFlow = ai.defineFlow(
  {
    name: 'intelligentTicketTriageFlow',
    inputSchema: IntelligentTicketTriageInputSchema,
    outputSchema: IntelligentTicketTriageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
