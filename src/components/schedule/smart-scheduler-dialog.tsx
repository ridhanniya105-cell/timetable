"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Wand2, Loader2, Download } from "lucide-react";
import type { SuggestOptimalScheduleOutput } from "@/ai/flows/suggest-optimal-schedule";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

type SmartSchedulerDialogProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onGenerate: (preferences: string, constraints: string) => Promise<{ success: boolean; data?: SuggestOptimalScheduleOutput; error?: string }>;
};

export default function SmartSchedulerDialog({ isOpen, onOpenChange, onGenerate }: SmartSchedulerDialogProps) {
  const [preferences, setPreferences] = useState("");
  const [constraints, setConstraints] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<SuggestOptimalScheduleOutput | null>(null);

  const handleGenerateClick = async () => {
    setIsLoading(true);
    setResult(null);
    const response = await onGenerate(preferences, constraints);
    if (response.success) {
      setResult(response.data!);
    }
    setIsLoading(false);
  };
  
  const handleDownloadIcs = () => {
    if (!result) return;
    const blob = new Blob([result.optimizedSchedule], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'optimized-schedule.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);
  };

  const handleClose = () => {
    onOpenChange(false);
    // Reset state after a delay to allow for closing animation
    setTimeout(() => {
        setResult(null);
        setPreferences("");
        setConstraints("");
    }, 300);
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Smart Scheduler Assistant</DialogTitle>
          <DialogDescription>
            Let AI optimize your schedule. Describe your preferences and any constraints you have.
          </DialogDescription>
        </DialogHeader>
        
        {!result ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="preferences">Preferences</Label>
                <Textarea
                  id="preferences"
                  placeholder="e.g., Prefer studying in the morning, like to have long breaks for lunch, no classes after 6 PM..."
                  value={preferences}
                  onChange={(e) => setPreferences(e.target.value)}
                  className="h-40"
                  disabled={isLoading}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="constraints">Constraints</Label>
                <Textarea
                  id="constraints"
                  placeholder="e.g., Mandatory team practice Tuesdays 4-6 PM, work shifts on weekends, doctor's appointment Friday at 1 PM..."
                  value={constraints}
                  onChange={(e) => setConstraints(e.target.value)}
                  className="h-40"
                  disabled={isLoading}
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={handleClose} disabled={isLoading}>Cancel</Button>
              <Button onClick={handleGenerateClick} disabled={isLoading || !preferences || !constraints}>
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                Generate Schedule
              </Button>
            </DialogFooter>
          </>
        ) : (
          <div className="py-4 space-y-4 max-h-[60vh] overflow-y-auto">
            <Card>
                <CardHeader>
                    <CardTitle>Summary of Changes</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground">{result.summary}</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Optimized Schedule (.ics)</CardTitle>
                </CardHeader>
                <CardContent>
                    <Textarea readOnly value={result.optimizedSchedule} className="h-48 font-mono text-xs" />
                </CardContent>
            </Card>
            <DialogFooter>
                <Button type="button" variant="outline" onClick={handleClose}>Close</Button>
                <Button onClick={handleDownloadIcs}>
                    <Download className="mr-2 h-4 w-4"/>
                    Download .ics File
                </Button>
            </DialogFooter>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
