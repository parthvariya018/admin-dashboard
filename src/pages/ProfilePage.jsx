import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { Camera, Save, Mail, Phone, MapPin, Globe, Link2, Briefcase } from 'lucide-react'

export default function ProfilePage() {
  const { user } = useAuth()
  const { addToast } = useToast()
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '+1 (555) 000-0000',
    location: 'San Francisco, CA',
    bio: 'Senior admin managing the platform and ensuring everything runs smoothly.',
    website: 'https://adminpro.com',
    twitter: '@adminpro',
    linkedin: 'linkedin.com/in/adminpro',
  })
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const stats = [
    { label: 'Products', value: '124' },
    { label: 'Users Managed', value: '9,821' },
    { label: 'Tasks Done', value: '342' },
    { label: 'Revenue', value: '$284k' },
  ]

  return (
    <div className="max-w-4xl space-y-5">
      {/* Profile card */}
      <div className="card p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <div className="relative">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500 to-violet-500 flex items-center justify-center text-white text-2xl font-bold">
              {user?.avatar}
            </div>
            <button className="absolute -bottom-1 -right-1 w-7 h-7 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg flex items-center justify-center shadow-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <Camera size={12} className="text-gray-500" />
            </button>
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">{user?.name}</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">{user?.role} · {user?.email}</p>
            <div className="flex flex-wrap gap-4 mt-3">
              {stats.map(s => (
                <div key={s.label} className="text-center">
                  <p className="font-bold text-gray-900 dark:text-white">{s.value}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 card p-5 space-y-4">
          <h3 className="font-semibold text-gray-900 dark:text-white">Personal Information</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Full Name</label>
              <input className="input" value={form.name} onChange={e => set('name', e.target.value)} />
            </div>
            <div>
              <label className="label">Email Address</label>
              <div className="relative">
                <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input className="input pl-9" value={form.email} onChange={e => set('email', e.target.value)} />
              </div>
            </div>
            <div>
              <label className="label">Phone</label>
              <div className="relative">
                <Phone size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input className="input pl-9" value={form.phone} onChange={e => set('phone', e.target.value)} />
              </div>
            </div>
            <div>
              <label className="label">Location</label>
              <div className="relative">
                <MapPin size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input className="input pl-9" value={form.location} onChange={e => set('location', e.target.value)} />
              </div>
            </div>
          </div>
          <div>
            <label className="label">Bio</label>
            <textarea className="input min-h-[80px] resize-none" value={form.bio} onChange={e => set('bio', e.target.value)} />
          </div>
          <button onClick={() => addToast('Profile updated!', 'success')} className="btn-primary">
            <Save size={15} /> Save Changes
          </button>
        </div>

        <div className="card p-5 space-y-4">
          <h3 className="font-semibold text-gray-900 dark:text-white">Social Links</h3>
          {[
            ['website', 'Website', Globe],
            ['twitter', 'Twitter / X', Link2],
            ['linkedin', 'LinkedIn', Briefcase],
          ].map(([k, l, Icon]) => (
            <div key={k}>
              <label className="label">{l}</label>
              <div className="relative">
                <Icon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input className="input pl-9" value={form[k]} onChange={e => set(k, e.target.value)} />
              </div>
            </div>
          ))}

          <div className="pt-2 border-t border-gray-100 dark:border-gray-800">
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Change Password</h4>
            {['Current Password', 'New Password', 'Confirm Password'].map(p => (
              <div key={p} className="mb-3">
                <label className="label">{p}</label>
                <input type="password" className="input" placeholder="••••••••" />
              </div>
            ))}
            <button onClick={() => addToast('Password updated!', 'success')} className="btn-secondary w-full justify-center text-sm">
              Update Password
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
