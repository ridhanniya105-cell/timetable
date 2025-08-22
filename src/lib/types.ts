export type Day = 'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday';

export const EVENT_COLORS: Record<string, { name: string; background: string; border: string; text: string; ring: string }> = {
  blue: { name: 'Blue', background: 'bg-blue-100', border: 'border-blue-300', text: 'text-blue-800', ring: 'ring-blue-400' },
  red: { name: 'Red', background: 'bg-red-100', border: 'border-red-300', text: 'text-red-800', ring: 'ring-red-400' },
  green: { name: 'Green', background: 'bg-green-100', border: 'border-green-300', text: 'text-green-800', ring: 'ring-green-400' },
  purple: { name: 'Purple', background: 'bg-purple-100', border: 'border-purple-300', text: 'text-purple-800', ring: 'ring-purple-400' },
  yellow: { name: 'Yellow', background: 'bg-yellow-100', border: 'border-yellow-300', text: 'text-yellow-800', ring: 'ring-yellow-400' },
  indigo: { name: 'Indigo', background: 'bg-indigo-100', border: 'border-indigo-300', text: 'text-indigo-800', ring: 'ring-indigo-400' },
};

export type EventColor = keyof typeof EVENT_COLORS;

export interface ScheduleEvent {
  id: string;
  title: string;
  day: Day;
  startTime: string; // "HH:mm" format
  endTime: string; // "HH:mm" format
  color: EventColor;
  description?: string;
}
