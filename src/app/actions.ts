'use server';

import { suggestOptimalSchedule as suggestOptimalScheduleFlow, type SuggestOptimalScheduleInput, type SuggestOptimalScheduleOutput } from '@/ai/flows/suggest-optimal-schedule';

type ActionResult = 
  | { success: true; data: SuggestOptimalScheduleOutput }
  | { success: false; error: string };


export async function suggestOptimalSchedule(input: SuggestOptimalScheduleInput): Promise<ActionResult> {
  try {
    const result = await suggestOptimalScheduleFlow(input);
    return { success: true, data: result };
  } catch (error) {
    console.error('Error in suggestOptimalSchedule action:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred while generating the schedule.';
    return { success: false, error: errorMessage };
  }
}
