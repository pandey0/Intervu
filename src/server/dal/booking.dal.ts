import { db } from "@/lib/db";

export const BookingDAL = {
  // 1. Get all unique slots for a Program
  getPooledSlots: async (programId: string) => {
    // Fetch all panelists for this program
    const programPanelists = await db.programPanelist.findMany({
      where: { programId },
      select: { availableSlots: true }
    });

    // Merge logic: ["10:00", "12:00"] + ["12:00", "14:00"] -> ["10:00", "12:00", "14:00"]
    const allSlots = new Set<string>();
    
    programPanelists.forEach(pp => {
      const slots = (pp.availableSlots as string[]) || [];
      slots.forEach(slot => allSlots.add(slot));
    });

    // Return sorted array
    return Array.from(allSlots).sort();
  },

  // 2. Find a random panelist available at this specific time
  getAvailablePanelist: async (programId: string, slotTime: string) => {
    // In a real app, use raw SQL for JSONB containment for performance.
    // For MVP, we fetch and filter (fine for <100 panelists).
    const candidates = await db.programPanelist.findMany({
      where: { programId },
      select: { id: true, panelistId: true, availableSlots: true }
    });

    // Filter in memory
    const availablePanelists = candidates.filter(pp => {
      const slots = (pp.availableSlots as string[]) || [];
      return slots.includes(slotTime);
    });

    if (availablePanelists.length === 0) return null;

    // Load Balancing: Pick a random one (or least busy in V2)
    const randomIndex = Math.floor(Math.random() * availablePanelists.length);
    return availablePanelists[randomIndex];
  }
};