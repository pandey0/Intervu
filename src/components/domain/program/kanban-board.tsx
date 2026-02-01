import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CandidateCardActions } from "./candidate-card-actions";

// Define the columns based on your Schema Statuses
const COLUMNS = [
  { id: "DRAFT", label: "New / AI Draft", color: "bg-slate-100" },
  { id: "SCREENING", label: "HR Screening", color: "bg-blue-50" },
  { id: "ROUND_1_READY", label: "Round 1", color: "bg-orange-50" },
  { id: "ROUND_2_READY", label: "Round 2", color: "bg-purple-50" },
  { id: "OFFERED", label: "Offered", color: "bg-green-50" },
  { id: "REJECTED", label: "Rejected", color: "bg-red-50" },
];

type CandidateShort = {
  id: string;
  name: string;
  email: string;
  status: string;
  aiMatchScore: number | null;
};

export function KanbanBoard({ candidates, programId }: { candidates: CandidateShort[], programId: string }) {
  
  // Helper to get initials
  const getInitials = (name: string) => name.substring(0, 2).toUpperCase();

  return (
    <div className="flex h-full gap-4 overflow-x-auto pb-4">
      {COLUMNS.map((col) => {
        // Filter candidates for this column
        const colCandidates = candidates.filter((c) => c.status === col.id);

        return (
          <div key={col.id} className="w-[300px] shrink-0 flex flex-col">
            {/* Column Header */}
            <div className={`flex items-center justify-between p-3 rounded-t-lg border-b ${col.color}`}>
              <h3 className="font-semibold text-sm text-slate-700">{col.label}</h3>
              <Badge variant="secondary" className="bg-white text-slate-600">
                {colCandidates.length}
              </Badge>
            </div>

            {/* Column Content */}
            <div className={`flex-1 bg-slate-50/50 border-x border-b rounded-b-lg p-2`}>
              <ScrollArea className="h-[600px]">
                <div className="space-y-3">
                  {colCandidates.map((candidate) => (
                    <Card key={candidate.id} className="cursor-pointer hover:shadow-md transition-shadow">
                      <CardContent className="p-3">
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex items-center gap-2">
                            <Avatar className="h-6 w-6 text-[10px]">
                              <AvatarFallback>{getInitials(candidate.name)}</AvatarFallback>
                            </Avatar>
                            <span className="font-medium text-sm truncate w-[140px]">
                              {candidate.name}
                            </span>
                          </div>
                          <CandidateCardActions 
  candidateId={candidate.id} 
  programId={programId} 
  currentStatus={candidate.status} 
/>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-muted-foreground truncate max-w-[120px]">
                            {candidate.email}
                          </span>
                          {candidate.aiMatchScore && (
                            <Badge variant={candidate.aiMatchScore > 80 ? "default" : "outline"} className="text-[10px] h-5">
                              AI: {candidate.aiMatchScore}%
                            </Badge>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </ScrollArea>
            </div>
          </div>
        );
      })}
    </div>
  );
}