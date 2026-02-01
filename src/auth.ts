import NextAuth from "next-auth"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { db } from "@/lib/db"
import { authConfig } from "./auth.config"

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(db),
  
  // REMOVED: session: { strategy: "jwt" }, 
  // WHY: It is already inside '...authConfig' below.
  
  ...authConfig,

  callbacks: {
    ...authConfig.callbacks,
    // We override the session callback to add the Org ID from the DB
    async session({ session, token }) {
      if (session.user && token.sub) {
        session.user.id = token.sub;
        
        const user = await db.user.findUnique({ 
          where: { id: token.sub },
          select: { organizationId: true } 
        });
        
        // @ts-ignore
        session.user.organizationId = user?.organizationId;
      }
      return session;
    }
  }
})