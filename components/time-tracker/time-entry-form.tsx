"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { storage, type Category } from "@/lib/time-tracker/storage";

interface TimeEntryFormProps {
  categories: Category[];
  onEntryAdded: () => void;
}

export function TimeEntryForm({ categories, onEntryAdded }: TimeEntryFormProps) {
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [subcategory, setSubcategory] = useState("");
  const [duration, setDuration] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [newSubcategory, setNewSubcategory] = useState("");
  const [showAddSubcategory, setShowAddSubcategory] = useState(false);

  const selectedCategory = categories.find((c) => c.id === category);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!description || !category || !subcategory || !duration || !date) {
      alert("Please fill in all fields");
      return;
    }

    const durationNum = parseFloat(duration);
    if (isNaN(durationNum) || durationNum <= 0) {
      alert("Please enter a valid duration");
      return;
    }

    storage.saveEntry({
      description,
      category,
      subcategory,
      duration: durationNum,
      date,
    });

    // Reset form
    setDescription("");
    setSubcategory("");
    setDuration("");
    setNewSubcategory("");
    setShowAddSubcategory(false);

    onEntryAdded();
  };

  const handleAddSubcategory = () => {
    if (newSubcategory && category) {
      storage.addSubcategory(category, newSubcategory);
      setSubcategory(newSubcategory);
      setNewSubcategory("");
      setShowAddSubcategory(false);
      onEntryAdded(); // Refresh to show new subcategory
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Log Time Entry</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="description">Task Description</Label>
            <Input
              id="description"
              placeholder="e.g., Client project A - article writing"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <select
              id="category"
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                setSubcategory("");
              }}
              className="w-full h-10 rounded-md border border-input bg-background px-3 py-2"
            >
              <option value="">Select category...</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {selectedCategory && (
            <div className="space-y-2">
              <Label htmlFor="subcategory">Subcategory</Label>
              <select
                id="subcategory"
                value={subcategory}
                onChange={(e) => setSubcategory(e.target.value)}
                className="w-full h-10 rounded-md border border-input bg-background px-3 py-2"
              >
                <option value="">Select subcategory...</option>
                {selectedCategory.subcategories.map((sub) => (
                  <option key={sub} value={sub}>
                    {sub}
                  </option>
                ))}
              </select>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setShowAddSubcategory(!showAddSubcategory)}
                className="mt-2"
              >
                {showAddSubcategory ? "Cancel" : "+ Add New Subcategory"}
              </Button>

              {showAddSubcategory && (
                <div className="flex gap-2 mt-2">
                  <Input
                    placeholder="New subcategory name"
                    value={newSubcategory}
                    onChange={(e) => setNewSubcategory(e.target.value)}
                  />
                  <Button type="button" onClick={handleAddSubcategory}>
                    Add
                  </Button>
                </div>
              )}
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="duration">Duration (hours)</Label>
              <Input
                id="duration"
                type="number"
                step="0.25"
                placeholder="e.g., 2.5"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
          </div>

          <Button type="submit" className="w-full">
            Log Time Entry
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
