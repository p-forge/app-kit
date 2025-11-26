"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SleepEntry, SleepFactor } from "@/lib/sleep-tracker/types";
import { saveSleepEntry } from "@/lib/sleep-tracker/storage";

const sleepFactors: { value: SleepFactor; label: string }[] = [
  { value: "stress", label: "Stress" },
  { value: "noise", label: "Noise" },
  { value: "caffeine", label: "Caffeine" },
  { value: "exercise", label: "Exercise" },
  { value: "alcohol", label: "Alcohol" },
  { value: "screen_time", label: "Screen Time" },
];

interface SleepDiaryFormProps {
  onSuccess?: () => void;
}

export function SleepDiaryForm({ onSuccess }: SleepDiaryFormProps) {
  const today = new Date().toISOString().split("T")[0];

  const [date, setDate] = useState(today);
  const [bedtime, setBedtime] = useState("");
  const [wakeTime, setWakeTime] = useState("");
  const [quality, setQuality] = useState(3);
  const [notes, setNotes] = useState("");
  const [selectedFactors, setSelectedFactors] = useState<SleepFactor[]>([]);

  const handleFactorToggle = (factor: SleepFactor) => {
    setSelectedFactors((prev) =>
      prev.includes(factor) ? prev.filter((f) => f !== factor) : [...prev, factor]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    try {
      // Combine date with times to create full datetime strings
      const bedtimeDateTime = `${date}T${bedtime}:00`;
      const wakeTimeDateTime = `${date}T${wakeTime}:00`;

      const entry: SleepEntry = {
        id: `${date}-${Date.now()}`,
        date,
        bedtime: bedtimeDateTime,
        wakeTime: wakeTimeDateTime,
        quality,
        notes,
        factors: selectedFactors,
      };

      saveSleepEntry(entry);

      // Reset form
      setDate(today);
      setBedtime("");
      setWakeTime("");
      setQuality(3);
      setNotes("");
      setSelectedFactors([]);

      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      console.error("Failed to save sleep entry:", error);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Sleep Diary Entry</CardTitle>
        <CardDescription>Record your daily sleep information</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="date">Date</Label>
            <Input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
              max={today}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="bedtime">Bedtime</Label>
              <Input
                id="bedtime"
                type="time"
                value={bedtime}
                onChange={(e) => setBedtime(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="wakeTime">Wake-up Time</Label>
              <Input
                id="wakeTime"
                type="time"
                value={wakeTime}
                onChange={(e) => setWakeTime(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="quality">Sleep Quality: {quality}/5</Label>
            <Input
              id="quality"
              type="range"
              min="1"
              max="5"
              value={quality}
              onChange={(e) => setQuality(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Poor</span>
              <span>Fair</span>
              <span>Good</span>
              <span>Very Good</span>
              <span>Excellent</span>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Factors Affecting Sleep</Label>
            <div className="grid grid-cols-2 gap-2">
              {sleepFactors.map((factor) => (
                <button
                  key={factor.value}
                  type="button"
                  onClick={() => handleFactorToggle(factor.value)}
                  className={`rounded-md border px-3 py-2 text-sm transition-colors ${
                    selectedFactors.includes(factor.value)
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-input bg-background hover:bg-accent hover:text-accent-foreground"
                  }`}
                >
                  {factor.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes (Optional)</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Any additional notes about your sleep..."
              rows={3}
            />
          </div>

          <Button type="submit" className="w-full">
            Save Sleep Entry
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
