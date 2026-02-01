"use server";

import { db } from "@/lib/db";
import { BookingDAL } from "@/server/dal/booking.dal";
import { revalidatePath } from "next/cache";

export async function bookSlotAction(candidateId: string, programId: string, slotTime: string) {
  try {
    // 1. Find a Panelist
    const panelistRef = await BookingDAL.getAvailablePanelist(programId, slotTime);
    
    if (!panelistRef) {
      return { error: "Oh no! This slot was just taken. Please pick another." };
    }

    // 2. Determine which Round this is
    // For MVP, we assume the candidate is in "ROUND_1_READY" -> Booking Round 1.
    // In V2, we query the Candidate's current status to find the active Round ID.
    const candidate = await db.candidate.findUnique({ 
        where: { id: candidateId },
        include: { program: { include: { rounds: true } } }
    });

    if (!candidate) return { error: "Candidate not found" };

    // Simple logic: Find the first round for now
    const round = candidate.program.rounds[0]; 

    // 3. TRANSACTION: Book it
    await db.$transaction(async (tx) => {
      
      // A. Create the Interview
      await tx.interview.create({
        data: {
          candidateId,
          panelistId: panelistRef.panelistId, // The specific human
          roundId: round.id,
          startTime: slotTime,
          // Calculate End Time
          endTime: new Date(new Date(slotTime).getTime() + round.durationMinutes * 60000).toISOString(),
          status: "SCHEDULED",
        }
      });

      // B. Remove the slot from the Panelist's availability
      // We must read the fresh slots first to be safe
      const currentSlots = (panelistRef.availableSlots as string[]) || [];
      const updatedSlots = currentSlots.filter(s => s !== slotTime);

      await tx.programPanelist.update({
        where: { id: panelistRef.id },
        data: { availableSlots: updatedSlots }
      });

      // C. Update Candidate Status
      await tx.candidate.update({
        where: { id: candidateId },
        data: { status: "ROUND_1_READY" } // Or "SCHEDULED"
      });
    });

    return { success: true };

  } catch (error) {
    console.error("Booking Error:", error);
    return { error: "Booking failed. Please try again." };
  }
}