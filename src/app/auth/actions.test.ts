import { describe, it, expect, vi, beforeEach } from 'vitest'
import { login } from './actions'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

// Mock Supabase
vi.mock('@/lib/supabase/server', () => ({
  createClient: vi.fn(),
}))

describe('Auth Actions: login', () => {
  const mockSupabase = {
    auth: {
      signInWithPassword: vi.fn(),
    },
  }

  beforeEach(() => {
    vi.clearAllMocks()
    ;(createClient as any).mockResolvedValue(mockSupabase)
  })

  it('should return error for invalid email', async () => {
    const formData = new FormData()
    formData.append('email', 'invalid-email')
    formData.append('password', 'password123')

    const result = await login(formData)
    expect(result).toEqual({ error: 'Invalid email address' })
  })

  it('should return error for short password', async () => {
    const formData = new FormData()
    formData.append('email', 'test@example.com')
    formData.append('password', '123')

    const result = await login(formData)
    expect(result).toEqual({ error: 'Password must be at least 6 characters' })
  })

  it('should call Supabase signInWithPassword for valid input', async () => {
    mockSupabase.auth.signInWithPassword.mockResolvedValue({ data: {}, error: null })
    
    const formData = new FormData()
    formData.append('email', 'test@example.com')
    formData.append('password', 'password123')

    try {
      await login(formData)
    } catch (e) {
      // Catch redirect if it happens
    }

    expect(mockSupabase.auth.signInWithPassword).toHaveBeenCalledWith({
      email: 'test@example.com',
      password: 'password123',
    })
  })

  it('should return Supabase error if login fails', async () => {
    mockSupabase.auth.signInWithPassword.mockResolvedValue({ 
      data: null, 
      error: { message: 'Invalid login credentials' } 
    })
    
    const formData = new FormData()
    formData.append('email', 'test@example.com')
    formData.append('password', 'password123')

    const result = await login(formData)
    expect(result).toEqual({ error: 'Invalid login credentials' })
  })
})
