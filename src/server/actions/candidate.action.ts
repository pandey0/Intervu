"use server";

import { z } from "zod";
import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

const addCandidateSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email"),
  programId: z.string(),
});

export async function addCandidateAction(formData: FormData) {
  const rawData = {
    name: formData.get("name"),
    email: formData.get("email"),
    programId: formData.get("programId"),
  };

  const validation = addCandidateSchema.safeParse(rawData);

  if (!validation.success) {
    return { error: "Invalid input" };
  }

  try {
    await db.candidate.create({
      data: {
        name: validation.data.name,
        email: validation.data.email,
        programId: validation.data.programId,
        status: "DRAFT", // Default starting column
        // resumeUrl is now optional, so we can skip it
      },
    });

    revalidatePath(`/programs/${validation.data.programId}`);
    return { success: true };
    
  } catch (error) {
    console.error(error);
    return { error: "Failed to add candidate" };
    
  }
}
export async function updateCandidateStatus(candidateId: string, newStatus: string, programId: string) {
  try {
    await db.candidate.update({
      where: { id: candidateId },
      data: { 
        status: newStatus as any // Type-casting to Enum
      }
    });

    // If moving to ROUND_1_READY, in the future we will trigger the "Booking Email" here.
    if (newStatus === "ROUND_1_READY") {
       console.log("TODO: Trigger Availability Email to Candidate");
    }

    revalidatePath(`/programs/${programId}`);
    return { success: true };
  } catch (error) {
    console.error("Failed to update status:", error);
    return { error: "Database update failed" };
  }
}