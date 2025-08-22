import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { ScheduleEvent } from "./types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const scheduleToCsv = (events: ScheduleEvent[]): string => {
  const header = 'id,title,day,startTime,endTime,color,description\n';
  const rows = events.map(e => {
    const title = e.title.includes(',') ? `"${e.title}"` : e.title;
    const description = e.description?.includes(',') ? `"${e.description}"` : (e.description || '');
    return [e.id, title, e.day, e.startTime, e.endTime, e.color, description].join(',');
  }).join('\n');
  return header + rows;
};
