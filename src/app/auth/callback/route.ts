import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  const next = searchParams.get('next') ?? '/dashboard'

  if (code) {
    const supabase = await createClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    
    if (!error) {
      const { data: { user } } = await supabase.auth.getUser()
      
      if (user) {
        // Sync user to Prisma on login
        const { prisma } = await import('@/lib/prisma')
        const userEmail = user.email || `${user.id}@reconcileflow.local`
        const userName = user.user_metadata?.full_name || user.email?.split('@')[0] || "User"
        
        await prisma.user.upsert({
          where: { id: user.id },
          update: { email: userEmail },
          create: {
            id: user.id,
            email: userEmail,
            name: userName,
          }
        })
      }
      
      return NextResponse.redirect(`${origin}${next}`)
    }
  }

  // return the user to an error page with some instructions
  return NextResponse.redirect(`${origin}/auth/auth-code-error`)
}
