"use server";
import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function updateAvailabilityAction(token: string, slots: string[]) {
  await db.programPanelist.update({
    where: { accessToken: token },
    data: { availableSlots: slots }
  });
  revalidatePath(`/availability/${token}`);
}