import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { useTheme } from '../context/ThemeContext'
import { Eye, EyeOff, Zap, Sun, Moon, ArrowRight } from 'lucide-react'

export default function LoginPage() {
  const [email, setEmail]     = useState('admin@demo.com')
  const [password, setPassword] = useState('admin123')
  const [showPw, setShowPw]   = useState(false)
  const [loading, setLoading] = useState(false)
  const { login }    = useAuth()
  const { addToast } = useToast()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 900))
    const ok = login(email, password)
    if (ok) {
      addToast('Welcome back! 👋', 'success')
      navigate('/dashboard')
    } else {
      addToast('Invalid credentials. Try admin@demo.com / admin123', 'error')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-4 bg-gray-50 dark:bg-gray-950">

      {/* ── Animated background blobs ── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-primary-400/20 dark:bg-primary-600/10 rounded-full blur-3xl animate-float" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-violet-400/20 dark:bg-violet-600/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-400/10 dark:bg-cyan-600/5 rounded-full blur-3xl animate-pulse-soft" />
      </div>

      {/* ── Theme toggle ── */}
      <button
        onClick={toggleTheme}
        className="fixed top-4 right-4 p-2.5 rounded-xl bg-white dark:bg-gray-800 shadow-md border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-all duration-200 hover:scale-110 z-10"
      >
        {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
      </button>

      <div className="w-full max-w-md relative z-10 animate-slide-up">

        {/* ── Brand ── */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-500 to-violet-600 rounded-2xl shadow-xl shadow-primary-500/30 mb-5 animate-float">
            <Zap size={30} className="text-white" />
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">AdminPro</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1.5">Premium React Admin Dashboard</p>
        </div>

        {/* ── Card ── */}
        <div className="card p-8 shadow-2xl shadow-gray-200/60 dark:shadow-gray-950/80 hover:shadow-gray-300/60 dark:hover:shadow-gray-950/80 transition-shadow duration-300">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Sign in to your account</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Welcome back 👋</p>
          </div>

          {/* Demo credentials hint */}
          <div className="flex items-start gap-2.5 bg-primary-50 dark:bg-primary-900/20 border border-primary-100 dark:border-primary-800/50 rounded-xl p-3.5 mb-6 animate-fade-in">
            <Zap size={14} className="text-primary-500 flex-shrink-0 mt-0.5" />
            <div className="text-xs text-primary-700 dark:text-primary-400">
              <p className="font-semibold mb-0.5">Demo credentials pre-filled</p>
              <p className="text-primary-600/70 dark:text-primary-500/70">admin@demo.com · admin123</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="label">Email address</label>
              <input
                type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="admin@demo.com" required className="input"
                autoComplete="email"
              />
            </div>

            <div>
              <label className="label">Password</label>
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'} value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••" required className="input pr-10"
                  autoComplete="current-password"
                />
                <button
                  type="button" onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
                >
                  {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input type="checkbox" className="rounded border-gray-300 text-primary-600 focus:ring-primary-500" />
                <span className="text-gray-600 dark:text-gray-400">Remember me</span>
              </label>
              <a href="#" className="text-primary-600 hover:text-primary-700 font-medium text-sm hover:underline">
                Forgot password?
              </a>
            </div>

            <button
              type="submit" disabled={loading}
              className="btn-primary w-full justify-center py-2.5 text-sm font-semibold disabled:opacity-60 disabled:cursor-not-allowed mt-2 group"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign in
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Feature badges */}
        <div className="flex items-center justify-center gap-4 mt-6 flex-wrap">
          {['React 18', 'Tailwind CSS', 'Recharts', 'Dark Mode'].map((f, i) => (
            <span
              key={f}
              style={{ animationDelay: `${i * 80}ms` }}
              className="px-3 py-1 bg-white dark:bg-gray-800 rounded-full text-xs text-gray-500 dark:text-gray-400 border border-gray-200 dark:border-gray-700 shadow-sm animate-slide-up"
            >
              {f}
            </span>
          ))}
        </div>

        <p className="text-center text-xs text-gray-400 mt-5">© 2024 AdminPro. All rights reserved.</p>
      </div>
    </div>
  )
}
