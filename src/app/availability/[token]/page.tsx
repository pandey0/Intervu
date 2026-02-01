import { db } from "@/lib/db";
import { notFound } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { AvailabilityForm } from "./availability-form"

interface PageProps {
  params: Promise<{ token: string }>;
}

export default async function AvailabilityPage({ params }: PageProps) {
  const { token } = await params;

  // 1. Verify Token & Fetch Context
  const pp = await db.programPanelist.findUnique({
    where: { accessToken: token },
    include: {
      program: true,
      panelist: true
    }
  });

  if (!pp) return notFound();

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl shadow-lg">
        <CardHeader className="border-b bg-white rounded-t-lg">
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-xl">Hello, {pp.panelist.name}</CardTitle>
              <CardDescription className="mt-2">
                Please provide your availability for the <strong>{pp.program.title}</strong>.
                <br />
                Candidates will book slots from this pool.
              </CardDescription>
            </div>
            {/* Simple User Badge */}
            <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-600">
              {pp.panelist.name.charAt(0)}
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="p-6">
           {/* Client Component to handle JSON slot updates */}
           <AvailabilityForm 
             token={token} 
             existingSlots={pp.availableSlots as string[]} 
           />
        </CardContent>
      </Card>
    </div>
  );
}