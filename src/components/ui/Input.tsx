import { forwardRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Eye, EyeOff } from 'lucide-react'

interface InputProps {
  label?: string
  error?: string
  icon?: React.ReactNode
  type?: string
  className?: string
  id?: string
  placeholder?: string
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  autoComplete?: string
}

const Input = forwardRef<HTMLInputElement, InputProps>(({
  label,
  error,
  icon,
  type = 'text',
  className = '',
  id,
  placeholder,
  value,
  onChange,
  autoComplete
}, ref) => {
  const [showPassword, setShowPassword] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`
  const isPasswordType = type === 'password'
  
  return (
    <div className="w-full">
      {label && (
        <label 
          htmlFor={inputId}
          className="block text-sm font-semibold text-slate-700 mb-2"
        >
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
            {icon}
          </div>
        )}
        <motion.input
          ref={ref}
          id={inputId}
          type={isPasswordType && showPassword ? 'text' : type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={`
            w-full px-4 py-3.5
            ${icon ? 'pl-12' : ''}
            ${isPasswordType ? 'pr-12' : ''}
            bg-white
            border-2 rounded-xl
            text-slate-800 placeholder-slate-400
            transition-all duration-200
            focus:outline-none
            ${error 
              ? 'border-red-300 focus:border-red-400 focus:ring-4 focus:ring-red-100' 
              : 'border-slate-200 focus:border-blue-400 focus:ring-4 focus:ring-blue-100'
            }
            ${className}
          `}
          animate={{
            boxShadow: isFocused && !error
              ? '0 0 0 4px rgba(59, 130, 246, 0.15), 0 4px 12px rgba(59, 130, 246, 0.1)'
              : '0 0 0 0px transparent, 0 0 0 transparent'
          }}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : undefined}
        />
        {isPasswordType && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        )}
      </div>
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${inputId}-error`}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mt-2 text-sm text-red-500 font-medium"
            role="alert"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
})

Input.displayName = 'Input'

export default Input
