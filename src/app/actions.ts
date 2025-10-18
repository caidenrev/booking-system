'use server';

import { suggestTasksForBooking, type SuggestTasksForBookingInput } from '@/ai/flows/suggest-tasks-for-booking';

export async function getSuggestedTasks(input: SuggestTasksForBookingInput) {
  try {
    const result = await suggestTasksForBooking(input);
    return { success: true, tasks: result.suggestedTasks };
  } catch (error) {
    console.error('Error suggesting tasks:', error);
    return { success: false, error: 'Gagal menyarankan tugas.' };
  }
}
