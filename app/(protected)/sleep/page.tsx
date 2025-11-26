"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SleepDiaryForm } from "@/components/sleep-diary-form";
import { SleepChart } from "@/components/sleep-chart";
import { getRecentSleepEntries, calculateHoursSlept } from "@/lib/sleep-tracker/storage";
import { getRecommendedModule, educationalModules } from "@/lib/sleep-tracker/education";
import { SleepStats, EducationalModule } from "@/lib/sleep-tracker/types";
import { RefreshCw } from "lucide-react";

export default function SleepTrackerPage() {
  const [sleepStats, setSleepStats] = useState<SleepStats[]>([]);
  const [recommendation, setRecommendation] = useState<EducationalModule | null>(null);
  const [selectedModule, setSelectedModule] = useState<EducationalModule | null>(null);
  const [showForm, setShowForm] = useState(true);

  const loadData = () => {
    const entries = getRecentSleepEntries(7);

    const stats: SleepStats[] = entries.map((entry) => ({
      date: entry.date,
      hoursSlept: calculateHoursSlept(entry.bedtime, entry.wakeTime),
      quality: entry.quality,
    }));

    setSleepStats(stats);

    // Calculate average quality for recommendation
    if (stats.length > 0) {
      const avgQuality = stats.reduce((sum, s) => sum + s.quality, 0) / stats.length;
      const recommendedModule = getRecommendedModule(avgQuality);
      setRecommendation(recommendedModule);
    } else {
      setRecommendation(null);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleFormSuccess = () => {
    loadData();
  };

  const avgHours =
    sleepStats.length > 0
      ? (sleepStats.reduce((sum, s) => sum + s.hoursSlept, 0) / sleepStats.length).toFixed(1)
      : "0";

  const avgQuality =
    sleepStats.length > 0
      ? (sleepStats.reduce((sum, s) => sum + s.quality, 0) / sleepStats.length).toFixed(1)
      : "0";

  return (
    <div className="container mx-auto space-y-6 p-4 md:p-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Nurse Sleep Tracker</h1>
          <p className="text-muted-foreground">Track your sleep and improve your rest quality</p>
        </div>
        <Button variant="outline" size="icon" onClick={loadData} title="Refresh data">
          <RefreshCw className="h-4 w-4" />
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Avg. Hours Slept</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgHours} hrs</div>
            <p className="text-xs text-muted-foreground">Last 7 days</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Avg. Sleep Quality</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgQuality}/5</div>
            <p className="text-xs text-muted-foreground">Last 7 days</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Entries Logged</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{sleepStats.length}</div>
            <p className="text-xs text-muted-foreground">Last 7 days</p>
          </CardContent>
        </Card>
      </div>

      {/* Recommendation Alert */}
      {recommendation && (
        <Card className="border-yellow-500 bg-yellow-500/10">
          <CardHeader>
            <CardTitle className="text-lg">Recommended for You</CardTitle>
            <CardDescription>
              Your recent sleep quality is below average. We recommend this educational module:
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <h3 className="font-semibold">{recommendation.title}</h3>
              <p className="text-sm text-muted-foreground">{recommendation.description}</p>
              <Button
                variant="default"
                size="sm"
                onClick={() => setSelectedModule(recommendation)}
              >
                Read Now
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Charts */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Hours Slept</CardTitle>
            <CardDescription>Daily sleep duration (last 7 days)</CardDescription>
          </CardHeader>
          <CardContent>
            <SleepChart data={sleepStats.slice().reverse()} type="hours" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sleep Quality</CardTitle>
            <CardDescription>Daily quality ratings (last 7 days)</CardDescription>
          </CardHeader>
          <CardContent>
            <SleepChart data={sleepStats.slice().reverse()} type="quality" />
          </CardContent>
        </Card>
      </div>

      {/* Form Toggle */}
      <div className="flex justify-center">
        <Button variant="outline" onClick={() => setShowForm(!showForm)}>
          {showForm ? "Hide" : "Show"} Sleep Diary Form
        </Button>
      </div>

      {/* Sleep Diary Form */}
      {showForm && <SleepDiaryForm onSuccess={handleFormSuccess} />}

      {/* Educational Modules */}
      <div>
        <h2 className="mb-4 text-2xl font-bold">Educational Resources</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {educationalModules.map((module) => (
            <Card key={module.id} className="cursor-pointer hover:bg-accent" onClick={() => setSelectedModule(module)}>
              <CardHeader>
                <CardTitle className="text-base">{module.title}</CardTitle>
                <CardDescription>{module.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="ghost" size="sm">
                  Read More →
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Educational Module Modal */}
      {selectedModule && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setSelectedModule(null)}
        >
          <Card
            className="max-h-[80vh] w-full max-w-3xl overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle>{selectedModule.title}</CardTitle>
                  <CardDescription>{selectedModule.description}</CardDescription>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setSelectedModule(null)}>
                  ✕
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-wrap">
                {selectedModule.content}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
