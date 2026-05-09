import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { SettingsContent } from "./SettingsContent";

export default async function SettingsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // Fetch user profile from Prisma
  const dbUser = await prisma.user.findUnique({
    where: { id: user.id },
    select: {
      id: true,
      email: true,
      name: true,
      plan: true,
      status: true,
      conversionsLimit: true,
      conversionsUsed: true,
      stripeCustomerId: true,
    }
  });

  if (!dbUser) {
    // This shouldn't happen due to the callback sync, but fallback just in case
    redirect("/dashboard");
  }

  return (
    <SettingsContent user={dbUser} />
  );
}
