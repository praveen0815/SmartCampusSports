import React, { useState, useMemo, useEffect } from 'react'
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from 'framer-motion'
import { 
  Search,
  Bell,
  User,
  LayoutGrid,
  List,
  ChevronRight,
  Users,
  Sparkles,
  MapPin,
  Calendar,
  Clock,
  TrendingUp,
  Star,
  Filter,
  LogOut,
  Zap,
  Trophy,
  Target,
  Flame,
  Activity,
  Award,
  Dumbbell
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring' as const, stiffness: 120, damping: 14 }
  }
}

const slideInLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: { opacity: 1, x: 0, transition: { type: 'spring' as const, stiffness: 100, damping: 15 } }
}

const slideInRight = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0, transition: { type: 'spring' as const, stiffness: 100, damping: 15 } }
}

// scaleIn variant removed (unused)

// Sport categories with icons and gradients
const categories = [
  { id: 'all', name: 'All Sports', count: 30, icon: Trophy, gradient: 'from-blue-500 to-indigo-600', shadow: 'shadow-blue-300/50' },
  { id: 'indoor', name: 'Indoor', count: 8, icon: Target, gradient: 'from-emerald-500 to-teal-600', shadow: 'shadow-emerald-300/50' },
  { id: 'outdoor', name: 'Outdoor', count: 6, icon: Flame, gradient: 'from-orange-500 to-red-600', shadow: 'shadow-orange-300/50' },
  { id: 'aquatic', name: 'Aquatic', count: 2, icon: Zap, gradient: 'from-cyan-500 to-blue-600', shadow: 'shadow-cyan-300/50' },
  { id: 'team', name: 'Team Sports', count: 6, icon: Users, gradient: 'from-violet-500 to-purple-600', shadow: 'shadow-violet-300/50' },
  { id: 'track', name: 'Track & Field', count: 6, icon: TrendingUp, gradient: 'from-amber-500 to-orange-600', shadow: 'shadow-amber-300/50' },
  { id: 'turf', name: 'Turf', count: 2, icon: Sparkles, gradient: 'from-lime-500 to-green-600', shadow: 'shadow-lime-300/50' }
]

// All sports data
const sportsData = [
  // Indoor Games
  { id: 1, name: 'Table Tennis', description: 'Olympic standard boards at the Student Center.', category: 'indoor', status: 'AVAILABLE', statusColor: 'bg-emerald-100 text-emerald-700', activeUsers: 17, iconBg: 'bg-gradient-to-br from-blue-100 to-blue-200', iconColor: 'text-blue-600', rating: 4.8, bookingsToday: 23, gradient: 'from-blue-400 to-blue-600' },
  { id: 2, name: 'Shuttle', description: 'Professional indoor court with non-marking flooring.', category: 'indoor', status: 'LIMITED', statusColor: 'bg-amber-100 text-amber-700', activeUsers: 10, iconBg: 'bg-gradient-to-br from-emerald-100 to-emerald-200', iconColor: 'text-emerald-600', rating: 4.9, bookingsToday: 31, gradient: 'from-emerald-400 to-emerald-600' },
  { id: 3, name: 'Basketball (Indoor)', description: 'Polished wooden court for team tournaments.', category: 'indoor', status: 'FULL', statusColor: 'bg-rose-100 text-rose-700', activeUsers: 11, iconBg: 'bg-gradient-to-br from-orange-100 to-orange-200', iconColor: 'text-orange-600', rating: 4.7, bookingsToday: 18, gradient: 'from-orange-400 to-orange-600' },
  { id: 4, name: 'Badminton Hall', description: '8-court facility with professional lighting.', category: 'indoor', status: 'AVAILABLE', statusColor: 'bg-emerald-100 text-emerald-700', activeUsers: 14, iconBg: 'bg-gradient-to-br from-violet-100 to-violet-200', iconColor: 'text-violet-600', rating: 4.6, bookingsToday: 27, gradient: 'from-violet-400 to-violet-600' },
  { id: 5, name: 'Volleyball Court', description: 'High-clearance hall for volleyball and throwball.', category: 'indoor', status: 'AVAILABLE', statusColor: 'bg-emerald-100 text-emerald-700', activeUsers: 15, iconBg: 'bg-gradient-to-br from-cyan-100 to-cyan-200', iconColor: 'text-cyan-600', rating: 4.5, bookingsToday: 12, gradient: 'from-cyan-400 to-cyan-600' },
  { id: 6, name: 'Throw Ball', description: 'Dedicated court for recreational sessions.', category: 'indoor', status: 'AVAILABLE', statusColor: 'bg-emerald-100 text-emerald-700', activeUsers: 8, iconBg: 'bg-gradient-to-br from-pink-100 to-pink-200', iconColor: 'text-pink-600', rating: 4.4, bookingsToday: 9, gradient: 'from-pink-400 to-pink-600' },
  { id: 7, name: 'Chess', description: 'Quiet zone at the Innovation Center.', category: 'indoor', status: 'AVAILABLE', statusColor: 'bg-emerald-100 text-emerald-700', activeUsers: 6, iconBg: 'bg-gradient-to-br from-slate-100 to-slate-200', iconColor: 'text-slate-600', rating: 4.9, bookingsToday: 15, gradient: 'from-slate-400 to-slate-600' },
  { id: 8, name: 'Carrom', description: 'Multiple tournament boards available.', category: 'indoor', status: 'AVAILABLE', statusColor: 'bg-emerald-100 text-emerald-700', activeUsers: 4, iconBg: 'bg-gradient-to-br from-amber-100 to-amber-200', iconColor: 'text-amber-600', rating: 4.3, bookingsToday: 8, gradient: 'from-amber-400 to-amber-600' },
  // Outdoor Games
  { id: 9, name: 'Cricket', description: 'Full-sized ground with practice nets.', category: 'outdoor', status: 'AVAILABLE', statusColor: 'bg-emerald-100 text-emerald-700', activeUsers: 22, iconBg: 'bg-gradient-to-br from-green-100 to-green-200', iconColor: 'text-green-600', rating: 4.8, bookingsToday: 35, gradient: 'from-green-400 to-green-600' },
  { id: 10, name: 'Football', description: 'FIFA-standard field with floodlights.', category: 'outdoor', status: 'LIMITED', statusColor: 'bg-amber-100 text-amber-700', activeUsers: 28, iconBg: 'bg-gradient-to-br from-lime-100 to-lime-200', iconColor: 'text-lime-600', rating: 4.9, bookingsToday: 42, gradient: 'from-lime-400 to-lime-600' },
  { id: 11, name: 'Kabaddi', description: 'Professional mat with spectator seating.', category: 'outdoor', status: 'AVAILABLE', statusColor: 'bg-emerald-100 text-emerald-700', activeUsers: 14, iconBg: 'bg-gradient-to-br from-red-100 to-red-200', iconColor: 'text-red-600', rating: 4.5, bookingsToday: 11, gradient: 'from-red-400 to-red-600' },
  { id: 12, name: 'Kho-Kho', description: 'Traditional ground near the main stadium.', category: 'outdoor', status: 'AVAILABLE', statusColor: 'bg-emerald-100 text-emerald-700', activeUsers: 12, iconBg: 'bg-gradient-to-br from-yellow-100 to-yellow-200', iconColor: 'text-yellow-600', rating: 4.4, bookingsToday: 8, gradient: 'from-yellow-400 to-yellow-600' },
  { id: 13, name: 'Hockey', description: 'AstroTurf field for hockey practice.', category: 'outdoor', status: 'AVAILABLE', statusColor: 'bg-emerald-100 text-emerald-700', activeUsers: 18, iconBg: 'bg-gradient-to-br from-indigo-100 to-indigo-200', iconColor: 'text-indigo-600', rating: 4.6, bookingsToday: 14, gradient: 'from-indigo-400 to-indigo-600' },
  { id: 14, name: 'Handball', description: 'Outdoor court with proper markings.', category: 'outdoor', status: 'AVAILABLE', statusColor: 'bg-emerald-100 text-emerald-700', activeUsers: 10, iconBg: 'bg-gradient-to-br from-teal-100 to-teal-200', iconColor: 'text-teal-600', rating: 4.3, bookingsToday: 6, gradient: 'from-teal-400 to-teal-600' },
  // Aquatic
  { id: 15, name: 'Swimming Pool (25m)', description: 'Heated pool with 6 lanes for training.', category: 'aquatic', status: 'AVAILABLE', statusColor: 'bg-emerald-100 text-emerald-700', activeUsers: 20, iconBg: 'bg-gradient-to-br from-sky-100 to-sky-200', iconColor: 'text-sky-600', rating: 4.8, bookingsToday: 28, gradient: 'from-sky-400 to-sky-600' },
  { id: 16, name: 'Swimming Pool (50m)', description: 'Olympic-sized pool with diving boards.', category: 'aquatic', status: 'LIMITED', statusColor: 'bg-amber-100 text-amber-700', activeUsers: 25, iconBg: 'bg-gradient-to-br from-blue-100 to-blue-200', iconColor: 'text-blue-600', rating: 4.9, bookingsToday: 33, gradient: 'from-blue-400 to-blue-600' },
  // Team Sports
  { id: 17, name: 'Cricket (Team)', description: 'Book for full team practice sessions.', category: 'team', status: 'AVAILABLE', statusColor: 'bg-emerald-100 text-emerald-700', activeUsers: 22, iconBg: 'bg-gradient-to-br from-green-100 to-green-200', iconColor: 'text-green-600', rating: 4.8, bookingsToday: 12, gradient: 'from-green-400 to-green-600' },
  { id: 18, name: 'Football (Team)', description: 'Full team match bookings available.', category: 'team', status: 'FULL', statusColor: 'bg-rose-100 text-rose-700', activeUsers: 44, iconBg: 'bg-gradient-to-br from-lime-100 to-lime-200', iconColor: 'text-lime-600', rating: 4.9, bookingsToday: 8, gradient: 'from-lime-400 to-lime-600' },
  { id: 19, name: 'Kabaddi (Team)', description: 'Inter-department match slots.', category: 'team', status: 'AVAILABLE', statusColor: 'bg-emerald-100 text-emerald-700', activeUsers: 14, iconBg: 'bg-gradient-to-br from-red-100 to-red-200', iconColor: 'text-red-600', rating: 4.5, bookingsToday: 6, gradient: 'from-red-400 to-red-600' },
  { id: 20, name: 'Kho-Kho (Team)', description: 'Tournament practice sessions.', category: 'team', status: 'AVAILABLE', statusColor: 'bg-emerald-100 text-emerald-700', activeUsers: 12, iconBg: 'bg-gradient-to-br from-yellow-100 to-yellow-200', iconColor: 'text-yellow-600', rating: 4.4, bookingsToday: 4, gradient: 'from-yellow-400 to-yellow-600' },
  { id: 21, name: 'Hockey (Team)', description: 'Full team training sessions.', category: 'team', status: 'LIMITED', statusColor: 'bg-amber-100 text-amber-700', activeUsers: 22, iconBg: 'bg-gradient-to-br from-indigo-100 to-indigo-200', iconColor: 'text-indigo-600', rating: 4.6, bookingsToday: 5, gradient: 'from-indigo-400 to-indigo-600' },
  { id: 22, name: 'Volleyball (Team)', description: 'Team vs team match slots.', category: 'team', status: 'AVAILABLE', statusColor: 'bg-emerald-100 text-emerald-700', activeUsers: 12, iconBg: 'bg-gradient-to-br from-cyan-100 to-cyan-200', iconColor: 'text-cyan-600', rating: 4.5, bookingsToday: 7, gradient: 'from-cyan-400 to-cyan-600' },
  // Track & Field
  { id: 23, name: '100m Track', description: 'Professional synthetic track.', category: 'track', status: 'AVAILABLE', statusColor: 'bg-emerald-100 text-emerald-700', activeUsers: 8, iconBg: 'bg-gradient-to-br from-orange-100 to-orange-200', iconColor: 'text-orange-600', rating: 4.7, bookingsToday: 18, gradient: 'from-orange-400 to-orange-600' },
  { id: 24, name: '200m Track', description: 'Curve track with timing system.', category: 'track', status: 'AVAILABLE', statusColor: 'bg-emerald-100 text-emerald-700', activeUsers: 6, iconBg: 'bg-gradient-to-br from-rose-100 to-rose-200', iconColor: 'text-rose-600', rating: 4.6, bookingsToday: 14, gradient: 'from-rose-400 to-rose-600' },
  { id: 25, name: '400m Track', description: 'Full oval track for endurance.', category: 'track', status: 'AVAILABLE', statusColor: 'bg-emerald-100 text-emerald-700', activeUsers: 10, iconBg: 'bg-gradient-to-br from-purple-100 to-purple-200', iconColor: 'text-purple-600', rating: 4.8, bookingsToday: 22, gradient: 'from-purple-400 to-purple-600' },
  { id: 26, name: 'Relay Track', description: 'Baton exchange zones marked.', category: 'track', status: 'LIMITED', statusColor: 'bg-amber-100 text-amber-700', activeUsers: 16, iconBg: 'bg-gradient-to-br from-fuchsia-100 to-fuchsia-200', iconColor: 'text-fuchsia-600', rating: 4.5, bookingsToday: 8, gradient: 'from-fuchsia-400 to-fuchsia-600' },
  { id: 27, name: 'Long Jump', description: 'Sand pit with runway.', category: 'track', status: 'AVAILABLE', statusColor: 'bg-emerald-100 text-emerald-700', activeUsers: 4, iconBg: 'bg-gradient-to-br from-amber-100 to-amber-200', iconColor: 'text-amber-600', rating: 4.4, bookingsToday: 11, gradient: 'from-amber-400 to-amber-600' },
  { id: 28, name: 'High Jump', description: 'Professional landing mat included.', category: 'track', status: 'AVAILABLE', statusColor: 'bg-emerald-100 text-emerald-700', activeUsers: 3, iconBg: 'bg-gradient-to-br from-emerald-100 to-emerald-200', iconColor: 'text-emerald-600', rating: 4.3, bookingsToday: 9, gradient: 'from-emerald-400 to-emerald-600' },
  // Turf
  { id: 29, name: 'Cricket Turf', description: 'Premium turf for team matches only.', category: 'turf', status: 'LIMITED', statusColor: 'bg-amber-100 text-amber-700', activeUsers: 22, iconBg: 'bg-gradient-to-br from-green-100 to-green-200', iconColor: 'text-green-600', rating: 4.9, bookingsToday: 6, gradient: 'from-green-400 to-green-600' },
  { id: 30, name: 'Football Turf', description: 'FIFA-quality artificial turf.', category: 'turf', status: 'FULL', statusColor: 'bg-rose-100 text-rose-700', activeUsers: 44, iconBg: 'bg-gradient-to-br from-lime-100 to-lime-200', iconColor: 'text-lime-600', rating: 5.0, bookingsToday: 8, gradient: 'from-lime-400 to-lime-600' }
]

// Animated Counter Component
const AnimatedCounter = ({ value, suffix = '' }: { value: number; suffix?: string }) => {
  const [count, setCount] = useState(0)
  
  useEffect(() => {
    const duration = 1800
    const steps = 60
    const increment = value / steps
    let current = 0
    
    const timer = setInterval(() => {
      current += increment
      if (current >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)
    
    return () => clearInterval(timer)
  }, [value])
  
  return <span>{count}{suffix}</span>
}

// Sport Icon component with dynamic display
const SportIcon = ({ sport }: { sport: typeof sportsData[0] }) => {
  const icons: Record<string, React.ReactNode> = {
    indoor: <Target className={`w-7 h-7 ${sport.iconColor}`} />,
    outdoor: <Flame className={`w-7 h-7 ${sport.iconColor}`} />,
    aquatic: <Zap className={`w-7 h-7 ${sport.iconColor}`} />,
    team: <Users className={`w-7 h-7 ${sport.iconColor}`} />,
    track: <Activity className={`w-7 h-7 ${sport.iconColor}`} />,
    turf: <Award className={`w-7 h-7 ${sport.iconColor}`} />
  }
  return <>{icons[sport.category] || <Dumbbell className={`w-7 h-7 ${sport.iconColor}`} />}</>
}

// Quick stats data
const quickStats = [
  { label: 'Active Now', value: 127, icon: Users, color: 'text-blue-600', bg: 'bg-gradient-to-br from-blue-50 via-indigo-50 to-blue-100', iconBg: 'bg-gradient-to-br from-blue-500 to-indigo-600', shadow: 'shadow-blue-200/60' },
  { label: 'Bookings Today', value: 342, icon: Calendar, color: 'text-emerald-600', bg: 'bg-gradient-to-br from-emerald-50 via-teal-50 to-emerald-100', iconBg: 'bg-gradient-to-br from-emerald-500 to-teal-600', shadow: 'shadow-emerald-200/60' },
  { label: 'Avg. Wait', value: 8, suffix: ' min', icon: Clock, color: 'text-amber-600', bg: 'bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100', iconBg: 'bg-gradient-to-br from-amber-500 to-orange-600', shadow: 'shadow-amber-200/60' },
  { label: 'Top Rated', value: 5.0, icon: Star, color: 'text-rose-600', bg: 'bg-gradient-to-br from-rose-50 via-pink-50 to-rose-100', iconBg: 'bg-gradient-to-br from-rose-500 to-pink-600', shadow: 'shadow-rose-200/60' }
]

// Floating Orb Component for background
const FloatingOrb = ({ delay, size, color, left, top }: { delay: number; size: number; color: string; left: string; top: string }) => (
  <motion.div
    className={`absolute ${color} rounded-full blur-3xl opacity-20 pointer-events-none`}
    style={{ width: size, height: size, left, top }}
    animate={{
      y: [0, -40, 0],
      x: [0, 20, 0],
      scale: [1, 1.15, 1],
    }}
    transition={{
      duration: 10,
      delay,
      repeat: Infinity,
      ease: 'easeInOut'
    }}
  />
)

// Particle Component
const Particle = ({ index }: { index: number }) => (
  <motion.div
    className="absolute w-1 h-1 bg-blue-400 rounded-full opacity-40"
    style={{
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
    }}
    animate={{
      y: [0, -100, 0],
      opacity: [0, 0.6, 0],
    }}
    transition={{
      duration: 4 + Math.random() * 3,
      delay: index * 0.5,
      repeat: Infinity,
      ease: 'easeInOut'
    }}
  />
)

export default function HomePage() {
  const { logout, user } = useAuth()
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Mouse parallax
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springConfig = { stiffness: 50, damping: 30 }
  const parallaxX = useSpring(useTransform(mouseX, [0, typeof window !== 'undefined' ? window.innerWidth : 1920], [-15, 15]), springConfig)
  const parallaxY = useSpring(useTransform(mouseY, [0, typeof window !== 'undefined' ? window.innerHeight : 1080], [-15, 15]), springConfig)

  const handleMouseMove = (e: React.MouseEvent) => {
    mouseX.set(e.clientX)
    mouseY.set(e.clientY)
  }

  // Filter sports
  const filteredSports = useMemo(() => {
    let filtered = sportsData
    if (activeCategory !== 'all') {
      filtered = filtered.filter(sport => sport.category === activeCategory)
    }
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(sport => 
        sport.name.toLowerCase().includes(query) ||
        sport.description.toLowerCase().includes(query)
      )
    }
    return filtered
  }, [activeCategory, searchQuery])

  return (
    <motion.div 
      className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/50 overflow-hidden relative"
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Animated Background Orbs */}
      <FloatingOrb delay={0} size={500} color="bg-blue-400" left="5%" top="15%" />
      <FloatingOrb delay={3} size={400} color="bg-purple-400" left="75%" top="5%" />
      <FloatingOrb delay={5} size={450} color="bg-emerald-400" left="85%" top="55%" />
      <FloatingOrb delay={2} size={350} color="bg-amber-400" left="-5%" top="65%" />
      <FloatingOrb delay={4} size={300} color="bg-pink-400" left="40%" top="80%" />

      {/* Floating Particles */}
      {mounted && [...Array(8)].map((_, i) => <Particle key={i} index={i} />)}

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.015)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />

      {/* Header */}
      <motion.header 
        className="sticky top-0 z-50 bg-white/60 backdrop-blur-2xl border-b border-white/40 shadow-lg shadow-slate-200/20"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 80, damping: 20, delay: 0.1 }}
      >
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.div 
              className="flex items-center gap-3"
              variants={slideInLeft}
              initial="hidden"
              animate="visible"
            >
              <motion.div 
                className="w-14 h-14 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-xl shadow-blue-400/40 relative overflow-hidden"
                whileHover={{ rotate: [0, -5, 5, 0], scale: 1.05 }}
                transition={{ duration: 0.5 }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/30 to-white/0"
                  animate={{ x: ['-100%', '100%'] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                />
                <Trophy className="w-7 h-7 text-white relative z-10" />
              </motion.div>
              <div>
                <h1 className="font-bold text-slate-800 text-xl tracking-tight">CampusPlay</h1>
                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                  <motion.span
                    animate={{ scale: [1, 1.3, 1], opacity: [1, 0.7, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-2 h-2 bg-emerald-500 rounded-full shadow-lg shadow-emerald-400/50"
                  />
                  <MapPin className="w-3 h-3" />
                  <span>BIT Sathy Campus</span>
                </div>
              </div>
            </motion.div>

            {/* Search Bar */}
            <motion.div 
              className="hidden md:flex flex-1 max-w-xl mx-8"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, type: 'spring' }}
            >
              <div className="relative w-full group">
                <motion.div
                  className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-2xl opacity-0 group-focus-within:opacity-20 blur-sm transition-opacity"
                />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-blue-500 transition-colors z-10" />
                <input
                  type="text"
                  placeholder="Search sports, facilities, events..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-white/90 border border-slate-200/60 rounded-2xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-100/80 transition-all shadow-sm relative z-10"
                />
              </div>
            </motion.div>

            {/* Right Actions */}
            <motion.div 
              className="flex items-center gap-4"
              variants={slideInRight}
              initial="hidden"
              animate="visible"
            >
              <motion.button 
                className="relative p-3 bg-white/80 hover:bg-white rounded-xl transition-all shadow-md hover:shadow-lg"
                whileHover={{ scale: 1.08, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Bell className="w-5 h-5 text-slate-600" />
                <motion.span 
                  className="absolute top-2 right-2 w-3 h-3 bg-gradient-to-r from-rose-500 to-pink-500 rounded-full border-2 border-white"
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              </motion.button>
              
              <div className="flex items-center gap-3 pl-4 border-l border-slate-200/50">
                <motion.div 
                  className="w-12 h-12 bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 rounded-full flex items-center justify-center shadow-xl shadow-blue-300/40 ring-4 ring-white/50"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <User className="w-5 h-5 text-white" />
                </motion.div>
                <div className="hidden sm:block">
                  <p className="text-sm font-bold text-slate-800">{user?.email?.split('@')[0] || 'Student'}</p>
                  <p className="text-xs text-slate-500">Welcome back!</p>
                </div>
              </div>

              <motion.button
                onClick={logout}
                className="p-3 bg-slate-100/80 hover:bg-rose-100 rounded-xl transition-all group shadow-sm"
                whileHover={{ scale: 1.08, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <LogOut className="w-5 h-5 text-slate-500 group-hover:text-rose-500 transition-colors" />
              </motion.button>
            </motion.div>
          </div>
        </div>
      </motion.header>

      {/* Hero Stats Section */}
      <motion.section 
        className="max-w-7xl mx-auto px-4 py-10 relative"
        style={{ x: parallaxX, y: parallaxY }}
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {quickStats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.04, 
                y: -8,
                transition: { type: 'spring', stiffness: 400, damping: 15 }
              }}
              className={`${stat.bg} rounded-3xl p-6 border border-white/60 shadow-xl ${stat.shadow} backdrop-blur-sm relative overflow-hidden cursor-pointer group`}
            >
              {/* Animated shimmer */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/60 to-white/0 -skew-x-12"
                animate={{ x: ['-200%', '200%'] }}
                transition={{ duration: 3, repeat: Infinity, repeatDelay: 2, ease: 'easeInOut' }}
              />
              
              <div className="flex items-center gap-4 relative z-10">
                <motion.div 
                  className={`w-14 h-14 ${stat.iconBg} rounded-2xl flex items-center justify-center shadow-lg`}
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  <stat.icon className="w-7 h-7 text-white" />
                </motion.div>
                <div>
                  <p className={`text-4xl font-extrabold ${stat.color} tracking-tight`}>
                    <AnimatedCounter value={typeof stat.value === 'number' ? stat.value : parseFloat(String(stat.value))} suffix={stat.suffix || ''} />
                  </p>
                  <p className="text-sm text-slate-600 font-semibold">{stat.label}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      {/* Category Tabs */}
      <section className="max-w-7xl mx-auto px-4 py-4">
        <motion.div 
          className="flex items-center gap-3 overflow-x-auto pb-3 scrollbar-hide"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, type: 'spring' }}
        >
          {categories.map((cat, index) => {
            const isActive = activeCategory === cat.id
            return (
              <motion.button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.08 * index, type: 'spring' }}
                whileHover={{ scale: 1.06, y: -3 }}
                whileTap={{ scale: 0.95 }}
                className={`relative px-6 py-3.5 rounded-2xl text-sm font-bold whitespace-nowrap transition-all flex items-center gap-2.5 ${
                  isActive
                    ? `bg-gradient-to-r ${cat.gradient} text-white shadow-xl ${cat.shadow}`
                    : 'bg-white/80 text-slate-600 border border-slate-200/60 hover:bg-white shadow-md hover:shadow-lg'
                }`}
              >
                <cat.icon className="w-4 h-4" />
                {cat.name}
                <span className={`text-xs px-2.5 py-1 rounded-full font-bold ${
                  isActive
                    ? 'bg-white/25 text-white'
                    : 'bg-slate-100 text-slate-500'
                }`}>
                  {cat.count}
                </span>
              </motion.button>
            )
          })}
        </motion.div>
      </section>

      {/* Main Sports Section */}
      <section className="max-w-7xl mx-auto px-4 py-6 relative z-10">
        {/* Section Header */}
        <motion.div 
          className="flex items-center justify-between mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div>
            <motion.h2 
              className="text-3xl font-extrabold text-slate-800 tracking-tight"
              key={activeCategory}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              {categories.find(c => c.id === activeCategory)?.name || 'All Sports'}
            </motion.h2>
            <motion.p 
              className="text-slate-500 mt-1 font-medium"
              key={`count-${filteredSports.length}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {filteredSports.length} facilities available for booking
            </motion.p>
          </div>
          
          <div className="flex items-center gap-3">
            {/* View Toggle */}
            <div className="flex items-center bg-white/80 rounded-xl p-1.5 border border-slate-200/60 shadow-md">
              {[
                { mode: 'grid' as const, icon: LayoutGrid },
                { mode: 'list' as const, icon: List }
              ].map(({ mode, icon: Icon }) => (
                <motion.button
                  key={mode}
                  onClick={() => setViewMode(mode)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className={`p-2.5 rounded-lg transition-all ${
                    viewMode === mode 
                      ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-300/50' 
                      : 'text-slate-400 hover:text-slate-600'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </motion.button>
              ))}
            </div>
            
            <motion.button 
              className="flex items-center gap-2 px-5 py-3 bg-white/80 border border-slate-200/60 rounded-xl text-sm font-bold text-slate-600 hover:bg-white shadow-md hover:shadow-lg transition-all"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <Filter className="w-4 h-4" />
              Filters
            </motion.button>
          </div>
        </motion.div>

        {/* Sports Grid/List */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeCategory}-${viewMode}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.35 }}
            className={viewMode === 'grid' 
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
              : 'flex flex-col gap-4'
            }
          >
            {filteredSports.map((sport, index) => (
              viewMode === 'grid' ? (
                <motion.div
                  key={sport.id}
                  initial={{ opacity: 0, y: 40, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0.04 * index, type: 'spring', stiffness: 100, damping: 15 }}
                  whileHover={{ 
                    y: -12, 
                    scale: 1.02,
                    transition: { type: 'spring', stiffness: 400, damping: 20 }
                  }}
                  className="bg-white/90 backdrop-blur-xl rounded-3xl p-6 border border-white/60 shadow-xl shadow-slate-200/40 cursor-pointer group relative overflow-hidden"
                >
                  {/* Gradient hover overlay */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${sport.gradient} opacity-0 group-hover:opacity-[0.06] transition-opacity duration-500`}
                  />
                  
                  {/* Shine effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700"
                  />

                  {/* Animated border */}
                  <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-blue-200/50 transition-colors duration-300" />

                  {/* Header */}
                  <div className="flex items-start justify-between mb-4 relative z-10">
                    <motion.div 
                      className={`w-16 h-16 ${sport.iconBg} rounded-2xl flex items-center justify-center shadow-lg`}
                      whileHover={{ rotate: [0, -15, 15, 0], scale: 1.15 }}
                      transition={{ duration: 0.5 }}
                    >
                      <SportIcon sport={sport} />
                    </motion.div>
                    <motion.span 
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold ${sport.statusColor} shadow-sm`}
                      whileHover={{ scale: 1.1 }}
                    >
                      {sport.status}
                    </motion.span>
                  </div>

                  {/* Info */}
                  <h3 className="font-bold text-slate-800 text-lg mb-2 group-hover:text-blue-600 transition-colors relative z-10">
                    {sport.name}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-4 line-clamp-2 relative z-10">
                    {sport.description}
                  </p>

                  {/* Stats */}
                  <div className="flex items-center gap-3 mb-4 text-xs relative z-10">
                    <motion.div 
                      className="flex items-center gap-1.5 bg-slate-50/80 px-3 py-2 rounded-xl font-medium text-slate-600"
                      whileHover={{ scale: 1.05 }}
                    >
                      <Users className="w-3.5 h-3.5 text-blue-500" />
                      <span>{sport.activeUsers} active</span>
                    </motion.div>
                    <motion.div 
                      className="flex items-center gap-1 bg-amber-50/80 px-3 py-2 rounded-xl"
                      whileHover={{ scale: 1.05 }}
                    >
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                      <span className="font-bold text-slate-700">{sport.rating}</span>
                    </motion.div>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100 relative z-10">
                    <div className="flex items-center gap-1.5 text-slate-500 text-xs font-semibold">
                      <Sparkles className="w-4 h-4 text-amber-500" />
                      <span>{sport.bookingsToday} bookings today</span>
                    </div>
                    <motion.div
                      className="w-8 h-8 bg-blue-50 rounded-full flex items-center justify-center group-hover:bg-blue-100 transition-colors"
                      whileHover={{ x: 5, scale: 1.1 }}
                    >
                      <ChevronRight className="w-5 h-5 text-blue-500" />
                    </motion.div>
                  </div>
                </motion.div>
              ) : (
                /* List View Card */
                <motion.div
                  key={sport.id}
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * index, type: 'spring' }}
                  whileHover={{ x: 10, scale: 1.01 }}
                  className="bg-white/90 backdrop-blur-xl rounded-2xl px-6 py-5 border border-white/60 shadow-xl shadow-slate-200/40 cursor-pointer group flex items-center gap-6"
                >
                  <motion.div 
                    className={`w-16 h-16 ${sport.iconBg} rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg`}
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <SportIcon sport={sport} />
                  </motion.div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-bold text-slate-800 text-lg group-hover:text-blue-600 transition-colors">
                        {sport.name}
                      </h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${sport.statusColor}`}>
                        {sport.status}
                      </span>
                    </div>
                    <p className="text-slate-500 text-sm truncate">{sport.description}</p>
                  </div>

                  <div className="hidden md:flex items-center gap-10 flex-shrink-0">
                    <div className="text-center">
                      <p className="text-2xl font-extrabold text-slate-800">{sport.activeUsers}</p>
                      <p className="text-xs text-slate-500 font-medium">Active</p>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center gap-1 justify-center">
                        <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                        <span className="text-2xl font-extrabold text-slate-800">{sport.rating}</span>
                      </div>
                      <p className="text-xs text-slate-500 font-medium">Rating</p>
                    </div>
                  </div>

                  <motion.div 
                    className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center group-hover:bg-blue-100 transition-colors"
                    whileHover={{ x: 8, scale: 1.15 }}
                  >
                    <ChevronRight className="w-6 h-6 text-blue-500" />
                  </motion.div>
                </motion.div>
              )
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Empty State */}
        {filteredSports.length === 0 && (
          <motion.div 
            className="text-center py-24"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring' }}
          >
            <motion.div 
              className="w-24 h-24 bg-gradient-to-br from-slate-100 to-slate-200 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            >
              <Search className="w-12 h-12 text-slate-400" />
            </motion.div>
            <h3 className="text-2xl font-bold text-slate-800 mb-3">No facilities found</h3>
            <p className="text-slate-500 text-lg">Try adjusting your search or filter criteria</p>
          </motion.div>
        )}
      </section>

      {/* Bottom Spacing */}
      <div className="h-16" />
    </motion.div>
  )
}
