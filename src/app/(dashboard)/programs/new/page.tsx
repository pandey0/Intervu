import { CreateProgramForm } from "@/components/domain/program/create-program-form";

export default function NewProgramPage() {
  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Create Hiring Program</h1>
        <p className="text-slate-500 mt-2">
          Define the role and structure the interview rounds.
        </p>
      </div>
      
      <CreateProgramForm />
    </div>
  );
}