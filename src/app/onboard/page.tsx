import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { onboardOrganization } from "@/server/actions/onboarding.action";

export default function OnboardingPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50">
      <Card className="w-[400px] shadow-lg">
        <CardHeader>
          <CardTitle>Welcome to IntervuAI</CardTitle>
          <CardDescription>Create your organization to get started.</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={onboardOrganization} className="space-y-4">
            
            <div className="space-y-2">
              <Label htmlFor="companyName">Company Name</Label>
              <Input 
                id="companyName" 
                name="companyName" 
                placeholder="Acme Corp" 
                required 
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="userName">Your Name</Label>
              <Input 
                id="userName" 
                name="userName" 
                placeholder="Jane Doe" 
                required 
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Work Email</Label>
              <Input 
                id="email" 
                name="email" 
                type="email" 
                placeholder="jane@acme.com" 
                required 
              />
            </div>

            <Button type="submit" className="w-full">
              Create Workspace
            </Button>

          </form>
        </CardContent>
      </Card>
    </div>
  );
}