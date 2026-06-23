import { useState, useRef, useEffect } from 'react'
import { Bell, Search, Moon, Sun, Menu, LogOut, X, ShoppingCart, Users, AlertTriangle, Star, Package } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { useNavigate } from 'react-router-dom'
import { notifications } from '../../data/mockData'

const typeIcon = {
  order:   { icon: ShoppingCart,   bg: 'bg-indigo-100 dark:bg-indigo-900/30',  text: 'text-indigo-600 dark:text-indigo-400'  },
  user:    { icon: Users,          bg: 'bg-violet-100 dark:bg-violet-900/30',  text: 'text-violet-600 dark:text-violet-400'  },
  warning: { icon: AlertTriangle,  bg: 'bg-amber-100  dark:bg-amber-900/30',   text: 'text-amber-600  dark:text-amber-400'   },
  review:  { icon: Star,           bg: 'bg-cyan-100   dark:bg-cyan-900/30',    text: 'text-cyan-600   dark:text-cyan-400'    },
  product: { icon: Package,        bg: 'bg-emerald-100 dark:bg-emerald-900/30',text: 'text-emerald-600 dark:text-emerald-400'},
}

export default function Navbar({ collapsed, setCollapsed, pageTitle }) {
  const { theme, toggleTheme } = useTheme()
  const { logout, user } = useAuth()
  const { addToast } = useToast()
  const navigate = useNavigate()

  const [notifOpen, setNotifOpen] = useState(false)
  const [notifs, setNotifs] = useState(notifications)
  const notifRef = useRef(null)

  const unread = notifs.filter(n => !n.read).length

  // close on outside click
  useEffect(() => {
    const handler = (e) => { if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const markAllRead = () => setNotifs(prev => prev.map(n => ({ ...n, read: true })))

  const handleLogout = () => {
    logout()
    addToast('Logged out successfully', 'success')
    navigate('/login')
  }

  return (
    <header
      className="fixed top-0 right-0 z-30 h-16 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 flex items-center px-4 gap-4 transition-all duration-300"
      style={{ left: collapsed ? '64px' : '240px' }}
    >
      {/* Mobile menu toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 transition-colors lg:hidden"
      >
        <Menu size={18} />
      </button>

      {/* Page title */}
      <h1 className="font-semibold text-gray-900 dark:text-white text-lg hidden sm:block animate-fade-in">
        {pageTitle}
      </h1>

      {/* Search */}
      <div className="flex-1 max-w-sm mx-auto hidden md:block">
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Search anything..."
            className="input pl-9 py-1.5 bg-gray-50 dark:bg-gray-800/60 text-sm"
          />
        </div>
      </div>

      <div className="flex items-center gap-1.5 ml-auto">
        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 transition-all duration-200 hover:rotate-12"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setNotifOpen(o => !o)}
            className="relative p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 transition-colors"
          >
            <Bell size={18} className={unread > 0 ? 'animate-pulse-soft' : ''} />
            {unread > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center animate-bounce-in">
                {unread}
              </span>
            )}
          </button>

          {/* Dropdown */}
          {notifOpen && (
            <div className="absolute right-0 top-11 w-80 card shadow-xl shadow-gray-200/60 dark:shadow-gray-950/80 animate-scale-in z-50 overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-gray-800">
                <span className="font-semibold text-sm text-gray-900 dark:text-white">Notifications</span>
                <div className="flex items-center gap-2">
                  {unread > 0 && (
                    <button onClick={markAllRead} className="text-xs text-primary-600 hover:text-primary-700 font-medium">
                      Mark all read
                    </button>
                  )}
                  <button onClick={() => setNotifOpen(false)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                    <X size={14} />
                  </button>
                </div>
              </div>

              <div className="max-h-72 overflow-y-auto divide-y divide-gray-50 dark:divide-gray-800/50">
                {notifs.map((n, i) => {
                  const cfg = typeIcon[n.type] || typeIcon.product
                  const Icon = cfg.icon
                  return (
                    <div
                      key={n.id}
                      onClick={() => setNotifs(prev => prev.map(x => x.id === n.id ? { ...x, read: true } : x))}
                      style={{ animationDelay: `${i * 40}ms` }}
                      className={`flex items-start gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800/50 cursor-pointer transition-colors animate-fade-in ${!n.read ? 'bg-primary-50/30 dark:bg-primary-900/10' : ''}`}
                    >
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${cfg.bg}`}>
                        <Icon size={14} className={cfg.text} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{n.title}</p>
                        <p className="text-xs text-gray-400 truncate mt-0.5">{n.desc}</p>
                        <p className="text-xs text-gray-400 mt-1">{n.time}</p>
                      </div>
                      {!n.read && <span className="w-2 h-2 rounded-full bg-primary-500 flex-shrink-0 mt-1.5" />}
                    </div>
                  )
                })}
              </div>

              <div className="px-4 py-2.5 border-t border-gray-100 dark:border-gray-800 text-center">
                <button className="text-xs text-primary-600 hover:text-primary-700 font-medium">
                  View all notifications
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Avatar */}
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-violet-500 flex items-center justify-center text-white text-xs font-bold cursor-pointer shadow-sm hover:shadow-md hover:scale-105 transition-all duration-200">
          {user?.avatar}
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-400 hover:text-red-500 transition-all duration-200"
        >
          <LogOut size={17} />
        </button>
      </div>
    </header>
  )
}
