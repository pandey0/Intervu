import Link from "next/link";
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  Settings, 
  LogOut, 
  Briefcase 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { auth } from "@/auth"; // Use the Node.js auth helper
import { db } from "@/lib/db";
import { redirect } from "next/navigation";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // 1. VERIFY SESSION
  const session = await auth();
  
  if (!session?.user?.id) {
    redirect("/auth/signin");
  }

  // 2. VERIFY ORGANIZATION (Fresh DB Check)
  const user = await db.user.findUnique({
    where: { id: session.user.id },
    select: { organizationId: true, name: true, organization: { select: { name: true } } }
  });
console.log("User Organization:", user?.organizationId);
  // If no Org, kick to Onboarding
  if (!user?.organizationId) {
    redirect("/onboard");
  }
  {
  return (
    <div className="min-h-screen grid grid-cols-[240px_1fr]">
      
      {/* 1. SIDEBAR */}
      <aside className="border-r bg-slate-50/40 flex flex-col">
        
        {/* Logo Area */}
        <div className="h-14 flex items-center border-b px-6">
          <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
            <div className="h-6 w-6 rounded-md bg-primary" />
            <span>IntervuAI</span>
          </Link>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="grid gap-1 px-2">
            
            <li>
              <Link 
                href="/dashboard" 
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-900 hover:bg-slate-100 transition-colors"
              >
                <LayoutDashboard className="h-4 w-4" />
                Dashboard
              </Link>
            </li>

            <li>
              <Link 
                href="/programs" 
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              >
                <Briefcase className="h-4 w-4" />
                Hiring Programs
              </Link>
            </li>

            <li>
              <Link 
                href="/candidates" 
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              >
                <Users className="h-4 w-4" />
                Candidates
              </Link>
            </li>

            <li>
              <Link 
                href="/calendar" 
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              >
                <Calendar className="h-4 w-4" />
                Interviews
              </Link>
            </li>
          </ul>
        </nav>

        {/* Footer / User Profile */}
        <div className="mt-auto border-t p-4">
              <div className="flex items-center gap-3 mb-4">
                <Avatar className="h-9 w-9">
                  <AvatarFallback>{user.name?.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="grid gap-0.5 text-xs">
                  <div className="font-medium">{user.name}</div>
                  <div className="text-slate-500">{user.organization?.name}</div>
                </div>
              </div>
         <Link href="/api/auth/signout"> 
                 <Button variant="outline" size="sm" className="w-full gap-2 justify-start text-red-500">
                    <LogOut className="h-4 w-4" /> Sign Out
                 </Button>
              </Link>
        </div>
      </aside>

      {/* 2. MAIN CONTENT AREA */}
      <main className="flex flex-col">
        {/* Header (Breadcrumbs, Search, Mobile Toggle) */}
        <header className="h-14 border-b flex items-center px-6 bg-white sticky top-0 z-10">
          <h1 className="text-sm font-medium text-slate-500">Dashboard / Overview</h1>
          <div className="ml-auto flex items-center gap-4">
            <Button variant="ghost" size="icon">
              <Settings className="h-4 w-4" />
            </Button>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 p-6 bg-slate-50/20">
          {children}
        </div>
      </main>
    </div>
  );
}}