"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface TimeEntry {
  id: string;
  projectName: string;
  startTime: Date;
  endTime: Date | null;
  duration: number; // in seconds
  isRunning: boolean;
}

export default function TimeTrackerPage() {
  const [entries, setEntries] = useState<TimeEntry[]>([]);
  const [currentEntry, setCurrentEntry] = useState<TimeEntry | null>(null);
  const [projectName, setProjectName] = useState("");
  const [manualStart, setManualStart] = useState("");
  const [manualEnd, setManualEnd] = useState("");
  const [manualDuration, setManualDuration] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [timerTick, setTimerTick] = useState(0);

  // Load entries from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("timeEntries");
    if (stored) {
      const parsed = JSON.parse(stored);
      setEntries(
        parsed.map((e: any) => ({
          ...e,
          startTime: new Date(e.startTime),
          endTime: e.endTime ? new Date(e.endTime) : null,
        }))
      );
    }

    // Check for daily reminder
    checkDailyReminder();
  }, []);

  // Save entries to localStorage whenever they change
  useEffect(() => {
    if (entries.length > 0) {
      localStorage.setItem("timeEntries", JSON.stringify(entries));
    }
  }, [entries]);

  // Timer tick for running entry
  useEffect(() => {
    if (currentEntry) {
      const interval = setInterval(() => {
        setTimerTick((t) => t + 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [currentEntry]);

  const checkDailyReminder = () => {
    const lastCheck = localStorage.getItem("lastReminderCheck");
    const today = new Date().toDateString();

    if (lastCheck !== today) {
      const stored = localStorage.getItem("timeEntries");
      const todayEntries = stored
        ? JSON.parse(stored).filter((e: any) => {
            const entryDate = new Date(e.startTime).toDateString();
            return entryDate === today;
          })
        : [];

      if (todayEntries.length === 0) {
        console.log("⏰ DAILY REMINDER: No time entries logged today!");
        alert("⏰ Daily Reminder: You haven't logged any time today!");
      }

      localStorage.setItem("lastReminderCheck", today);
    }
  };

  const startTimer = () => {
    if (!projectName.trim()) {
      alert("Please enter a project name");
      return;
    }

    const entry: TimeEntry = {
      id: Date.now().toString(),
      projectName: projectName.trim(),
      startTime: new Date(),
      endTime: null,
      duration: 0,
      isRunning: true,
    };

    setCurrentEntry(entry);
    setProjectName("");
  };

  const stopTimer = () => {
    if (!currentEntry) return;

    const endTime = new Date();
    const duration = Math.floor(
      (endTime.getTime() - currentEntry.startTime.getTime()) / 1000
    );

    const completedEntry: TimeEntry = {
      ...currentEntry,
      endTime,
      duration,
      isRunning: false,
    };

    setEntries([completedEntry, ...entries]);
    setCurrentEntry(null);
    setTimerTick(0);
  };

  const addManualEntry = () => {
    if (!projectName.trim()) {
      alert("Please enter a project name");
      return;
    }

    let startTime: Date;
    let endTime: Date;
    let duration: number;

    if (manualStart && manualEnd) {
      startTime = new Date(manualStart);
      endTime = new Date(manualEnd);
      duration = Math.floor((endTime.getTime() - startTime.getTime()) / 1000);
    } else if (manualStart && manualDuration) {
      startTime = new Date(manualStart);
      const durationMinutes = parseFloat(manualDuration);
      duration = durationMinutes * 60;
      endTime = new Date(startTime.getTime() + duration * 1000);
    } else {
      alert("Please provide either start/end times or start time and duration");
      return;
    }

    if (duration <= 0) {
      alert("Invalid time range");
      return;
    }

    const entry: TimeEntry = {
      id: Date.now().toString(),
      projectName: projectName.trim(),
      startTime,
      endTime,
      duration,
      isRunning: false,
    };

    setEntries([entry, ...entries]);
    setProjectName("");
    setManualStart("");
    setManualEnd("");
    setManualDuration("");
  };

  const deleteEntry = (id: string) => {
    setEntries(entries.filter((e) => e.id !== id));
  };

  const startEdit = (entry: TimeEntry) => {
    setEditingId(entry.id);
    setProjectName(entry.projectName);
    setManualStart(entry.startTime.toISOString().slice(0, 16));
    setManualEnd(entry.endTime?.toISOString().slice(0, 16) || "");
  };

  const saveEdit = () => {
    if (!editingId || !projectName.trim() || !manualStart || !manualEnd) {
      alert("Please fill in all fields");
      return;
    }

    const startTime = new Date(manualStart);
    const endTime = new Date(manualEnd);
    const duration = Math.floor((endTime.getTime() - startTime.getTime()) / 1000);

    if (duration <= 0) {
      alert("Invalid time range");
      return;
    }

    setEntries(
      entries.map((e) =>
        e.id === editingId
          ? { ...e, projectName: projectName.trim(), startTime, endTime, duration }
          : e
      )
    );

    setEditingId(null);
    setProjectName("");
    setManualStart("");
    setManualEnd("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setProjectName("");
    setManualStart("");
    setManualEnd("");
  };

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours}h ${minutes}m ${secs}s`;
  };

  const getCurrentDuration = () => {
    if (!currentEntry) return 0;
    return Math.floor((Date.now() - currentEntry.startTime.getTime()) / 1000);
  };

  const getTodayTotal = () => {
    const today = new Date().toDateString();
    const todayEntries = entries.filter(
      (e) => e.startTime.toDateString() === today
    );
    const totalSeconds = todayEntries.reduce((sum, e) => sum + e.duration, 0);
    return totalSeconds;
  };

  const getTrackedHours = () => {
    return getTodayTotal() / 3600;
  };

  const getUntrackedHours = () => {
    return Math.max(0, 8 - getTrackedHours());
  };

  return (
    <div className="container mx-auto p-4 max-w-4xl">
      <h1 className="text-3xl font-bold mb-6">Time Tracker MVP</h1>

      {/* Timer Section */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Active Timer</CardTitle>
        </CardHeader>
        <CardContent>
          {!currentEntry ? (
            <div className="space-y-4">
              <Input
                type="text"
                placeholder="Project name"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
              />
              <Button onClick={startTimer} className="w-full">
                Start Timer
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="text-xl font-mono">
                {currentEntry.projectName}
              </div>
              <div className="text-3xl font-mono">
                {formatDuration(getCurrentDuration())}
              </div>
              <Button onClick={stopTimer} variant="destructive" className="w-full">
                Stop Timer
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Manual Entry Section */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>
            {editingId ? "Edit Entry" : "Add Manual Entry"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Input
              type="text"
              placeholder="Project name"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
            />
            <Input
              type="datetime-local"
              placeholder="Start time"
              value={manualStart}
              onChange={(e) => setManualStart(e.target.value)}
            />
            <Input
              type="datetime-local"
              placeholder="End time"
              value={manualEnd}
              onChange={(e) => setManualEnd(e.target.value)}
            />
            <div className="text-sm text-gray-500">
              Or enter duration in minutes:
            </div>
            <Input
              type="number"
              placeholder="Duration (minutes)"
              value={manualDuration}
              onChange={(e) => setManualDuration(e.target.value)}
              disabled={!!manualEnd}
            />
            {editingId ? (
              <div className="flex gap-2">
                <Button onClick={saveEdit} className="flex-1">
                  Save
                </Button>
                <Button onClick={cancelEdit} variant="outline" className="flex-1">
                  Cancel
                </Button>
              </div>
            ) : (
              <Button onClick={addManualEntry} className="w-full">
                Add Entry
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* End of Day Summary */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Today's Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span>Tracked Time:</span>
              <span className="font-mono font-bold">
                {getTrackedHours().toFixed(2)} hours
              </span>
            </div>
            <div className="flex justify-between">
              <span>Untracked Time (8h day):</span>
              <span className="font-mono font-bold">
                {getUntrackedHours().toFixed(2)} hours
              </span>
            </div>
            <div className="flex justify-between text-lg font-bold">
              <span>Total:</span>
              <span className="font-mono">8.00 hours</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Time Entries List */}
      <Card>
        <CardHeader>
          <CardTitle>Time Entries</CardTitle>
        </CardHeader>
        <CardContent>
          {entries.length === 0 ? (
            <div className="text-gray-500 text-center py-8">
              No time entries yet. Start tracking!
            </div>
          ) : (
            <div className="space-y-4">
              {entries.map((entry) => (
                <div
                  key={entry.id}
                  className="border rounded p-4 flex justify-between items-start"
                >
                  <div>
                    <div className="font-bold">{entry.projectName}</div>
                    <div className="text-sm text-gray-600">
                      {entry.startTime.toLocaleString()} -{" "}
                      {entry.endTime?.toLocaleString()}
                    </div>
                    <div className="font-mono mt-1">
                      {formatDuration(entry.duration)}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => startEdit(entry)}
                      variant="outline"
                      size="sm"
                    >
                      Edit
                    </Button>
                    <Button
                      onClick={() => deleteEntry(entry.id)}
                      variant="destructive"
                      size="sm"
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
