"use server";

import { z } from "zod";
import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

const inviteSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  programId: z.string(),
  // Optional: expertise tags
  expertise: z.string().optional(), // Comma separated "React, Node"
});

export async function invitePanelistAction(formData: FormData) {
  const rawData = {
    name: formData.get("name"),
    email: formData.get("email"),
    programId: formData.get("programId"),
    expertise: formData.get("expertise"),
  };

  const validation = inviteSchema.safeParse(rawData);
  if (!validation.success) return { error: "Invalid input" };

  const { name, email, programId, expertise } = validation.data;

  try {
    await db.$transaction(async (tx) => {
      // 1. Upsert Panelist (Create if new, update if exists)
      const panelist = await tx.panelist.upsert({
        where: { email },
        update: { name },
        create: { 
          name, 
          email,
          expertise: expertise ? expertise.split(",").map(s => s.trim()) : []
        }
      });

      // 2. Link to Program (Create ProgramPanelist entry)
      // This automatically generates the 'accessToken' via default(cuid()) in Schema
      const programPanelist = await tx.programPanelist.create({
        data: {
          programId,
          panelistId: panelist.id,
          // accessToken is auto-generated
        }
      });

      // 3. MOCK EMAIL SENDING
      const magicLink = `${process.env.NEXT_PUBLIC_APP_URL}/availability/${programPanelist.accessToken}`;
      console.log(`📧 SENDING EMAIL TO ${email}:`);
      console.log(`"Hi ${name}, please set your availability here: ${magicLink}"`);
    });

    revalidatePath(`/programs/${programId}`);
    return { success: true };

  } catch (error) {
    console.error("Invite Error:", error);
    // Unique constraint failed means they are already in THIS program
    return { error: "Panelist already invited to this program." };
  }
}