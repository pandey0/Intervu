import Link from "next/link";
import { db } from "@/lib/db"; // Direct DB access for Server Components is fine, or use DAL
import { ProgramDAL } from "@/server/dal/program.dal";
import { ProgramCard } from "@/components/domain/program/program-card";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";

export default async function ProgramsPage() {
  // 1. Mock Auth (Replace with actual session later)
  const user = await db.user.findFirst();
  
  if (!user) {
    return <div>Error: No user found. Please run onboarding.</div>;
  }

  // 2. Fetch Data
  const programs = await ProgramDAL.getAllByOrgId(user.organizationId);

  return (
    <div className="space-y-8">
      
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Hiring Programs</h2>
          <p className="text-muted-foreground">
            Manage your active recruitment drives and pipelines.
          </p>
        </div>
        <Button asChild>
          <Link href="/programs/new">
            <PlusCircle className="mr-2 h-4 w-4" />
            Create Program
          </Link>
        </Button>
      </div>

      {/* Grid of Cards */}
      {programs.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {programs.map((program) => (
            <ProgramCard key={program.id} program={program} />
          ))}
        </div>
      ) : (
        // Empty State
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center animate-in fade-in-50">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100">
            <PlusCircle className="h-6 w-6 text-slate-400" />
          </div>
          <h3 className="mt-4 text-lg font-semibold">No programs yet</h3>
          <p className="mb-4 text-sm text-muted-foreground">
            Create your first hiring program to start tracking candidates.
          </p>
          <Button asChild variant="outline">
             <Link href="/programs/new">Create Program</Link>
          </Button>
        </div>
      )}
    </div>
  );
}