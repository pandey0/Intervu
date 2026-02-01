"use server";

import { z } from "zod";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

// 1. Define the Validation Schema
const roundSchema = z.object({
  name: z.string().min(2, "Round name is required"),
  durationMinutes: z.coerce.number().min(15, "Minimum 15 mins"),
  description: z.string().optional(),
});

const createProgramSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 chars"),
  description: z.string().min(10, "Job description is too short"),
  aiStrictness: z.enum(["LOW", "MEDIUM", "HIGH"]),
  rounds: z.array(roundSchema).min(1, "Add at least one round"),
});

export type CreateProgramInput = z.infer<typeof createProgramSchema>;

export async function createProgramAction(data: CreateProgramInput) {
  // In a real app, get this from the session
  // For MVP, we query the first user we find (Temporary Hack)
  const user = await db.user.findFirst(); 
  if (!user) throw new Error("No user found. Did you seed the DB?");

  try {
    // 2. Database Transaction
    await db.$transaction(async (tx) => {
      
      // Create Program
      const program = await tx.program.create({
        data: {
          title: data.title,
          jobDescription: data.description,
          aiStrictness: data.aiStrictness,
          organizationId: user.organizationId,
          // Add creator as manager
          managers: {
            create: { userId: user.id }
          }
        }
      });

      // Create Rounds (with automatic ordering)
      if (data.rounds.length > 0) {
        await tx.round.createMany({
          data: data.rounds.map((round, index) => ({
            programId: program.id,
            name: round.name,
            durationMinutes: round.durationMinutes,
            description: round.description,
            order: index + 1 // 1, 2, 3...
          }))
        });
      }
    });

  } catch (error) {
    console.error("Failed to create program:", error);
    return { error: "Database error" };
  }

  // 3. Cleanup & Redirect
  revalidatePath("/programs");
  redirect("/programs");
}