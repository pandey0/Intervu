"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { X, Plus, Save } from "lucide-react";
import { updateAvailabilityAction } from "@/server/actions/panelist-availability.action"; // Logic needed

export function AvailabilityForm({ token, existingSlots }: { token: string, existingSlots: string[] }) {
  // Simple array of ISO strings for now
  const [slots, setSlots] = useState<string[]>(existingSlots || []);
  const [newDate, setNewDate] = useState("");
  const [newTime, setNewTime] = useState("");

  const addSlot = () => {
    if (!newDate || !newTime) return;
    // Combine to ISO string
    const iso = new Date(`${newDate}T${newTime}`).toISOString();
    setSlots([...slots, iso]);
    setNewDate(""); // Reset inputs
  };

  const removeSlot = (index: number) => {
    const next = [...slots];
    next.splice(index, 1);
    setSlots(next);
  };

  const handleSave = async () => {
    await updateAvailabilityAction(token, slots);
    alert("Availability Saved!");
  };

  return (
    <div className="space-y-6">
      {/* 1. Add New Slot */}
      <div className="flex gap-4 items-end bg-slate-50 p-4 rounded-lg border">
        <div className="grid gap-2">
          <label className="text-sm font-medium">Date</label>
          <Input 
            type="date" 
            value={newDate} 
            onChange={(e) => setNewDate(e.target.value)} 
          />
        </div>
        <div className="grid gap-2">
          <label className="text-sm font-medium">Time</label>
          <Input 
            type="time" 
            value={newTime} 
            onChange={(e) => setNewTime(e.target.value)} 
          />
        </div>
        <Button onClick={addSlot} variant="secondary">
          <Plus className="mr-2 h-4 w-4" /> Add
        </Button>
      </div>

      {/* 2. List of Slots */}
      <div className="grid grid-cols-2 gap-4">
        {slots.map((slot, i) => (
          <div key={i} className="flex items-center justify-between p-3 border rounded-md shadow-sm">
            <span className="text-sm font-mono text-slate-600">
              {new Date(slot).toLocaleString()}
            </span>
            <button onClick={() => removeSlot(i)} className="text-red-400 hover:text-red-600">
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>

      {/* 3. Save Button */}
      <div className="pt-4 border-t">
        <Button onClick={handleSave} className="w-full" size="lg">
          <Save className="mr-2 h-4 w-4" /> Update Availability
        </Button>
      </div>
    </div>
  );
}