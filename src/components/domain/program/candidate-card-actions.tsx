"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, ArrowRight, XCircle, CheckCircle } from "lucide-react";
import { updateCandidateStatus } from "@/server/actions/candidate.action";
import { toast } from "sonner"; // Or use alert()
import { useTransition } from "react";

interface Props {
  candidateId: string;
  programId: string;
  currentStatus: string;
}

export function CandidateCardActions({ candidateId, programId, currentStatus }: Props) {
  const [isPending, startTransition] = useTransition();

  const handleMove = (newStatus: string) => {
    startTransition(async () => {
      const result = await updateCandidateStatus(candidateId, newStatus, programId);
      if (result.error) {
        alert(result.error);
      } else {
        // Optional: toast.success("Candidate moved!");
      }
    });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="h-6 w-6">
          <MoreHorizontal className="h-3 w-3" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Actions</DropdownMenuLabel>
        
        {/* Context-aware transitions */}
        {currentStatus === "DRAFT" && (
          <DropdownMenuItem onClick={() => handleMove("SCREENING")}>
            <ArrowRight className="mr-2 h-4 w-4" /> Move to Screening
          </DropdownMenuItem>
        )}

        {currentStatus === "SCREENING" && (
          <DropdownMenuItem onClick={() => handleMove("ROUND_1_READY")}>
            <CheckCircle className="mr-2 h-4 w-4 text-green-600" /> Pass to Round 1
          </DropdownMenuItem>
        )}

        {/* Global Reject Option */}
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => handleMove("REJECTED")} className="text-red-600 focus:text-red-600">
          <XCircle className="mr-2 h-4 w-4" /> Reject Candidate
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}