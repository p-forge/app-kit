// Simple in-memory storage for time tracking MVP
// Using localStorage for persistence in browser

export interface TimeEntry {
  id: string;
  description: string;
  category: string;
  subcategory: string;
  duration: number; // in hours
  date: string; // ISO date string
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  subcategories: string[];
}

// Default categories
const DEFAULT_CATEGORIES: Category[] = [
  {
    id: "client-projects",
    name: "Client Projects",
    subcategories: ["Consulting", "Implementation", "Support"],
  },
  {
    id: "thought-leadership",
    name: "Thought Leadership",
    subcategories: ["Articles", "Speaking", "Research"],
  },
  {
    id: "business-development",
    name: "Business Development",
    subcategories: ["Prospecting", "Proposals", "Networking"],
  },
  {
    id: "admin",
    name: "Admin",
    subcategories: ["Email", "Planning", "Other"],
  },
];

const STORAGE_KEYS = {
  ENTRIES: "time-tracker-entries",
  CATEGORIES: "time-tracker-categories",
};

export const storage = {
  // Time Entries
  getEntries(): TimeEntry[] {
    if (typeof window === "undefined") return [];
    const data = localStorage.getItem(STORAGE_KEYS.ENTRIES);
    return data ? JSON.parse(data) : [];
  },

  saveEntry(entry: Omit<TimeEntry, "id" | "createdAt">): TimeEntry {
    const entries = this.getEntries();
    const newEntry: TimeEntry = {
      ...entry,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    entries.push(newEntry);
    localStorage.setItem(STORAGE_KEYS.ENTRIES, JSON.stringify(entries));
    return newEntry;
  },

  deleteEntry(id: string): void {
    const entries = this.getEntries().filter((e) => e.id !== id);
    localStorage.setItem(STORAGE_KEYS.ENTRIES, JSON.stringify(entries));
  },

  clearAllEntries(): void {
    localStorage.setItem(STORAGE_KEYS.ENTRIES, JSON.stringify([]));
  },

  // Categories
  getCategories(): Category[] {
    if (typeof window === "undefined") return DEFAULT_CATEGORIES;
    const data = localStorage.getItem(STORAGE_KEYS.CATEGORIES);
    return data ? JSON.parse(data) : DEFAULT_CATEGORIES;
  },

  saveCategories(categories: Category[]): void {
    localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
  },

  addSubcategory(categoryId: string, subcategory: string): void {
    const categories = this.getCategories();
    const category = categories.find((c) => c.id === categoryId);
    if (category && !category.subcategories.includes(subcategory)) {
      category.subcategories.push(subcategory);
      this.saveCategories(categories);
    }
  },
};

// Report generation utilities
export interface ReportData {
  totalHours: number;
  byCategory: {
    [category: string]: {
      total: number;
      bySubcategory: {
        [subcategory: string]: number;
      };
    };
  };
}

export function generateReport(
  entries: TimeEntry[],
  startDate?: string,
  endDate?: string
): ReportData {
  let filteredEntries = entries;

  // Filter by date range if provided
  if (startDate) {
    filteredEntries = filteredEntries.filter((e) => e.date >= startDate);
  }
  if (endDate) {
    filteredEntries = filteredEntries.filter((e) => e.date <= endDate);
  }

  const report: ReportData = {
    totalHours: 0,
    byCategory: {},
  };

  filteredEntries.forEach((entry) => {
    // Add to total
    report.totalHours += entry.duration;

    // Initialize category if needed
    if (!report.byCategory[entry.category]) {
      report.byCategory[entry.category] = {
        total: 0,
        bySubcategory: {},
      };
    }

    // Add to category total
    report.byCategory[entry.category].total += entry.duration;

    // Add to subcategory
    if (!report.byCategory[entry.category].bySubcategory[entry.subcategory]) {
      report.byCategory[entry.category].bySubcategory[entry.subcategory] = 0;
    }
    report.byCategory[entry.category].bySubcategory[entry.subcategory] +=
      entry.duration;
  });

  return report;
}
