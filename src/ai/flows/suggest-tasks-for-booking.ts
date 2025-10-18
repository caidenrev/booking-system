 'use server';
/**
 * @fileOverview This file defines a Genkit flow to suggest common tasks for a booking based on the selected role and service.
 *
 * - suggestTasksForBooking - The main function to trigger the task suggestion flow.
 * - SuggestTasksForBookingInput - The input type for the suggestTasksForBooking function.
 * - SuggestTasksForBookingOutput - The output type for the suggestTasksForBooking function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestTasksForBookingInputSchema = z.object({
  role: z.string().describe('The selected role for the booking (e.g., web developer, designer).'),
  service: z.string().describe('The selected service for the booking (e.g., website development, logo design).'),
});
export type SuggestTasksForBookingInput = z.infer<typeof SuggestTasksForBookingInputSchema>;

const SuggestTasksForBookingOutputSchema = z.object({
  suggestedTasks: z.array(z.string()).describe('An array of suggested tasks for the booking.'),
});
export type SuggestTasksForBookingOutput = z.infer<typeof SuggestTasksForBookingOutputSchema>;

export async function suggestTasksForBooking(input: SuggestTasksForBookingInput): Promise<SuggestTasksForBookingOutput> {
  return suggestTasksForBookingFlow(input);
}

const suggestTasksPrompt = ai.definePrompt({
  name: 'suggestTasksPrompt',
  input: {schema: SuggestTasksForBookingInputSchema},
  output: {schema: SuggestTasksForBookingOutputSchema},
  prompt: `You are an expert in project management and task definition. Based on the selected role and service, suggest a list of common tasks that are typically associated with that role and service. Provide the tasks as a list of strings.

Role: {{{role}}}
Service: {{{service}}}

Tasks:`,
});

const suggestTasksForBookingFlow = ai.defineFlow(
  {
    name: 'suggestTasksForBookingFlow',
    inputSchema: SuggestTasksForBookingInputSchema,
    outputSchema: SuggestTasksForBookingOutputSchema,
  },
  async input => {
    const {output} = await suggestTasksPrompt(input);
    return output!;
  }
);
