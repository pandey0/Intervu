import { db } from "@/lib/db";

export const ProgramDAL = {
  // Fetch all programs for a specific Org
  getAllByOrgId: async (orgId: string) => {
    return await db.program.findMany({
      where: {
        organizationId: orgId,
      },
      orderBy: {
        updatedAt: 'desc',
      },
      include: {
        _count: {
          select: { 
            rounds: true, 
            candidates: true 
          }
        }
      }
    });
  },

  // We'll need this later for the Details Page
  getById: async (programId: string) => {
    return await db.program.findUnique({
      where: { id: programId },
      include: {
        rounds: {
          orderBy: { order: 'asc' }
        },
        _count: {
          select: { candidates: true }
        }
      }
    });
  }
};