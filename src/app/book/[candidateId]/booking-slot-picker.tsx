"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { bookSlotAction } from "@/server/actions/booking.action";
import { Loader2, CheckCircle } from "lucide-react";
import { format } from "date-fns";

export function BookingSlotPicker({ candidateId, programId, slots }: any) {
  const [loading, setLoading] = useState<string | null>(null); // Stores the slot being booked
  const [success, setSuccess] = useState(false);

  const handleBook = async (slot: string) => {
    setLoading(slot);
    const result = await bookSlotAction(candidateId, programId, slot);
    
    if (result.success) {
      setSuccess(true);
    } else {
      alert(result.error);
      setLoading(null);
    }
  };

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center py-8 space-y-4 animate-in fade-in zoom-in">
        <div className="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center text-green-600">
          <CheckCircle className="h-8 w-8" />
        </div>
        <div className="text-center">
          <h3 className="text-xl font-bold">Confirmed!</h3>
          <p className="text-slate-500">Check your email for the calendar invite.</p>
        </div>
      </div>
    );
  }

  // Group slots by Date for better UI
  // (Simple list for MVP, but grouping is better UX)
  return (
    <div className="grid grid-cols-2 gap-3 max-h-[400px] overflow-y-auto pr-2">
      {slots.map((slot: string) => (
        <Button
          key={slot}
          variant="outline"
          className="justify-start"
          disabled={!!loading}
          onClick={() => handleBook(slot)}
        >
          {loading === slot ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : null}
          {format(new Date(slot), "MMM d, h:mm a")}
        </Button>
      ))}
    </div>
  );
}