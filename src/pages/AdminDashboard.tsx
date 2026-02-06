import { motion } from 'framer-motion'
import { Layout, Card } from '../components/ui'
import { 
  ClipboardList, 
  BarChart3, 
  UserPlus, 
  CheckCircle2,
  XCircle,
  Clock,
  TrendingUp,
  Users,
  Calendar,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal
} from 'lucide-react'

const stats = [
  {
    id: 'pending',
    title: 'Pending Requests',
    value: 12,
    change: '+3',
    trend: 'up',
    icon: ClipboardList,
    color: 'from-amber-500 to-orange-500',
    bgColor: 'bg-amber-50',
    textColor: 'text-amber-600'
  },
  {
    id: 'court-usage',
    title: 'Court Usage',
    value: '78%',
    change: '+5%',
    trend: 'up',
    icon: BarChart3,
    color: 'from-blue-600 to-blue-500',
    bgColor: 'bg-blue-50',
    textColor: 'text-blue-600'
  },
  {
    id: 'new-signups',
    title: 'New Signups',
    value: 48,
    change: '+12',
    trend: 'up',
    icon: UserPlus,
    color: 'from-emerald-600 to-emerald-500',
    bgColor: 'bg-emerald-50',
    textColor: 'text-emerald-600'
  },
  {
    id: 'active-users',
    title: 'Active Users',
    value: 234,
    change: '-5',
    trend: 'down',
    icon: Users,
    color: 'from-purple-600 to-purple-500',
    bgColor: 'bg-purple-50',
    textColor: 'text-purple-600'
  }
]

const pendingRequests = [
  {
    id: 1,
    student: 'Rahul Kumar',
    email: 'rahul@bitsathy.ac.in',
    sport: 'Badminton',
    court: 'Court A',
    date: 'Feb 7, 2026',
    time: '4:00 PM - 5:00 PM',
    status: 'pending'
  },
  {
    id: 2,
    student: 'Priya Sharma',
    email: 'priya@bitsathy.ac.in',
    sport: 'Basketball',
    court: 'Main Court',
    date: 'Feb 7, 2026',
    time: '6:00 PM - 7:30 PM',
    status: 'pending'
  },
  {
    id: 3,
    student: 'Amit Patel',
    email: 'amit@bitsathy.ac.in',
    sport: 'Tennis',
    court: 'Tennis Ground',
    date: 'Feb 8, 2026',
    time: '7:00 AM - 8:00 AM',
    status: 'pending'
  },
  {
    id: 4,
    student: 'Sneha Reddy',
    email: 'sneha@bitsathy.ac.in',
    sport: 'Volleyball',
    court: 'Indoor Court',
    date: 'Feb 8, 2026',
    time: '5:00 PM - 6:30 PM',
    status: 'pending'
  }
]

const recentActivity = [
  { id: 1, action: 'Approved', student: 'John Doe', sport: 'Cricket', time: '2 min ago' },
  { id: 2, action: 'New Signup', student: 'Jane Smith', sport: null, time: '15 min ago' },
  { id: 3, action: 'Rejected', student: 'Mike Johnson', sport: 'Football', time: '1 hour ago' },
  { id: 4, action: 'Approved', student: 'Sarah Williams', sport: 'Badminton', time: '2 hours ago' },
  { id: 5, action: 'New Signup', student: 'Tom Brown', sport: null, time: '3 hours ago' }
]

const courtUsageData = [
  { name: 'Badminton', usage: 92, color: 'bg-blue-500' },
  { name: 'Basketball', usage: 78, color: 'bg-emerald-500' },
  { name: 'Tennis', usage: 65, color: 'bg-amber-500' },
  { name: 'Cricket', usage: 85, color: 'bg-purple-500' },
  { name: 'Football', usage: 70, color: 'bg-rose-500' }
]

export default function AdminDashboard() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl sm:text-4xl font-black text-slate-800 mb-2">
            Admin Dashboard
          </h1>
          <p className="text-lg text-slate-500">
            Manage bookings, users, and facility operations
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.id}
              variants={itemVariants}
              whileHover={{ scale: 1.02, y: -2 }}
              className="cursor-pointer"
            >
              <Card className="p-6 hover:shadow-2xl transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} shadow-lg`}>
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className={`flex items-center gap-1 text-sm font-semibold ${
                    stat.trend === 'up' ? 'text-emerald-600' : 'text-red-500'
                  }`}>
                    {stat.change}
                    {stat.trend === 'up' ? (
                      <ArrowUpRight className="w-4 h-4" />
                    ) : (
                      <ArrowDownRight className="w-4 h-4" />
                    )}
                  </div>
                </div>
                <p className="text-3xl font-bold text-slate-800 mb-1">{stat.value}</p>
                <p className="text-sm text-slate-500">{stat.title}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Pending Requests */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                <ClipboardList className="w-5 h-5 text-blue-600" />
                Pending Requests
              </h2>
              <button className="text-blue-600 font-semibold text-sm hover:text-blue-700">
                View All
              </button>
            </div>
            <Card className="overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-blue-50 border-b border-blue-100">
                    <tr>
                      <th className="text-left py-4 px-6 text-sm font-semibold text-slate-600">Student</th>
                      <th className="text-left py-4 px-6 text-sm font-semibold text-slate-600">Sport</th>
                      <th className="text-left py-4 px-6 text-sm font-semibold text-slate-600 hidden md:table-cell">Date & Time</th>
                      <th className="text-right py-4 px-6 text-sm font-semibold text-slate-600">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-blue-50">
                    {pendingRequests.map((request, index) => (
                      <motion.tr
                        key={request.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 + index * 0.1 }}
                        className="hover:bg-blue-50/50 transition-colors"
                      >
                        <td className="py-4 px-6">
                          <div>
                            <p className="font-semibold text-slate-800">{request.student}</p>
                            <p className="text-sm text-slate-500">{request.email}</p>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                            {request.sport}
                          </span>
                        </td>
                        <td className="py-4 px-6 hidden md:table-cell">
                          <div className="flex items-center gap-2 text-sm text-slate-600">
                            <Calendar className="w-4 h-4" />
                            <span>{request.date}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-slate-500 mt-1">
                            <Clock className="w-4 h-4" />
                            <span>{request.time}</span>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center justify-end gap-2">
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.95 }}
                              className="p-2 rounded-lg bg-emerald-100 text-emerald-600 hover:bg-emerald-200 transition-colors"
                              aria-label="Approve request"
                            >
                              <CheckCircle2 className="w-5 h-5" />
                            </motion.button>
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.95 }}
                              className="p-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition-colors"
                              aria-label="Reject request"
                            >
                              <XCircle className="w-5 h-5" />
                            </motion.button>
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.95 }}
                              className="p-2 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors"
                              aria-label="More options"
                            >
                              <MoreHorizontal className="w-5 h-5" />
                            </motion.button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </motion.div>

          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2 mb-4">
              <Activity className="w-5 h-5 text-blue-600" />
              Recent Activity
            </h2>
            <Card className="p-5">
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <motion.div
                    key={activity.id}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.05 }}
                    className="flex items-start gap-3"
                  >
                    <div className={`p-2 rounded-lg ${
                      activity.action === 'Approved' 
                        ? 'bg-emerald-100 text-emerald-600' 
                        : activity.action === 'Rejected'
                          ? 'bg-red-100 text-red-600'
                          : 'bg-blue-100 text-blue-600'
                    }`}>
                      {activity.action === 'Approved' ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : activity.action === 'Rejected' ? (
                        <XCircle className="w-4 h-4" />
                      ) : (
                        <UserPlus className="w-4 h-4" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-slate-800">
                        <span className="font-semibold">{activity.student}</span>
                        {activity.sport && (
                          <span className="text-slate-500"> - {activity.sport}</span>
                        )}
                      </p>
                      <p className="text-xs text-slate-400">{activity.time}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Court Usage Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8"
        >
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            Court Usage Analytics
          </h2>
          <Card className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              {courtUsageData.map((court, index) => (
                <motion.div
                  key={court.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="relative w-20 h-20 mx-auto mb-3">
                    <svg className="w-20 h-20 transform -rotate-90">
                      <circle
                        cx="40"
                        cy="40"
                        r="35"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="none"
                        className="text-blue-50"
                      />
                      <circle
                        cx="40"
                        cy="40"
                        r="35"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="none"
                        strokeDasharray={`${court.usage * 2.2} 220`}
                        strokeLinecap="round"
                        className={court.color}
                      />
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center text-lg font-bold text-slate-800">
                      {court.usage}%
                    </span>
                  </div>
                  <p className="font-semibold text-slate-700">{court.name}</p>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </Layout>
  )
}
