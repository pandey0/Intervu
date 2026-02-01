import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Users, ArrowRight } from "lucide-react";
import { formatDistanceToNow } from "date-fns"; // You might need to install date-fns

// Type definition based on the Prisma return type
type ProgramSummary = {
  id: string;
  title: string;
  aiStrictness: string;
  updatedAt: Date;
  _count: {
    rounds: number;
    candidates: number;
  };
};

export function ProgramCard({ program }: { program: ProgramSummary }) {
  // Color coding for AI Strictness
  const strictnessColor = {
    LOW: "bg-green-100 text-green-700 hover:bg-green-100",
    MEDIUM: "bg-blue-100 text-blue-700 hover:bg-blue-100",
    HIGH: "bg-purple-100 text-purple-700 hover:bg-purple-100",
  }[program.aiStrictness] || "bg-slate-100";

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
        <div className="space-y-1">
          <CardTitle className="text-lg font-bold text-slate-900">
            {program.title}
          </CardTitle>
          <p className="text-xs text-muted-foreground">
            Updated {formatDistanceToNow(program.updatedAt)} ago
          </p>
        </div>
        <Badge variant="secondary" className={strictnessColor}>
          AI: {program.aiStrictness}
        </Badge>
      </CardHeader>
      
      <CardContent className="pb-2">
        <div className="flex items-center gap-4 text-sm text-slate-600 mt-2">
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            <span>{program._count.rounds} Rounds</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            <span>{program._count.candidates} Candidates</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="pt-4 border-t bg-slate-50/50">
        <Button asChild variant="ghost" size="sm" className="w-full justify-between group">
          <Link href={`/programs/${program.id}`}>
            Manage Program
            <ArrowRight className="h-4 w-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}