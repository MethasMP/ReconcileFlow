import { describe, it, expect, vi, beforeEach } from 'vitest'
import { login, signInWithGoogle } from './actions'
import { createClient } from '@/lib/supabase/server'

// Mock Supabase
vi.mock('@/lib/supabase/server', () => ({
  createClient: vi.fn(),
}))

describe('Auth Actions: Google Login', () => {
  const mockSupabase = {
    auth: {
      signInWithOAuth: vi.fn(),
    },
  }

  beforeEach(() => {
    vi.clearAllMocks()
    ;(createClient as any).mockResolvedValue(mockSupabase)
  })

  it('should call Supabase signInWithOAuth with google provider', async () => {
    mockSupabase.auth.signInWithOAuth.mockResolvedValue({ 
      data: { url: 'https://google.com' }, 
      error: null 
    })
    
    try {
      await signInWithGoogle()
    } catch (e) {
      // Catch redirect
    }

    expect(mockSupabase.auth.signInWithOAuth).toHaveBeenCalledWith({
      provider: 'google',
      options: expect.objectContaining({
        redirectTo: expect.stringContaining('/auth/callback'),
      }),
    })
  })

  it('should return error if signInWithOAuth fails', async () => {
    mockSupabase.auth.signInWithOAuth.mockResolvedValue({ 
      data: { url: null }, 
      error: { message: 'Unsupported provider' } 
    })
    
    const result = await signInWithGoogle()
    expect(result).toEqual({ error: 'Unsupported provider' })
  })
})
