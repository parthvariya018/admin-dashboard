import { useState } from 'react'
import { users as initialUsers } from '../data/mockData'
import DataTable from '../components/ui/DataTable'
import SearchBar from '../components/ui/SearchBar'
import Pagination from '../components/ui/Pagination'
import Modal from '../components/ui/Modal'
import Badge from '../components/ui/Badge'
import { useToast } from '../context/ToastContext'
import { Plus, Pencil, Trash2, UserCheck } from 'lucide-react'

const PER_PAGE = 5

const statusVariant = { Active: 'success', Inactive: 'default', Suspended: 'danger' }
const roleVariant = { Admin: 'primary', Editor: 'info', Viewer: 'default' }

const emptyForm = { name: '', email: '', role: 'Viewer', status: 'Active' }

export default function UsersPage() {
  const [data, setData] = useState(initialUsers)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [modal, setModal] = useState(null) // 'add' | 'edit' | 'delete'
  const [selected, setSelected] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const { addToast } = useToast()

  const filtered = data.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  )
  const totalPages = Math.ceil(filtered.length / PER_PAGE)
  const paged = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  const openAdd = () => { setForm(emptyForm); setModal('add') }
  const openEdit = (row) => { setSelected(row); setForm({ name: row.name, email: row.email, role: row.role, status: row.status }); setModal('edit') }
  const openDelete = (row) => { setSelected(row); setModal('delete') }
  const closeModal = () => { setModal(null); setSelected(null) }

  const handleSave = () => {
    if (modal === 'add') {
      const newUser = { ...form, id: Date.now(), avatar: form.name.split(' ').map(n => n[0]).join('').toUpperCase(), joined: new Date().toISOString().split('T')[0], lastLogin: 'Never' }
      setData(prev => [newUser, ...prev])
      addToast('User added successfully', 'success')
    } else {
      setData(prev => prev.map(u => u.id === selected.id ? { ...u, ...form } : u))
      addToast('User updated successfully', 'success')
    }
    closeModal()
  }

  const handleDelete = () => {
    setData(prev => prev.filter(u => u.id !== selected.id))
    addToast('User deleted', 'error')
    closeModal()
  }

  const columns = [
    {
      key: 'name', label: 'User', sortable: true,
      render: (val, row) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-violet-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">{row.avatar}</div>
          <div>
            <p className="font-medium text-gray-900 dark:text-white text-sm">{val}</p>
            <p className="text-xs text-gray-400">{row.email}</p>
          </div>
        </div>
      )
    },
    { key: 'role', label: 'Role', sortable: true, render: v => <Badge variant={roleVariant[v]}>{v}</Badge> },
    { key: 'status', label: 'Status', sortable: true, render: v => <Badge variant={statusVariant[v]}>{v}</Badge> },
    { key: 'joined', label: 'Joined', sortable: true },
    { key: 'lastLogin', label: 'Last Login' },
  ]

  return (
    <div className="space-y-4">
      <div className="card p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <h2 className="font-semibold text-gray-900 dark:text-white">All Users</h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{filtered.length} total users</p>
          </div>
          <div className="flex items-center gap-3">
            <SearchBar value={search} onChange={v => { setSearch(v); setPage(1) }} placeholder="Search users..." />
            <button onClick={openAdd} className="btn-primary whitespace-nowrap">
              <Plus size={16} /> Add User
            </button>
          </div>
        </div>

        <DataTable columns={columns} data={paged}
          actions={row => (
            <>
              <button onClick={() => openEdit(row)} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 hover:text-primary-600 transition-colors"><Pencil size={14} /></button>
              <button onClick={() => openDelete(row)} className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-500 hover:text-red-500 transition-colors"><Trash2 size={14} /></button>
            </>
          )}
        />

        {totalPages > 1 && (
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
            <span className="text-xs text-gray-500 dark:text-gray-400">
              Showing {(page - 1) * PER_PAGE + 1}–{Math.min(page * PER_PAGE, filtered.length)} of {filtered.length}
            </span>
            <Pagination page={page} totalPages={totalPages} onChange={setPage} />
          </div>
        )}
      </div>

      {/* Add / Edit Modal */}
      <Modal isOpen={modal === 'add' || modal === 'edit'} onClose={closeModal}
        title={modal === 'add' ? 'Add New User' : 'Edit User'}>
        <div className="space-y-4">
          {['name', 'email'].map(field => (
            <div key={field}>
              <label className="label capitalize">{field}</label>
              <input className="input" value={form[field]} onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
                placeholder={field === 'email' ? 'user@example.com' : 'Full name'} />
            </div>
          ))}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Role</label>
              <select className="input" value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))}>
                {['Admin', 'Editor', 'Viewer'].map(r => <option key={r}>{r}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Status</label>
              <select className="input" value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
                {['Active', 'Inactive', 'Suspended'].map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button onClick={closeModal} className="btn-secondary">Cancel</button>
            <button onClick={handleSave} className="btn-primary"><UserCheck size={15} /> Save</button>
          </div>
        </div>
      </Modal>

      {/* Delete Modal */}
      <Modal isOpen={modal === 'delete'} onClose={closeModal} title="Delete User" size="sm">
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-5">
          Are you sure you want to delete <strong className="text-gray-900 dark:text-white">{selected?.name}</strong>? This action cannot be undone.
        </p>
        <div className="flex justify-end gap-3">
          <button onClick={closeModal} className="btn-secondary">Cancel</button>
          <button onClick={handleDelete} className="btn-danger"><Trash2 size={15} /> Delete</button>
        </div>
      </Modal>
    </div>
  )
}
