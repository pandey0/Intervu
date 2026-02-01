import { db } from "@/lib/db";
import { CandidateDAL } from "@/server/dal/candidate.dal";
import { ProgramDAL } from "@/server/dal/program.dal";
import { KanbanBoard } from "@/components/domain/program/kanban-board";
import { AddCandidateDialog } from "@/components/domain/program/add-candidate-dialog"; 
import { Button } from "@/components/ui/button";
import { Settings, ChevronLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InvitePanelistDialog } from "@/components/domain/program/invite-panelist-dialog";

// 1. Update the Props Interface (It's a Promise now)
interface PageProps {
  params: Promise<{ programId: string }>;
}

export default async function ProgramDashboard({ params }: PageProps) {
  // 2. AWAIT the params before using them
  const { programId } = await params;

  // 3. Now programId is a string, and the DB call will work
  const [program, candidates] = await Promise.all([
    ProgramDAL.getById(programId),
    CandidateDAL.getByProgramId(programId)
  ]);

  if (!program) {
    return notFound();
  }

  return (
    <div className="flex flex-col h-[calc(100vh-100px)]">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b">
        <div>
          <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
            <Link href="/programs" className="hover:text-slate-900 flex items-center">
              <ChevronLeft className="h-3 w-3 mr-1" />
              Programs
            </Link>
            <span>/</span>
            <span>{program.title}</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight">{program.title}</h1>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Settings className="mr-2 h-4 w-4" />
            Settings
          </Button>
          
          <AddCandidateDialog programId={programId} />
          <InvitePanelistDialog programId={programId} />
        </div>
      </div>

      {/* Kanban Board */}
      <div className="flex-1 overflow-x-auto">
        {candidates.length === 0 ? (
           <div className="h-full flex flex-col items-center justify-center text-center border-2 border-dashed rounded-lg bg-slate-50/50">
              <h3 className="text-lg font-medium">No candidates yet</h3>
              <p className="text-muted-foreground mb-4">Add candidates to get started.</p>
              <AddCandidateDialog programId={programId} />
           </div>
        ) : (
          <KanbanBoard candidates={candidates} programId={programId} />
        )}
      </div>

    </div>
  );
}