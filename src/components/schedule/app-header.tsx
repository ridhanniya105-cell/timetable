"use client"

import { Button } from "@/components/ui/button"
import { Plus, Wand2, Calendar } from "lucide-react"

type AppHeaderProps = {
  onAddNew: () => void;
  onUseAssistant: () => void;
};

export default function AppHeader({ onAddNew, onUseAssistant }: AppHeaderProps) {
  return (
    <header className="flex h-16 shrink-0 items-center border-b bg-card px-4 md:px-6">
      <div className="flex items-center gap-2">
        <Calendar className="h-6 w-6 text-primary" />
        <h1 className="text-lg font-semibold text-foreground">ChronoTrack</h1>
      </div>
      <div className="ml-auto flex items-center gap-2">
        <Button variant="outline" onClick={onUseAssistant}>
          <Wand2 className="mr-2 h-4 w-4" />
          Smart Scheduler
        </Button>
        <Button onClick={onAddNew}>
          <Plus className="mr-2 h-4 w-4" />
          Add Event
        </Button>
      </div>
    </header>
  );
}
