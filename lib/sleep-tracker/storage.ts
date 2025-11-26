"use client";

import { SleepEntry } from "./types";

const STORAGE_KEY = "nurse-sleep-entries";

export function saveSleepEntry(entry: SleepEntry): void {
  try {
    const entries = getSleepEntries();
    const existingIndex = entries.findIndex((e) => e.id === entry.id);

    if (existingIndex >= 0) {
      entries[existingIndex] = entry;
    } else {
      entries.push(entry);
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch (error) {
    console.error("Failed to save sleep entry:", error);
  }
}

export function getSleepEntries(): SleepEntry[] {
  try {
    if (typeof window === "undefined") return [];

    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];

    const entries = JSON.parse(stored) as SleepEntry[];
    // Sort by date descending (most recent first)
    return entries.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  } catch (error) {
    console.error("Failed to get sleep entries:", error);
    return [];
  }
}

export function getRecentSleepEntries(days: number = 7): SleepEntry[] {
  try {
    const entries = getSleepEntries();
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);

    return entries.filter((entry) => new Date(entry.date) >= cutoffDate);
  } catch (error) {
    console.error("Failed to get recent sleep entries:", error);
    return [];
  }
}

export function deleteSleepEntry(id: string): void {
  try {
    const entries = getSleepEntries();
    const filtered = entries.filter((e) => e.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error("Failed to delete sleep entry:", error);
  }
}

export function calculateHoursSlept(bedtime: string, wakeTime: string): number {
  try {
    const bed = new Date(bedtime);
    const wake = new Date(wakeTime);

    let diff = wake.getTime() - bed.getTime();

    // Handle crossing midnight (wake time is before bed time in actual time)
    if (diff < 0) {
      diff += 24 * 60 * 60 * 1000; // Add 24 hours
    }

    const hours = diff / (1000 * 60 * 60);
    return Math.round(hours * 10) / 10; // Round to 1 decimal place
  } catch (error) {
    console.error("Failed to calculate hours slept:", error);
    return 0;
  }
}
