import RevenueChart from '../components/charts/RevenueChart'
import UserGrowthChart from '../components/charts/UserGrowthChart'
import TrafficChart from '../components/charts/TrafficChart'
import StatCard from '../components/ui/StatCard'
import { revenueData, userGrowthData, trafficData } from '../data/mockData'

const kpis = [
  { title: 'Avg. Session Duration', value: '4m 32s', change: '+11%', trend: 'up', icon: 'Clock', color: 'indigo' },
  { title: 'Bounce Rate', value: '38.2%', change: '-4.1%', trend: 'up', icon: 'TrendingDown', color: 'emerald' },
  { title: 'Conversion Rate', value: '3.64%', change: '+0.8%', trend: 'up', icon: 'Target', color: 'violet' },
  { title: 'Pages / Session', value: '5.7', change: '+6.3%', trend: 'up', icon: 'FileText', color: 'cyan' },
]

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((k, i) => <StatCard key={i} {...k} />)}
      </div>

      {/* Revenue chart */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">Revenue & Profit</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Full year breakdown</p>
          </div>
          <div className="flex gap-2">
            {['1M', '3M', '6M', '1Y'].map((t, i) => (
              <button key={t} className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${i === 3 ? 'bg-primary-600 text-white' : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400'}`}>{t}</button>
            ))}
          </div>
        </div>
        <RevenueChart data={revenueData} />
      </div>

      {/* User growth + traffic */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="card p-5 lg:col-span-2">
          <div className="mb-4">
            <h3 className="font-semibold text-gray-900 dark:text-white">User Growth</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Monthly new user registrations</p>
          </div>
          <UserGrowthChart data={userGrowthData} />
        </div>

        <div className="card p-5">
          <div className="mb-4">
            <h3 className="font-semibold text-gray-900 dark:text-white">Traffic Channels</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Acquisition breakdown</p>
          </div>
          <TrafficChart data={trafficData} />
          <div className="mt-3 space-y-2">
            {trafficData.map(t => (
              <div key={t.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: t.color }} />
                  <span className="text-gray-600 dark:text-gray-400">{t.name}</span>
                </div>
                <span className="font-medium text-gray-900 dark:text-white">{t.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
