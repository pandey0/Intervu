"use client";

import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { createProgramAction } from "@/server/actions/program.action";
import { useTransition } from "react";

// UI Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Trash2, Plus, Loader2 } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner"; // Optional: if you have a toast lib, or use alert

// Re-using the schema for client-side validation
const roundSchema = z.object({
  name: z.string().min(2, "Required"),
  durationMinutes: z.coerce.number().min(15),
  description: z.string().optional(),
});

const formSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(10),
  aiStrictness: z.enum(["LOW", "MEDIUM", "HIGH"]),
  rounds: z.array(roundSchema),
});

type FormValues = z.infer<typeof formSchema>;

export function CreateProgramForm() {
  const [isPending, startTransition] = useTransition();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      description: "",
      aiStrictness: "MEDIUM",
      // Default with one round
      rounds: [{ name: "Screening Round", durationMinutes: 30, description: "" }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "rounds",
  });

  function onSubmit(data: FormValues) {
    startTransition(async () => {
      await createProgramAction(data);
    });
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 max-w-3xl">
      
      {/* 1. Basic Info Section */}
      <div className="space-y-4">
        <div className="grid gap-2">
          <Label>Program Title</Label>
          <Input placeholder="e.g. Senior Frontend Engineer" {...form.register("title")} />
          {form.formState.errors.title && <p className="text-red-500 text-sm">{form.formState.errors.title.message}</p>}
        </div>

        <div className="grid gap-2">
          <Label>Job Description (for AI Context)</Label>
          <Textarea 
            placeholder="Paste the JD here..." 
            className="min-h-[100px]"
            {...form.register("description")} 
          />
          {form.formState.errors.description && <p className="text-red-500 text-sm">{form.formState.errors.description.message}</p>}
        </div>

        <div className="grid gap-2">
           <Label>AI Screening Strictness</Label>
           <Select 
             defaultValue="MEDIUM" 
             onValueChange={(val: any) => form.setValue("aiStrictness", val)}
           >
            <SelectTrigger>
              <SelectValue placeholder="Select strictness" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="LOW">Low (Forgiving)</SelectItem>
              <SelectItem value="MEDIUM">Medium (Standard)</SelectItem>
              <SelectItem value="HIGH">High (Elite Only)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* 2. Dynamic Rounds Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b pb-2">
          <h3 className="text-lg font-medium">Interview Rounds</h3>
          <Button 
            type="button" 
            variant="outline" 
            size="sm" 
            onClick={() => append({ name: "", durationMinutes: 45, description: "" })}
          >
            <Plus className="mr-2 h-4 w-4" /> Add Round
          </Button>
        </div>

        <div className="space-y-4">
          {fields.map((field, index) => (
            <Card key={field.id}>
              <CardContent className="pt-6 grid gap-4">
                <div className="flex items-start justify-between gap-4">
                  
                  {/* Round Order Badge */}
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-bold border">
                    {index + 1}
                  </div>

                  {/* Round Inputs */}
                  <div className="grid flex-1 gap-4 md:grid-cols-2">
                    <div className="grid gap-2">
                      <Label>Round Name</Label>
                      <Input 
                        placeholder="e.g. System Design" 
                        {...form.register(`rounds.${index}.name`)} 
                      />
                      {form.formState.errors.rounds?.[index]?.name && (
                        <p className="text-red-500 text-xs">Required</p>
                      )}
                    </div>

                    <div className="grid gap-2">
                      <Label>Duration (Minutes)</Label>
                      <Input 
                        type="number" 
                        {...form.register(`rounds.${index}.durationMinutes`)} 
                      />
                    </div>
                  </div>

                  {/* Delete Button */}
                  <Button 
                    type="button" 
                    variant="ghost" 
                    size="icon" 
                    className="text-red-500 hover:text-red-600 hover:bg-red-50"
                    onClick={() => remove(index)}
                    disabled={fields.length === 1} // Prevent deleting the last round
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>

                <div className="ml-12">
                   <Input 
                      placeholder="Instructions for interviewer (optional)" 
                      className="text-sm text-muted-foreground"
                      {...form.register(`rounds.${index}.description`)}
                   />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* 3. Submit Button */}
      <div className="flex justify-end pt-4">
        <Button type="submit" size="lg" disabled={isPending}>
          {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
          Create Program
        </Button>
      </div>

    </form>
  );
}