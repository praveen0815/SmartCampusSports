import { motion } from 'framer-motion'

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  showText?: boolean
  className?: string
}

export default function Logo({ size = 'md', showText = true, className = '' }: LogoProps) {
  const sizes = {
    sm: { icon: 40, container: 48 },
    md: { icon: 48, container: 64 },
    lg: { icon: 56, container: 80 },
    xl: { icon: 64, container: 96 }
  }

  const { icon, container } = sizes[size]

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <motion.div
        whileHover={{ rotate: [0, -5, 5, 0], scale: 1.05 }}
        transition={{ duration: 0.4 }}
        className="flex items-center justify-center bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg shadow-blue-500/30"
        style={{ width: container, height: container }}
      >
        <svg 
          width={icon} 
          height={icon} 
          viewBox="0 0 48 48" 
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Shield outline */}
          <path 
            d="M24 4L8 10V22C8 33.05 14.95 42.35 24 44C33.05 42.35 40 33.05 40 22V10L24 4Z" 
            stroke="white" 
            strokeWidth="2.5" 
            strokeLinecap="round" 
            strokeLinejoin="round"
            fill="none"
          />
          {/* Trophy cup */}
          <path 
            d="M18 16H30V21C30 24.314 27.314 27 24 27C20.686 27 18 24.314 18 21V16Z" 
            stroke="white" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
            fill="none"
          />
          {/* Left handle */}
          <path 
            d="M18 18H16C14.895 18 14 18.895 14 20C14 21.105 14.895 22 16 22H18" 
            stroke="white" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
            fill="none"
          />
          {/* Right handle */}
          <path 
            d="M30 18H32C33.105 18 34 18.895 34 20C34 21.105 33.105 22 32 22H30" 
            stroke="white" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
            fill="none"
          />
          {/* Trophy stem */}
          <path 
            d="M24 27V30" 
            stroke="white" 
            strokeWidth="2" 
            strokeLinecap="round"
          />
          {/* Trophy base */}
          <path 
            d="M20 32H28" 
            stroke="white" 
            strokeWidth="2" 
            strokeLinecap="round"
          />
          <path 
            d="M22 30H26V32H22V30Z" 
            stroke="white" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      </motion.div>
      
      {showText && (
        <div className="text-center mt-4">
          <h1 className="text-2xl font-extrabold text-slate-800">
            Campus Sports
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Professional Athletic Facility Booking
          </p>
        </div>
      )}
    </div>
  )
}
