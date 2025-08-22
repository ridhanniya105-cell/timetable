"use client";

import { DAYS_OF_WEEK, HOUR_BLOCKS } from "@/lib/constants";
import type { ScheduleEvent } from "@/lib/types";
import EventCard from "./event-card";

type ScheduleViewProps = {
  events: ScheduleEvent[];
  onEditEvent: (event: ScheduleEvent) => void;
  onDeleteEvent: (id: string) => void;
};

const timeToDecimal = (time: string) => {
  const [hours, minutes] = time.split(':').map(Number);
  return hours + minutes / 60;
};

export default function ScheduleView({ events, onEditEvent, onDeleteEvent }: ScheduleViewProps) {
  const gridRows = HOUR_BLOCKS.length * 2; // 30-minute intervals

  return (
    <div className="grid h-full w-full grid-cols-[auto_1fr] grid-rows-[auto_1fr]">
      <div className="sticky top-0 z-10 col-start-2 grid grid-cols-7 bg-background">
        {DAYS_OF_WEEK.map(day => (
          <div key={day} className="border-b border-l p-2 text-center font-medium">
            {day}
          </div>
        ))}
      </div>

      <div className="row-start-2 overflow-y-auto">
        {HOUR_BLOCKS.map(hour => (
          <div key={hour} className="relative h-24 border-b">
            <span className="absolute -top-3 left-2 text-sm text-muted-foreground">
              {hour % 12 === 0 ? 12 : hour % 12}{hour < 12 || hour === 24 ? ' AM' : ' PM'}
            </span>
          </div>
        ))}
      </div>

      <div className="relative col-start-2 row-start-2 grid grid-cols-7">
        {DAYS_OF_WEEK.map((day, dayIndex) => (
          <div key={day} className="relative border-l">
            {events.filter(e => e.day === day).map(event => {
                const startDecimal = timeToDecimal(event.startTime);
                const endDecimal = timeToDecimal(event.endTime);
                
                const startHour = HOUR_BLOCKS[0];
                const totalHours = HOUR_BLOCKS.length;

                const topPercent = ((startDecimal - startHour) / totalHours) * 100;
                const heightPercent = ((endDecimal - startDecimal) / totalHours) * 100;

                return (
                    <div
                        key={event.id}
                        className="absolute w-[calc(100%_+_1px)]"
                        style={{
                            top: `${topPercent}%`,
                            height: `${heightPercent}%`,
                        }}
                    >
                        <EventCard event={event} onEdit={onEditEvent} onDelete={onDeleteEvent} />
                    </div>
                );
            })}
          </div>
        ))}
        {HOUR_BLOCKS.map(hour => (
            <div key={hour} className="col-span-7 grid grid-cols-7">
                {DAYS_OF_WEEK.map(day => (
                    <div key={day} className="h-12 border-b border-l border-dashed"></div>
                ))}
                 {DAYS_OF_WEEK.map(day => (
                    <div key={`${day}-half`} className="h-12 border-b border-l"></div>
                ))}
            </div>
        ))}
      </div>
    </div>
  );
}
