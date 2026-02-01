"use server";

import { z } from "zod";
import { OnboardingDAL } from "@/server/dal/onboarding.dal";
import { redirect } from "next/navigation";

// 1. Validation Schema
const onboardingSchema = z.object({
  companyName: z.string().min(2, "Company name must be at least 2 characters"),
  userName: z.string().min(2, "Your name is required"),
  email: z.string().email("Invalid email address"),
});

export async function onboardOrganization(formData: FormData) {
  // 2. Parse Input
  const rawData = {
    companyName: formData.get("companyName"),
    userName: formData.get("userName"),
    email: formData.get("email"),
  };

  const validatedFields = onboardingSchema.safeParse(rawData);

  if (!validatedFields.success) {
    return { error: "Invalid fields", issues: validatedFields.error.flatten() };
  }

  try {
    // 3. Call DB Transaction
    const { org, user } = await OnboardingDAL.createOrganizationAndAdmin({
      companyName: validatedFields.data.companyName,
      userEmail: validatedFields.data.email,
      userName: validatedFields.data.userName,
    });

    // 4. In a real app, here we would set the Session Cookie.
    // For MVP, we just log and redirect.
    console.log(`Created Org: ${org.name} with Admin: ${user.email}`);
    
  } catch (error) {
    console.error("Onboarding Error:", error);
    return { error: "Failed to create organization. Email might be taken." };
  }

  // 5. Redirect to Dashboard (Must be outside try/catch)
  redirect("/dashboard");
}