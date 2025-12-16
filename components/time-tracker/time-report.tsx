"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  storage,
  generateReport,
  type TimeEntry,
  type ReportData,
} from "@/lib/time-tracker/storage";

export function TimeReport() {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [report, setReport] = useState<ReportData | null>(null);
  const [entries, setEntries] = useState<TimeEntry[]>([]);

  const handleGenerateReport = () => {
    const allEntries = storage.getEntries();
    setEntries(allEntries);
    const reportData = generateReport(allEntries, startDate, endDate);
    setReport(reportData);
    console.log("Report generated:", reportData);
  };

  const handleDeleteEntry = (id: string) => {
    if (confirm("Are you sure you want to delete this entry?")) {
      storage.deleteEntry(id);
      handleGenerateReport(); // Refresh report
    }
  };

  const filteredEntries = entries.filter((entry) => {
    if (startDate && entry.date < startDate) return false;
    if (endDate && entry.date > endDate) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Generate Report</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="start-date">Start Date (optional)</Label>
                <Input
                  id="start-date"
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="end-date">End Date (optional)</Label>
                <Input
                  id="end-date"
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </div>
            </div>

            <Button onClick={handleGenerateReport} className="w-full">
              Generate Report
            </Button>
          </div>
        </CardContent>
      </Card>

      {report && (
        <Card>
          <CardHeader>
            <CardTitle>Time Report Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <span className="text-lg font-semibold">Total Hours:</span>
                <span className="text-2xl font-bold">
                  {report.totalHours.toFixed(2)}h
                </span>
              </div>

              <Separator />

              <div className="space-y-4">
                {Object.entries(report.byCategory).map(
                  ([categoryName, categoryData]) => (
                    <div key={categoryName} className="space-y-2">
                      <div className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                        <span className="font-semibold">{categoryName}</span>
                        <span className="font-semibold">
                          {categoryData.total.toFixed(2)}h
                        </span>
                      </div>

                      <div className="ml-4 space-y-1">
                        {Object.entries(categoryData.bySubcategory).map(
                          ([subcategoryName, hours]) => (
                            <div
                              key={subcategoryName}
                              className="flex items-center justify-between p-2 text-sm"
                            >
                              <span className="text-muted-foreground">
                                {subcategoryName}
                              </span>
                              <span>{hours.toFixed(2)}h</span>
                            </div>
                          )
                        )}
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {filteredEntries.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Time Entries</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {filteredEntries.map((entry) => (
                <div
                  key={entry.id}
                  className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex-1 space-y-1">
                    <p className="font-medium">{entry.description}</p>
                    <p className="text-sm text-muted-foreground">
                      {entry.category} / {entry.subcategory}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="font-semibold">{entry.duration}h</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(entry.date).toLocaleDateString()}
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDeleteEntry(entry.id)}
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
