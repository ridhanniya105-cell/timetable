"use client";

import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import type { ScheduleEvent } from "@/lib/types";
import { EVENT_COLORS } from "@/lib/types";
import { MoreVertical, Edit, Trash2 } from "lucide-react";

type EventCardProps = {
  event: ScheduleEvent;
  onEdit: (event: ScheduleEvent) => void;
  onDelete: (id: string) => void;
};

export default function EventCard({ event, onEdit, onDelete }: EventCardProps) {
  const colorClasses = EVENT_COLORS[event.color] || EVENT_COLORS.blue;

  const formatTime = (time: string) => {
    const [h, m] = time.split(':');
    const hour = parseInt(h, 10);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 === 0 ? 12 : hour % 12;
    return `${displayHour}:${m} ${ampm}`;
  };

  return (
    <div className={cn("relative flex h-full p-1", colorClasses.text)}>
        <div className={cn("absolute inset-0 rounded-lg opacity-20", colorClasses.background)}></div>
        <div className={cn("absolute inset-y-0 left-0 w-1 rounded-l-lg", colorClasses.background.replace('100', '400'))}></div>
        <div className="relative z-10 ml-2 w-full overflow-hidden p-2">
            <div className="flex items-start justify-between">
                <h3 className="font-semibold text-sm">{event.title}</h3>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-6 w-6 shrink-0">
                            <MoreVertical className="h-4 w-4" />
                            <span className="sr-only">More options</span>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => onEdit(event)}>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => onDelete(event.id)} className="text-destructive focus:text-destructive">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
            <p className="text-xs opacity-80">
                {formatTime(event.startTime)} - {formatTime(event.endTime)}
            </p>
            {event.description && (
                <p className="mt-1 text-xs opacity-70 truncate">{event.description}</p>
            )}
        </div>
    </div>
  );
}
