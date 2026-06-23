import { TrendingUp, TrendingDown } from 'lucide-react'
import * as Icons from 'lucide-react'
import clsx from 'clsx'
import useCountUp from '../../hooks/useCountUp'
import useInView from '../../hooks/useInView'

const colorMap = {
  indigo:  { wrap: 'bg-indigo-50  dark:bg-indigo-900/20  text-indigo-600  dark:text-indigo-400',  bar: 'bg-indigo-500'  },
  violet:  { wrap: 'bg-violet-50  dark:bg-violet-900/20  text-violet-600  dark:text-violet-400',  bar: 'bg-violet-500'  },
  cyan:    { wrap: 'bg-cyan-50    dark:bg-cyan-900/20    text-cyan-600    dark:text-cyan-400',    bar: 'bg-cyan-500'    },
  emerald: { wrap: 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400', bar: 'bg-emerald-500' },
}

export default function StatCard({ title, value, numericValue, prefix = '', change, trend, icon, color = 'indigo', delay = 0 }) {
  const Icon = Icons[icon] || Icons.Activity
  const isUp = trend === 'up'
  const { ref: countRef, value: counted } = useCountUp(numericValue ?? 0, 1400)
  const { ref: cardRef, inView } = useInView()

  // Format counted number same way as `value` string
  const formatted = prefix === '$'
    ? `$${counted >= 1000 ? (counted / 1000).toFixed(1) + 'k' : counted.toLocaleString()}`
    : counted.toLocaleString()

  return (
    <div
      ref={cardRef}
      style={{ animationDelay: `${delay}ms` }}
      className={clsx(
        'card p-5 hover:shadow-lg hover:shadow-gray-200/60 dark:hover:shadow-gray-950/60 hover:-translate-y-0.5 transition-all duration-300 cursor-default',
        inView ? 'animate-slide-up' : 'opacity-0'
      )}
    >
      <div className="flex items-start justify-between mb-3">
        <div className={clsx('p-3 rounded-xl transition-transform duration-300 hover:scale-110', colorMap[color].wrap)}>
          <Icon size={20} />
        </div>
        <span className={clsx(
          'flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full',
          isUp ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400'
               : 'bg-red-50 dark:bg-red-900/20 text-red-500 dark:text-red-400'
        )}>
          {isUp ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
          {change}
        </span>
      </div>

      <div ref={countRef}>
        <p className="text-2xl font-bold text-gray-900 dark:text-white tabular-nums">{formatted}</p>
        <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mt-0.5">{title}</p>
      </div>

      {/* Subtle bottom progress bar */}
      <div className="mt-3 h-1 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
        <div
          className={clsx('h-full rounded-full transition-all duration-1000 ease-out', colorMap[color].bar)}
          style={{ width: inView ? `${Math.min(Math.abs(parseFloat(change)), 100)}%` : '0%' }}
        />
      </div>
      <p className="text-xs text-gray-400 mt-1.5">vs last month</p>
    </div>
  )
}
