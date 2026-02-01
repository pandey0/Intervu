import { db } from "@/lib/db";

export const CandidateDAL = {
  // Fetch all candidates for a specific program
  getByProgramId: async (programId: string) => {
    return await db.candidate.findMany({
      where: {
        programId: programId,
      },
      orderBy: {
        updatedAt: 'desc',
      },
      select: {
        id: true,
        name: true,
        email: true,
        status: true,
        aiMatchScore: true,
        createdAt: true
      }
    });
  }
};