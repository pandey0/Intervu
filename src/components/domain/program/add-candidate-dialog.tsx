"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus } from "lucide-react";
import { addCandidateAction } from "@/server/actions/candidate.action";
import { useState } from "react";
import { toast } from "sonner"; // Assuming you installed sonner or use alert

export function AddCandidateDialog({ programId }: { programId: string }) {
  const [open, setOpen] = useState(false);

  async function clientAction(formData: FormData) {
    // Append programId hiddenly
    formData.append("programId", programId);
    
    const result = await addCandidateAction(formData);
    
    if (result?.error) {
      alert(result.error); // Replace with toast.error if you have it
    } else {
      setOpen(false); // Close modal
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm">
          <Plus className="mr-2 h-4 w-4" />
          Add Candidate
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add Candidate</DialogTitle>
          <DialogDescription>
            Manually add a candidate to the <strong>Draft</strong> stage.
          </DialogDescription>
        </DialogHeader>
        
        <form action={clientAction} className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" name="name" placeholder="John Doe" required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">Email Address</Label>
            <Input id="email" name="email" type="email" placeholder="john@example.com" required />
          </div>
          
          <DialogFooter>
            <Button type="submit">Add to Pipeline</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}