import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, Logo } from '../components/ui'
import { useAuth } from '../context/AuthContext'
import { AlertCircle } from 'lucide-react'

type LoginMode = 'student' | 'admin'

// Small icon component matching logo style
function SmallIcon() {
  return (
    <div className="flex items-center justify-center w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg shadow-blue-500/25">
      <svg width="32" height="32" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 4L8 10V22C8 33.05 14.95 42.35 24 44C33.05 42.35 40 33.05 40 22V10L24 4Z" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        <path d="M18 16H30V21C30 24.314 27.314 27 24 27C20.686 27 18 24.314 18 21V16Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        <path d="M18 18H16C14.895 18 14 18.895 14 20C14 21.105 14.895 22 16 22H18" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        <path d="M30 18H32C33.105 18 34 18.895 34 20C34 21.105 33.105 22 32 22H30" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        <path d="M24 27V30" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        <path d="M20 32H28" stroke="white" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    </div>
  )
}

export default function LoginPage() {
  const [mode, setMode] = useState<LoginMode>('student')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  // Admin login state
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  
  const { loginWithGoogle, loginAsAdmin } = useAuth()

  const handleGoogleLogin = async () => {
    // Simulate Google OAuth - in real app, this would open Google sign-in
    const email = 'student@bitsathy.ac.in'
    const name = 'Student User'
    
    setIsLoading(true)
    setError(null)
    
    const result = await loginWithGoogle(email, name)
    
    if (!result.success) {
      setError(result.error || 'Login failed')
    }
    
    setIsLoading(false)
  }

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!username || !password) {
      setError('Please enter both username and password')
      return
    }
    
    setIsLoading(true)
    setError(null)
    
    const result = await loginAsAdmin(username, password)
    
    if (!result.success) {
      setError(result.error || 'Login failed')
    }
    
    setIsLoading(false)
  }

  const switchMode = (newMode: LoginMode) => {
    setMode(newMode)
    setError(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-sky-50 flex items-center justify-center p-4">
      {/* Background decorative elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-100/50 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-sky-100/50 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="w-full max-w-md relative z-10"
      >
        <Card className="p-8 sm:p-10 backdrop-blur-sm bg-white">
          {/* Logo */}
          <Logo size="lg" showText={true} />

          {/* Tab Switcher */}
          <div className="flex bg-slate-100 rounded-full p-1 mt-8 mb-6">
            <button
              onClick={() => switchMode('student')}
              className={`flex-1 py-3 px-6 rounded-full text-sm font-semibold transition-all duration-200 ${
                mode === 'student'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
              aria-pressed={mode === 'student'}
            >
              Student
            </button>
            <button
              onClick={() => switchMode('admin')}
              className={`flex-1 py-3 px-6 rounded-full text-sm font-semibold transition-all duration-200 ${
                mode === 'admin'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
              aria-pressed={mode === 'admin'}
            >
              Admin
            </button>
          </div>

          {/* Error Message */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10, height: 0 }}
                animate={{ opacity: 1, y: 0, height: 'auto' }}
                exit={{ opacity: 0, y: -10, height: 0 }}
                className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3"
                role="alert"
              >
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-700 font-medium">{error}</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Content Card */}
          <div className="bg-slate-50 rounded-3xl p-6">
            <AnimatePresence mode="wait">
              {mode === 'student' ? (
                <motion.div
                  key="student"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col items-center"
                >
                  {/* Small Icon */}
                  <SmallIcon />
                  
                  {/* Heading */}
                  <h2 className="text-xl font-bold text-slate-800 mt-4 mb-2">
                    Sign in to play
                  </h2>
                  <p className="text-slate-500 text-sm text-center mb-6">
                    Use your official college Google account to reserve sports facilities instantly.
                  </p>

                  {/* Google Button */}
                  <motion.button
                    onClick={handleGoogleLogin}
                    disabled={isLoading}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center gap-3 py-3.5 px-6 bg-white border-2 border-slate-200 rounded-xl font-medium text-slate-700 hover:border-slate-300 hover:bg-slate-50 transition-all disabled:opacity-50"
                  >
                    {isLoading ? (
                      <svg className="animate-spin h-5 w-5 text-slate-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    ) : (
                      <>
                        <svg className="w-5 h-5" viewBox="0 0 24 24">
                          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                        </svg>
                        <span>Continue with Google</span>
                      </>
                    )}
                  </motion.button>

                  {/* Domain notice */}
                  <p className="text-xs text-slate-400 mt-4 text-center">
                    Only @bitsathy.ac.in emails are permitted.
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="admin"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {/* Heading */}
                  <div className="text-center mb-6">
                    <h2 className="text-xl font-bold text-slate-800">
                      Admin Portal
                    </h2>
                    <p className="text-slate-500 text-sm mt-1">
                      Management Console Access
                    </p>
                  </div>

                  <form onSubmit={handleAdminLogin} className="space-y-4">
                    {/* Username Field */}
                    <div>
                      <label htmlFor="username" className="block text-sm font-medium text-slate-700 mb-1.5">
                        Username
                      </label>
                      <input
                        id="username"
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Admin credentials"
                        autoComplete="username"
                        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                      />
                    </div>

                    {/* Password Field */}
                    <div>
                      <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1.5">
                        Password
                      </label>
                      <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        autoComplete="current-password"
                        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                      />
                    </div>

                    {/* Login Button */}
                    <motion.button
                      type="submit"
                      disabled={isLoading}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/25 transition-all disabled:opacity-50 flex items-center justify-center"
                    >
                      {isLoading ? (
                        <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                      ) : (
                        'Log In'
                      )}
                    </motion.button>

                    {/* Help text */}
                    <p className="text-xs text-slate-400 text-center pt-2">
                      Forgot credentials? Contact Systems Administrator.
                    </p>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Card>
      </motion.div>
    </div>
  )
}
