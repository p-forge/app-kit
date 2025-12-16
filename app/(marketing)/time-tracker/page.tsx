"use client";

import { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TimeEntryForm } from "@/components/time-tracker/time-entry-form";
import { TimeReport } from "@/components/time-tracker/time-report";
import { storage, type Category } from "@/lib/time-tracker/storage";

export default function TimeTrackerPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    // Load categories from storage
    setCategories(storage.getCategories());
  }, [refreshKey]);

  const handleEntryAdded = () => {
    // Trigger refresh to update categories if new subcategories were added
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Time Tracker MVP</h1>
          <p className="text-muted-foreground">
            Track your time across projects and generate reports
          </p>
        </div>

        <Tabs defaultValue="entry" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="entry">Log Time</TabsTrigger>
            <TabsTrigger value="report">View Reports</TabsTrigger>
          </TabsList>

          <TabsContent value="entry" className="mt-6">
            <TimeEntryForm
              categories={categories}
              onEntryAdded={handleEntryAdded}
            />
          </TabsContent>

          <TabsContent value="report" className="mt-6">
            <TimeReport key={refreshKey} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
