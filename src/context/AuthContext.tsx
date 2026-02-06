import { createContext, useContext, useState, type ReactNode } from 'react'

interface User {
  id: string
  email?: string
  username?: string
  name: string
  role: 'student' | 'admin'
}

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  loginWithGoogle: (email: string, name: string) => Promise<{ success: boolean; error?: string }>
  loginAsAdmin: (username: string, password: string) => Promise<{ success: boolean; error?: string }>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  const loginWithGoogle = async (email: string, name: string): Promise<{ success: boolean; error?: string }> => {
    // Validate email domain
    if (!email.endsWith('@bitsathy.ac.in')) {
      return { 
        success: false, 
        error: 'Only @bitsathy.ac.in email addresses are allowed' 
      }
    }
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 800))
    
    setUser({
      id: crypto.randomUUID(),
      email,
      name,
      role: 'student'
    })
    
    return { success: true }
  }

  const loginAsAdmin = async (username: string, password: string): Promise<{ success: boolean; error?: string }> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 800))
    
    // Demo validation - in production, this would be a real API call
    if (username === 'admin' && password === 'admin123') {
      setUser({
        id: crypto.randomUUID(),
        username,
        name: 'Administrator',
        role: 'admin'
      })
      return { success: true }
    }
    
    return { 
      success: false, 
      error: 'Invalid username or password' 
    }
  }

  const logout = () => {
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      loginWithGoogle,
      loginAsAdmin,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
