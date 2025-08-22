"use client";

import { useState } from "react";
import type { ScheduleEvent } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import { scheduleToCsv } from "@/lib/utils";
import { suggestOptimalSchedule } from "./actions";

import AppHeader from "@/components/schedule/app-header";
import ScheduleView from "@/components/schedule/schedule-view";
import EventFormDialog from "@/components/schedule/event-form-dialog";
import SmartSchedulerDialog from "@/components/schedule/smart-scheduler-dialog";

const initialEvents: ScheduleEvent[] = [
    { id: '1', title: 'Calculus II', day: 'Monday', startTime: '10:00', endTime: '11:00', color: 'blue', description: 'Room 301, Prof. Turing' },
    { id: '2', title: 'Physics Lab', day: 'Monday', startTime: '13:00', endTime: '15:00', color: 'green', description: 'Lab coat required' },
    { id: '3', title: 'Team Meeting', day: 'Tuesday', startTime: '09:00', endTime: '10:00', color: 'purple', description: 'Project Chrono discussion' },
    { id: '4', title: 'Data Structures', day: 'Wednesday', startTime: '11:00', endTime: '12:30', color: 'blue' },
    { id: '5', title: 'Gym Session', day: 'Thursday', startTime: '18:00', endTime: '19:00', color: 'red', description: 'Leg day' },
    { id: '6', title: 'AI Ethics Seminar', day: 'Friday', startTime: '14:00', endTime: '16:00', color: 'indigo' },
    { id: '7', title: 'Study Group', day: 'Friday', startTime: '10:00', endTime: '12:00', color: 'yellow', description: 'Library, 2nd floor' },
];


export default function Home() {
  const { toast } = useToast();
  const [events, setEvents] = useState<ScheduleEvent[]>(initialEvents);
  const [isEventFormOpen, setIsEventFormOpen] = useState(false);
  const [isSmartSchedulerOpen, setIsSmartSchedulerOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<ScheduleEvent | undefined>(undefined);

  const handleAddNew = () => {
    setEditingEvent(undefined);
    setIsEventFormOpen(true);
  };

  const handleEdit = (event: ScheduleEvent) => {
    setEditingEvent(event);
    setIsEventFormOpen(true);
  };

  const handleDelete = (eventId: string) => {
    setEvents(prev => prev.filter(e => e.id !== eventId));
    toast({
      title: "Event deleted",
      description: "The event has been removed from your schedule.",
    });
  };

  const handleSaveEvent = (eventData: Omit<ScheduleEvent, 'id'> & { id?: string }) => {
    if (eventData.id) {
      // Update
      setEvents(prev => prev.map(e => e.id === eventData.id ? { ...e, ...eventData } as ScheduleEvent : e));
      toast({
        title: "Event updated",
        description: "Your schedule has been successfully updated.",
      });
    } else {
      // Create
      const newEvent = { ...eventData, id: crypto.randomUUID() };
      setEvents(prev => [...prev, newEvent]);
      toast({
        title: "Event created",
        description: "A new event has been added to your schedule.",
      });
    }
    setIsEventFormOpen(false);
  };

  const handleGenerateSchedule = async (preferences: string, constraints: string) => {
    const existingSchedule = scheduleToCsv(events);
    const result = await suggestOptimalSchedule({ existingSchedule, preferences, constraints });
    
    if (result.success) {
      toast({
        title: "Schedule suggestion ready!",
        description: "The AI has generated a new schedule proposal.",
      });
    } else {
       toast({
        variant: "destructive",
        title: "Generation failed",
        description: result.error || "An unknown error occurred.",
      });
    }
    return result;
  };


  return (
    <div className="flex h-screen flex-col">
      <AppHeader onAddNew={handleAddNew} onUseAssistant={() => setIsSmartSchedulerOpen(true)} />
      <main className="flex-1 overflow-auto bg-background p-4 sm:p-6 md:p-8">
        <ScheduleView events={events} onEditEvent={handleEdit} onDeleteEvent={handleDelete} />
      </main>

      <EventFormDialog
        isOpen={isEventFormOpen}
        onOpenChange={setIsEventFormOpen}
        onSave={handleSaveEvent}
        event={editingEvent}
      />
      
      <SmartSchedulerDialog
        isOpen={isSmartSchedulerOpen}
        onOpenChange={setIsSmartSchedulerOpen}
        onGenerate={handleGenerateSchedule}
      />
    </div>
  );
}
