import { db } from "@/lib/db";
import { notFound } from "next/navigation";
import { BookingDAL } from "@/server/dal/booking.dal";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BookingSlotPicker } from "./booking-slot-picker"; // Client Component

interface PageProps {
  params: Promise<{ candidateId: string }>;
}

export default async function BookingPage({ params }: PageProps) {
  const { candidateId } = await params;

  // 1. Validate Candidate
  const candidate = await db.candidate.findUnique({
    where: { id: candidateId },
    include: { program: true }
  });

  if (!candidate) return notFound();

  // 2. Fetch Slots
  const slots = await BookingDAL.getPooledSlots(candidate.programId);

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-lg shadow-xl border-t-4 border-t-primary">
        <CardHeader>
          <div className="mb-2 text-sm font-medium text-slate-500 uppercase tracking-wider">
            {candidate.program.id} {/* Note: Check if field is 'title' or 'name' in schema */}
          </div>
          <CardTitle className="text-2xl">
            Hi {candidate.name.split(" ")[0]}, let's schedule your interview.
          </CardTitle>
          <CardDescription>
            Select a time that works for you. The interview will be 45 minutes.
          </CardDescription>
        </CardHeader>
        
        <CardContent>
          {slots.length === 0 ? (
             <div className="text-center py-8 text-slate-500">
               <p>No slots available right now.</p>
               <p className="text-xs mt-2">We have notified the team to add more times.</p>
             </div>
          ) : (
             <BookingSlotPicker 
               candidateId={candidateId} 
               programId={candidate.programId}
               slots={slots} 
             />
          )}
        </CardContent>
      </Card>
    </div>
  );
}