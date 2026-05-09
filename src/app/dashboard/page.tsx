import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { DashboardContent } from "@/app/dashboard/DashboardContent";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // 1. Fetch data in parallel (Fast Path)
  const [usageCount, dbUser] = await Promise.all([
    prisma.conversion.count({ where: { userId: user.id } }),
    prisma.user.findUnique({
      where: { id: user.id },
      select: { conversionsLimit: true }
    })
  ]);

  // 2. Fallback: If user not found (first time), sync profile (Slow Path)
  if (!dbUser) {
    const userEmail = user.email || `${user.id}@reconcileflow.local`;
    const userName = user.user_metadata?.full_name || user.email?.split('@')[0] || "User";
    
    await prisma.user.upsert({
      where: { id: user.id },
      update: { email: userEmail },
      create: {
        id: user.id,
        email: userEmail,
        name: userName,
      }
    });
  }

  const usage = {
    used: usageCount,
    limit: dbUser?.conversionsLimit ?? 20
  };

  return (
    <DashboardContent usage={usage} />
  );
}
