import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Search,
  Bell,
  User,
  Zap,
  Sun,
  Heart,
  ArrowRight,
  Trophy,
  MapPin,
  LayoutGrid,
  List,
  ChevronRight,
  Users,
  Sparkles
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'

// Sport categories for filter tabs
const categories = ['All', 'Indoor', 'Outdoor', 'Aquatic', 'Team', 'Track & Field', 'Turf']

// Most active sports data
const activeSports = [
  { id: 1, name: 'Table Tennis', category: 'Indoor Category', color: 'bg-slate-100', iconColor: 'text-slate-600', bookings: 156 },
  { id: 2, name: 'Shuttle', category: 'Indoor Category', color: 'bg-emerald-100', iconColor: 'text-emerald-600', bookings: 142 },
  { id: 3, name: 'Basketball (Indoor)', category: 'Indoor Category', color: 'bg-orange-100', iconColor: 'text-orange-600', bookings: 128 },
  { id: 4, name: 'Badminton Hall', category: 'Indoor Category', color: 'bg-slate-100', iconColor: 'text-slate-600', bookings: 115 }
]

// Mock avatar images (using placeholders)
const activeStudents = [
  { id: 1, name: 'Student 1' },
  { id: 2, name: 'Student 2' },
  { id: 3, name: 'Student 3' },
  { id: 4, name: 'Student 4' }
]

// Ticker announcements
const announcements = [
  'INTER-CAMPUS FINALS: OCT 24',
  'NEW TURF BOOKING OPEN',
  'SWIMMING TRIALS @ 5PM'
]

// All facilities data
const facilities = [
  { 
    id: 1, 
    name: 'Table Tennis', 
    description: 'Olympic standard boards at the Student Center.',
    status: 'AVAILABLE',
    statusColor: 'bg-emerald-100 text-emerald-700',
    activeUsers: 17,
    iconBg: 'bg-blue-50',
    icon: (
      <svg className="w-6 h-6 text-blue-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <line x1="3" y1="9" x2="21" y2="9" />
        <line x1="9" y1="3" x2="9" y2="21" />
      </svg>
    )
  },
  { 
    id: 2, 
    name: 'Shuttle', 
    description: 'Professional indoor court with non-marking flooring.',
    status: 'LIMITED',
    statusColor: 'bg-amber-100 text-amber-700',
    activeUsers: 10,
    iconBg: 'bg-emerald-50',
    icon: (
      <svg className="w-6 h-6 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 12h4l2 -9l4 18l2 -9h4" />
      </svg>
    )
  },
  { 
    id: 3, 
    name: 'Basketball (Indoor)', 
    description: 'Polished wooden court for team tournaments.',
    status: 'FULL',
    statusColor: 'bg-rose-100 text-rose-700',
    activeUsers: 11,
    iconBg: 'bg-orange-50',
    icon: (
      <svg className="w-6 h-6 text-orange-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3v18" />
        <path d="M3.5 9h17" />
        <path d="M3.5 15h17" />
      </svg>
    )
  },
  { 
    id: 4, 
    name: 'Badminton Hall', 
    description: '8-court facility with professional lighting.',
    status: 'AVAILABLE',
    statusColor: 'bg-emerald-100 text-emerald-700',
    activeUsers: 14,
    iconBg: 'bg-violet-50',
    icon: (
      <svg className="w-6 h-6 text-violet-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="3" />
        <circle cx="12" cy="12" r="8" />
      </svg>
    )
  },
  { 
    id: 5, 
    name: 'Volleyball Court', 
    description: 'High-clearance hall for volleyball and throwball.',
    status: 'AVAILABLE',
    statusColor: 'bg-emerald-100 text-emerald-700',
    activeUsers: 15,
    iconBg: 'bg-blue-50',
    icon: (
      <svg className="w-6 h-6 text-blue-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 3l9 4.5v9L12 21l-9-4.5v-9L12 3z" />
      </svg>
    )
  },
  { 
    id: 6, 
    name: 'Throw Ball', 
    description: 'Dedicated court for recreational sessions.',
    status: 'AVAILABLE',
    statusColor: 'bg-emerald-100 text-emerald-700',
    activeUsers: 16,
    iconBg: 'bg-pink-50',
    icon: (
      <svg className="w-6 h-6 text-pink-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    )
  },
  { 
    id: 7, 
    name: 'Chess', 
    description: 'Quiet zone at the Innovation Center.',
    status: 'AVAILABLE',
    statusColor: 'bg-emerald-100 text-emerald-700',
    activeUsers: 8,
    iconBg: 'bg-slate-100',
    icon: (
      <svg className="w-6 h-6 text-slate-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M8 16l-1.447.724a1 1 0 0 0-.553.894V20h12v-2.382a1 1 0 0 0-.553-.894L16 16" />
        <path d="M8.5 16v-2.5a4 4 0 0 1 7 0V16" />
        <path d="M12 4v2" />
        <path d="M10 6h4" />
      </svg>
    )
  },
  { 
    id: 8, 
    name: 'Carrom', 
    description: 'Multiple tournament boards available.',
    status: 'AVAILABLE',
    statusColor: 'bg-emerald-100 text-emerald-700',
    activeUsers: 8,
    iconBg: 'bg-amber-50',
    icon: (
      <svg className="w-6 h-6 text-amber-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="12" cy="12" r="2" />
        <circle cx="7" cy="7" r="1" />
        <circle cx="17" cy="7" r="1" />
        <circle cx="7" cy="17" r="1" />
        <circle cx="17" cy="17" r="1" />
      </svg>
    )
  }
]

export default function StudentDashboard() {
  const { logout } = useAuth()
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  // Generate student ID from user
  const studentId = `#BIT${Math.floor(1000 + Math.random() * 9000)}`

  return (
    <div className="min-h-screen bg-[#fcfdfe]">
      {/* Ticker Bar */}
      <div className="bg-slate-800 text-white py-2 overflow-hidden">
        <div className="flex items-center justify-between px-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-8 overflow-hidden">
            <motion.div 
              className="flex items-center gap-8 whitespace-nowrap"
              animate={{ x: [0, -500] }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            >
              {[...announcements, ...announcements].map((text, i) => (
                <span key={i} className="flex items-center gap-2 text-sm">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                  {text}
                </span>
              ))}
            </motion.div>
          </div>
          <span className="text-emerald-400 font-semibold text-sm whitespace-nowrap ml-4">
            BIT SATHY ATHLETIC PORTAL V2.0
          </span>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-sm">BIT</span>
              </div>
              <div>
                <h1 className="font-bold text-slate-800 text-lg leading-tight">CampusPlay</h1>
                <div className="flex items-center gap-1 text-xs text-slate-500">
                  <MapPin className="w-3 h-3" />
                  <span>BIT Sathy Campus</span>
                </div>
              </div>
            </div>

            {/* Category Tabs */}
            <div className="hidden md:flex items-center bg-slate-50 rounded-full p-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    activeCategory === cat
                      ? 'bg-white text-slate-800 shadow-sm'
                      : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-slate-50 rounded-xl transition-colors relative">
                <Bell className="w-5 h-5 text-slate-600" />
              </button>
              
              <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
                <div className="w-9 h-9 bg-slate-100 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-slate-500" />
                </div>
                <div className="hidden sm:block">
                  <p className="text-xs text-slate-400">STUDENT ID</p>
                  <p className="font-semibold text-slate-800 text-sm">{studentId}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Left Content */}
          <div>
            {/* Facilities Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full mb-6"
            >
              <Zap className="w-4 h-4" />
              <span className="font-semibold text-sm">24 FACILITIES OPEN TODAY</span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl lg:text-6xl font-black text-slate-800 leading-tight mb-4"
            >
              Unleash Your
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-500">
                Sporting Spirit
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-slate-600 text-lg mb-8 max-w-md"
            >
              Sathyamangalam's premier athletic reservation hub. Book courts, track your progress, and join the BIT athlete community.
            </motion.p>

            {/* Search Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="relative max-w-md"
            >
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Find your favorite sport..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-50 transition-all"
              />
            </motion.div>
          </div>

          {/* Right Content - Campus Conditions Widget */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-3xl p-6 shadow-xl shadow-slate-200/50 border border-slate-100"
          >
            {/* Widget Header */}
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-slate-800">Campus Conditions</h3>
                <p className="text-slate-500 text-sm">Live from Sathy MET Station</p>
              </div>
              <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center">
                <Sun className="w-6 h-6 text-amber-500" />
              </div>
            </div>

            {/* Weather Stats */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-slate-50 rounded-2xl p-4">
                <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">Temperature</p>
                <p className="text-3xl font-bold text-slate-800">28°C</p>
                <p className="text-emerald-600 font-medium text-sm mt-1">PERFECT FOR TURF</p>
              </div>
              <div className="bg-slate-50 rounded-2xl p-4">
                <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">Humidity</p>
                <p className="text-3xl font-bold text-slate-800">62%</p>
                <p className="text-emerald-600 font-medium text-sm mt-1">BREEZY WINDS</p>
              </div>
            </div>

            {/* Active Students */}
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="flex -space-x-2">
                  {activeStudents.map((student, i) => (
                    <div 
                      key={student.id}
                      className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-200 to-slate-300 border-2 border-white flex items-center justify-center overflow-hidden"
                    >
                      <img 
                        src={`https://i.pravatar.cc/40?img=${i + 10}`}
                        alt={student.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                  <div className="w-10 h-10 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center text-white text-xs font-bold">
                    +12
                  </div>
                </div>
              </div>
              <p className="text-slate-500 text-sm">Students currently at the track</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Most Active This Week Section */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
            <h2 className="text-xl font-bold text-slate-800">Most Active This Week</h2>
          </div>
          <button className="flex items-center gap-1 text-emerald-600 font-semibold text-sm hover:text-emerald-700 transition-colors">
            View History
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {activeSports.map((sport, index) => (
            <motion.div
              key={sport.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-lg transition-all cursor-pointer group"
            >
              {/* Icon */}
              <div className={`w-12 h-12 ${sport.color} rounded-xl flex items-center justify-center mb-4`}>
                <Trophy className={`w-6 h-6 ${sport.iconColor}`} />
              </div>

              {/* Sport Info */}
              <h3 className="font-bold text-slate-800 mb-1 group-hover:text-emerald-600 transition-colors">
                {sport.name}
              </h3>
              <p className="text-slate-500 text-sm">{sport.category}</p>

              {/* Booking Bar - appears on the reference as a progress indicator */}
              <div className="mt-4 pt-4 border-t border-slate-100">
                <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                  <span>Bookings</span>
                  <span className="font-semibold text-slate-700">{sport.bookings}</span>
                </div>
                <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(sport.bookings / 160) * 100}%` }}
                    transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                    className={`h-full rounded-full ${
                      index === 1 ? 'bg-emerald-500' : index === 2 ? 'bg-orange-500' : 'bg-slate-400'
                    }`}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Explore All Facilities Section */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 italic">Explore All Facilities</h2>
            <p className="text-slate-400 text-sm uppercase tracking-wider mt-1">AVAILABLE FOR BIT STUDENTS & STAFF</p>
          </div>
          <div className="flex items-center gap-3">
            {/* View Toggle */}
            <div className="flex items-center bg-slate-100 rounded-xl p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2.5 rounded-lg transition-all duration-200 ${
                  viewMode === 'grid' 
                    ? 'bg-white shadow-sm text-blue-600' 
                    : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                <LayoutGrid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2.5 rounded-lg transition-all duration-200 ${
                  viewMode === 'list' 
                    ? 'bg-white shadow-sm text-blue-600' 
                    : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
            {/* Sort Dropdown */}
            <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
              SORT: DEFAULT
              <ChevronRight className="w-4 h-4 rotate-90" />
            </button>
          </div>
        </div>

        {/* Facilities Grid/List View */}
        <AnimatePresence mode="wait">
          <motion.div
            key={viewMode}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className={viewMode === 'grid' 
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'
              : 'flex flex-col gap-4'
            }
          >
            {facilities.map((facility, index) => (
              viewMode === 'grid' ? (
                /* Grid Card */
                <motion.div
                  key={facility.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * index }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                >
                  {/* Header Row */}
                  <div className="flex items-start justify-between mb-4">
                    {/* Icon */}
                    <div className={`w-14 h-14 ${facility.iconBg} rounded-2xl flex items-center justify-center`}>
                      {facility.icon}
                    </div>
                    {/* Status & Active */}
                    <div className="flex flex-col items-end gap-1">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${facility.statusColor}`}>
                        {facility.status}
                      </span>
                      <div className="flex items-center gap-1 text-slate-400 text-xs">
                        <Users className="w-3 h-3" />
                        <span>{facility.activeUsers} active</span>
                      </div>
                    </div>
                  </div>

                  {/* Facility Info */}
                  <h3 className="font-bold text-slate-900 text-lg mb-2">
                    {facility.name}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-6">
                    {facility.description}
                  </p>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <div className="flex items-center gap-1 text-slate-500 text-xs font-semibold uppercase tracking-wide">
                      <Sparkles className="w-3 h-3 text-amber-500" />
                      BIT SATHY FACILITY
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-slate-500 transition-colors" />
                  </div>
                </motion.div>
              ) : (
                /* List Row */
                <motion.div
                  key={facility.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * index }}
                  whileHover={{ x: 4, transition: { duration: 0.2 } }}
                  className="bg-white rounded-2xl px-6 py-5 border border-slate-100 shadow-sm hover:shadow-md transition-all cursor-pointer group flex items-center gap-6"
                >
                  {/* Icon */}
                  <div className={`w-14 h-14 ${facility.iconBg} rounded-2xl flex items-center justify-center flex-shrink-0`}>
                    {facility.icon}
                  </div>

                  {/* Facility Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-bold text-slate-900 text-lg">
                        {facility.name}
                      </h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${facility.statusColor}`}>
                        {facility.status}
                      </span>
                    </div>
                    <p className="text-slate-500 text-sm truncate">
                      {facility.description}
                    </p>
                  </div>

                  {/* Active Users */}
                  <div className="flex items-center gap-1 text-slate-400 text-sm flex-shrink-0">
                    <Users className="w-4 h-4" />
                    <span>{facility.activeUsers} active</span>
                  </div>

                  {/* Footer Badge */}
                  <div className="flex items-center gap-1 text-slate-500 text-xs font-semibold uppercase tracking-wide flex-shrink-0">
                    <Sparkles className="w-3 h-3 text-amber-500" />
                    BIT SATHY FACILITY
                  </div>

                  {/* Arrow */}
                  <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-slate-500 transition-colors flex-shrink-0" />
                </motion.div>
              )
            ))}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Quick Actions Footer */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-3xl p-8 flex items-center justify-between">
          <div>
            <h3 className="text-white text-2xl font-bold mb-2">Ready to book your session?</h3>
            <p className="text-slate-400">Find available slots and reserve your spot instantly.</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl shadow-lg shadow-emerald-500/25 transition-colors"
          >
            Explore Facilities
          </motion.button>
        </div>
      </section>

      {/* Logout - for testing */}
      <div className="fixed bottom-4 right-4">
        <button
          onClick={logout}
          className="px-4 py-2 bg-slate-800 text-white rounded-xl text-sm font-medium hover:bg-slate-700 transition-colors"
        >
          Logout
        </button>
      </div>
    </div>
  )
}
