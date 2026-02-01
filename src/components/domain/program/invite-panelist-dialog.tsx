"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Users } from "lucide-react";
import { invitePanelistAction } from "@/server/actions/panelist.action";
import { useState } from "react";

export function InvitePanelistDialog({ programId }: { programId: string }) {
  const [open, setOpen] = useState(false);

  async function clientAction(formData: FormData) {
    formData.append("programId", programId);
    const res = await invitePanelistAction(formData);
    if (res?.error) alert(res.error);
    else {
      alert("Invite sent! (Check server console for link)");
      setOpen(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Users className="mr-2 h-4 w-4" />
          Manage Panelists
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Invite Panelist</DialogTitle>
        </DialogHeader>
        <form action={clientAction} className="space-y-4 pt-4">
          <div className="grid gap-2">
            <Label>Name</Label>
            <Input name="name" placeholder="Dav Johnson" required />
          </div>
          <div className="grid gap-2">
            <Label>Email</Label>
            <Input name="email" type="email" placeholder="dav@company.com" required />
          </div>
          <div className="grid gap-2">
            <Label>Expertise (Comma separated)</Label>
            <Input name="expertise" placeholder="React, System Design" />
          </div>
          <Button type="submit" className="w-full">Send Invite</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}