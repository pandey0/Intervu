import { db } from "@/lib/db";
import { Role } from '@prisma/client';

export type CreateOrgInput = {
  companyName: string;
  userEmail: string;
  userName: string;
  msAuthId?: string; // Optional for now
};

export const OnboardingDAL = {
  createOrganizationAndAdmin: async (input: CreateOrgInput) => {
    return await db.$transaction(async (tx) => {
      // 1. Create the Organization
      const org = await tx.organization.create({
        data: {
          name: input.companyName,
        },
      });

      // 2. Create the Super Admin User linked to this Org
      const user = await tx.user.create({
        data: {
          name: input.userName,
          email: input.userEmail,
          role: Role.SUPER_ADMIN,
          organizationId: org.id,
          msAuthId: input.msAuthId,
        },
      });

      return { org, user };
    });
  },
};