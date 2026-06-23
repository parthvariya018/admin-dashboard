import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard, Users, ShoppingBag, BarChart3,
  Settings, UserCircle, ChevronLeft, Zap
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import clsx from 'clsx'

const navItems = [
  { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/users',     icon: Users,           label: 'Users'     },
  { path: '/products',  icon: ShoppingBag,     label: 'Products'  },
  { path: '/analytics', icon: BarChart3,       label: 'Analytics' },
  { path: '/settings',  icon: Settings,        label: 'Settings'  },
  { path: '/profile',   icon: UserCircle,      label: 'Profile'   },
]

export default function Sidebar({ collapsed, setCollapsed }) {
  const { user } = useAuth()

  return (
    <aside className={clsx(
      'fixed top-0 left-0 h-screen bg-white dark:bg-gray-900 border-r border-gray-100 dark:border-gray-800 flex flex-col z-40 transition-all duration-300 ease-in-out',
      collapsed ? 'w-16' : 'w-60'
    )}>
      {/* ── Logo ─────────────────────────────────── */}
      <div className="flex items-center justify-between h-16 px-4 border-b border-gray-100 dark:border-gray-800 flex-shrink-0">
        <div className={clsx('flex items-center gap-2 overflow-hidden transition-all duration-300', collapsed ? 'w-0 opacity-0' : 'w-auto opacity-100')}>
          <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-violet-600 rounded-lg flex items-center justify-center shadow-md shadow-primary-500/30 flex-shrink-0 animate-float">
            <Zap size={15} className="text-white" />
          </div>
          <span className="font-bold text-gray-900 dark:text-white text-base whitespace-nowrap">AdminPro</span>
        </div>

        {collapsed && (
          <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-violet-600 rounded-lg flex items-center justify-center shadow-md shadow-primary-500/30 mx-auto">
            <Zap size={15} className="text-white" />
          </div>
        )}

        {!collapsed && (
          <button
            onClick={() => setCollapsed(true)}
            className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-all duration-200 hover:rotate-180 flex-shrink-0"
          >
            <ChevronLeft size={16} />
          </button>
        )}
      </div>

      {/* ── Nav ──────────────────────────────────── */}
      <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
        {navItems.map(({ path, icon: Icon, label }, idx) => (
          <NavLink
            key={path}
            to={path}
            style={{ animationDelay: `${idx * 50}ms` }}
            className={({ isActive }) => clsx(
              'sidebar-link relative overflow-hidden animate-slide-in',
              isActive
                ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 font-semibold'
                : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100',
              collapsed && 'justify-center px-0'
            )}
          >
            {({ isActive }) => (
              <>
                {/* Active left-bar indicator */}
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-primary-500 rounded-r-full" />
                )}
                {/* Icon with subtle bounce on active */}
                <Icon
                  size={18}
                  className={clsx('flex-shrink-0 transition-transform duration-200', isActive && 'scale-110')}
                />
                {!collapsed && (
                  <span className="truncate transition-all duration-200">{label}</span>
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* ── User footer ──────────────────────────── */}
      <div className={clsx(
        'p-3 border-t border-gray-100 dark:border-gray-800',
        collapsed && 'flex justify-center'
      )}>
        {collapsed ? (
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-violet-500 flex items-center justify-center text-white text-xs font-bold shadow-sm">
            {user?.avatar}
          </div>
        ) : (
          <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 cursor-pointer">
            <div className="relative flex-shrink-0">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-violet-500 flex items-center justify-center text-white text-xs font-bold shadow-sm">
                {user?.avatar}
              </div>
              {/* Online dot */}
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-white dark:border-gray-900" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{user?.name}</p>
              <p className="text-xs text-gray-400 truncate">{user?.role}</p>
            </div>
          </div>
        )}
      </div>

      {/* ── Expand toggle when collapsed ─────────── */}
      {collapsed && (
        <button
          onClick={() => setCollapsed(false)}
          className="p-3 flex justify-center text-gray-400 hover:text-primary-500 transition-colors duration-200 border-t border-gray-100 dark:border-gray-800"
        >
          <ChevronLeft size={16} className="rotate-180" />
        </button>
      )}
    </aside>
  )
}
