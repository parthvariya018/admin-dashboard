import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Clock } from 'lucide-react'
import StatCard from '../components/ui/StatCard'
import RevenueChart from '../components/charts/RevenueChart'
import TrafficChart from '../components/charts/TrafficChart'
import Badge from '../components/ui/Badge'
import useInView from '../hooks/useInView'
import {
  dashboardStats, revenueData, trafficData,
  recentActivity, orders, teamMembers, topCountries
} from '../data/mockData'

const activityColors = { create: 'success', update: 'info', delete: 'danger', info: 'warning' }
const orderStatus    = { Completed: 'success', Processing: 'info', Refunded: 'warning', Cancelled: 'danger' }

function LiveClock() {
  const [time, setTime] = useState(new Date())
  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(id)
  }, [])
  return (
    <span className="text-xs text-gray-400 tabular-nums flex items-center gap-1">
      <Clock size={11} />
      {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
    </span>
  )
}

function ProgressBar({ percent, color = 'bg-primary-500' }) {
  const { ref, inView } = useInView()
  return (
    <div ref={ref} className="h-1.5 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
      <div
        className={`h-full rounded-full transition-all duration-1000 ease-out ${color}`}
        style={{ width: inView ? `${percent}%` : '0%' }}
      />
    </div>
  )
}

export default function DashboardPage() {
  const { ref: statsRef, inView: statsInView } = useInView()

  return (
    <div className="space-y-6">

      {/* ── Stat cards with stagger delay ─────────────────── */}
      <div ref={statsRef} className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {dashboardStats.map((s, i) => (
          <StatCard key={i} {...s} delay={i * 80} />
        ))}
      </div>

      {/* ── Charts row ────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="card p-5 lg:col-span-2 animate-stagger-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">Revenue Overview</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Monthly revenue vs profit</p>
            </div>
            <div className="flex items-center gap-2">
              <LiveClock />
              <select className="input w-auto text-xs py-1.5">
                <option>This Year</option>
                <option>Last Year</option>
              </select>
            </div>
          </div>
          <RevenueChart data={revenueData} />
        </div>

        <div className="card p-5 animate-stagger-3">
          <div className="mb-2">
            <h3 className="font-semibold text-gray-900 dark:text-white">Traffic Sources</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Visitor acquisition</p>
          </div>
          <TrafficChart data={trafficData} />
        </div>
      </div>

      {/* ── Recent orders + Activity ───────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Orders */}
        <div className="card p-5 lg:col-span-2 animate-stagger-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900 dark:text-white">Recent Orders</h3>
            <Link to="/products" className="text-xs text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1">
              View all <ArrowUpRight size={12} />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-800">
                  {['Order', 'Customer', 'Product', 'Amount', 'Status'].map(h => (
                    <th key={h} className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider py-2 px-2 first:pl-0">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 dark:divide-gray-800/50">
                {orders.slice(0, 6).map((o, i) => (
                  <tr
                    key={o.id}
                    style={{ animationDelay: `${i * 60}ms` }}
                    className="hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors animate-fade-in"
                  >
                    <td className="py-2.5 px-2 first:pl-0 text-xs font-mono text-primary-600 dark:text-primary-400">{o.id}</td>
                    <td className="py-2.5 px-2 text-sm text-gray-700 dark:text-gray-300 whitespace-nowrap">{o.customer}</td>
                    <td className="py-2.5 px-2 text-xs text-gray-500 dark:text-gray-400 max-w-[140px] truncate">{o.product}</td>
                    <td className="py-2.5 px-2 text-sm font-medium text-gray-900 dark:text-white">${o.amount}</td>
                    <td className="py-2.5 px-2">
                      <Badge variant={orderStatus[o.status]}>{o.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Activity feed */}
        <div className="card p-5 animate-stagger-3">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Activity Feed</h3>
          <div className="relative space-y-4">
            {/* Timeline line */}
            <div className="absolute left-3.5 top-0 bottom-0 w-px bg-gray-100 dark:bg-gray-800" />

            {recentActivity.slice(0, 5).map((a, i) => (
              <div
                key={a.id}
                style={{ animationDelay: `${i * 70}ms` }}
                className="flex items-start gap-3 pl-1 animate-slide-up"
              >
                <div className="w-7 h-7 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-[10px] font-bold text-primary-600 dark:text-primary-400 flex-shrink-0 z-10 ring-2 ring-white dark:ring-gray-900">
                  {a.user.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1 min-w-0 pt-0.5">
                  <p className="text-xs text-gray-800 dark:text-gray-200 leading-relaxed">
                    <span className="font-semibold">{a.user.split(' ')[0]}</span>{' '}
                    <span className="text-gray-500 dark:text-gray-400">{a.action}</span>
                  </p>
                  <p className="text-[11px] text-gray-400 mt-0.5">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Team + Top countries ──────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Team */}
        <div className="card p-5 animate-stagger-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900 dark:text-white">Team Performance</h3>
            <Link to="/users" className="text-xs text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1">
              View all <ArrowUpRight size={12} />
            </Link>
          </div>
          <div className="space-y-4">
            {teamMembers.map((m, i) => (
              <div key={m.id} style={{ animationDelay: `${i * 60}ms` }} className="animate-slide-up">
                <div className="flex items-center gap-3 mb-1.5">
                  <div className={`w-7 h-7 rounded-full bg-gradient-to-br ${m.color} flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0`}>
                    {m.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{m.name}</p>
                    <p className="text-xs text-gray-400">{m.role}</p>
                  </div>
                  <span className="text-xs text-gray-500 dark:text-gray-400 tabular-nums">
                    {m.completed}/{m.tasks}
                  </span>
                </div>
                <ProgressBar
                  percent={Math.round((m.completed / m.tasks) * 100)}
                  color={`bg-gradient-to-r ${m.color}`}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Top Countries */}
        <div className="card p-5 animate-stagger-3">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Top Countries</h3>
          <div className="space-y-3">
            {topCountries.map((c, i) => (
              <div key={c.country} style={{ animationDelay: `${i * 60}ms` }} className="animate-slide-up">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-700 dark:text-gray-300">{c.country}</span>
                  <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
                    <span className="font-medium text-gray-900 dark:text-white">${(c.revenue / 1000).toFixed(1)}k</span>
                    <span className="w-10 text-right">{c.percent}%</span>
                  </div>
                </div>
                <ProgressBar percent={c.percent} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
