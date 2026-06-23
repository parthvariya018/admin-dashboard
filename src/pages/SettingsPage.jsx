import { useState } from 'react'
import { useToast } from '../context/ToastContext'
import { Bell, Shield, Globe, Palette, Database, Save } from 'lucide-react'

const sections = [
  { id: 'general', label: 'General', icon: Globe },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'appearance', label: 'Appearance', icon: Palette },
  { id: 'data', label: 'Data & Privacy', icon: Database },
]

function Toggle({ checked, onChange }) {
  return (
    <button onClick={() => onChange(!checked)}
      className={`relative w-10 h-5.5 rounded-full transition-colors duration-200 flex-shrink-0 ${checked ? 'bg-primary-600' : 'bg-gray-200 dark:bg-gray-700'}`}
      style={{ height: '22px', width: '40px' }}>
      <span className={`absolute top-0.5 left-0.5 w-4.5 h-4.5 bg-white rounded-full shadow transition-transform duration-200 ${checked ? 'translate-x-[18px]' : ''}`}
        style={{ width: '18px', height: '18px' }} />
    </button>
  )
}

export default function SettingsPage() {
  const [active, setActive] = useState('general')
  const { addToast } = useToast()
  const [settings, setSettings] = useState({
    siteName: 'AdminPro',
    siteUrl: 'https://adminpro.com',
    timezone: 'UTC',
    language: 'English',
    emailNotifs: true,
    pushNotifs: false,
    weeklyReport: true,
    marketingEmails: false,
    twoFactor: false,
    sessionTimeout: '30',
    passwordExpiry: '90',
  })

  const set = (key, val) => setSettings(s => ({ ...s, [key]: val }))
  const save = () => addToast('Settings saved successfully', 'success')

  const renderSection = () => {
    switch (active) {
      case 'general': return (
        <div className="space-y-5">
          <h3 className="font-semibold text-gray-900 dark:text-white">General Settings</h3>
          {[['siteName', 'Site Name'], ['siteUrl', 'Site URL']].map(([k, l]) => (
            <div key={k}>
              <label className="label">{l}</label>
              <input className="input" value={settings[k]} onChange={e => set(k, e.target.value)} />
            </div>
          ))}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Timezone</label>
              <select className="input" value={settings.timezone} onChange={e => set('timezone', e.target.value)}>
                {['UTC', 'US/Eastern', 'US/Pacific', 'Europe/London', 'Asia/Tokyo'].map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Language</label>
              <select className="input" value={settings.language} onChange={e => set('language', e.target.value)}>
                {['English', 'Spanish', 'French', 'German', 'Japanese'].map(l => <option key={l}>{l}</option>)}
              </select>
            </div>
          </div>
        </div>
      )
      case 'notifications': return (
        <div className="space-y-5">
          <h3 className="font-semibold text-gray-900 dark:text-white">Notification Preferences</h3>
          {[
            ['emailNotifs', 'Email Notifications', 'Receive notifications via email'],
            ['pushNotifs', 'Push Notifications', 'Receive browser push notifications'],
            ['weeklyReport', 'Weekly Report', 'Get a summary every Monday'],
            ['marketingEmails', 'Marketing Emails', 'News, tips and product updates'],
          ].map(([k, l, d]) => (
            <div key={k} className="flex items-center justify-between p-4 rounded-xl border border-gray-100 dark:border-gray-800">
              <div>
                <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{l}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{d}</p>
              </div>
              <Toggle checked={settings[k]} onChange={v => set(k, v)} />
            </div>
          ))}
        </div>
      )
      case 'security': return (
        <div className="space-y-5">
          <h3 className="font-semibold text-gray-900 dark:text-white">Security</h3>
          <div className="flex items-center justify-between p-4 rounded-xl border border-gray-100 dark:border-gray-800">
            <div>
              <p className="text-sm font-medium text-gray-800 dark:text-gray-200">Two-Factor Authentication</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Add an extra layer of security</p>
            </div>
            <Toggle checked={settings.twoFactor} onChange={v => set('twoFactor', v)} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[['sessionTimeout', 'Session Timeout (min)'], ['passwordExpiry', 'Password Expiry (days)']].map(([k, l]) => (
              <div key={k}>
                <label className="label">{l}</label>
                <input className="input" type="number" value={settings[k]} onChange={e => set(k, e.target.value)} />
              </div>
            ))}
          </div>
          <div className="pt-2">
            <button className="btn-secondary text-red-500 border-red-200 hover:bg-red-50 dark:hover:bg-red-900/20">
              Revoke All Sessions
            </button>
          </div>
        </div>
      )
      default: return (
        <div className="flex flex-col items-center justify-center py-16 text-gray-400">
          <p className="text-sm">Settings for this section coming soon.</p>
        </div>
      )
    }
  }

  return (
    <div className="card overflow-hidden">
      <div className="flex flex-col md:flex-row">
        {/* Sidebar */}
        <div className="w-full md:w-56 border-b md:border-b-0 md:border-r border-gray-100 dark:border-gray-800 p-4">
          <nav className="space-y-1">
            {sections.map(({ id, label, icon: Icon }) => (
              <button key={id} onClick={() => setActive(id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors text-left
                  ${active === id ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'}`}>
                <Icon size={16} />
                {label}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1 p-6">
          {renderSection()}
          <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-800">
            <button onClick={save} className="btn-primary">
              <Save size={15} /> Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
