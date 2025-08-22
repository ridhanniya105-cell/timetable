import type { Day } from './types';

export const DAYS_OF_WEEK: Day[] = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export const HOUR_BLOCKS = Array.from({ length: 18 }, (_, i) => i + 6); // 6 AM to 11 PM (23:00)

export const TIME_OPTIONS = HOUR_BLOCKS.flatMap(hour => [
    `${String(hour).padStart(2, '0')}:00`,
    `${String(hour).padStart(2, '0')}:30`
]);
