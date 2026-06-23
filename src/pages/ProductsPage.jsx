import { useState } from 'react'
import { products as initialProducts } from '../data/mockData'
import DataTable from '../components/ui/DataTable'
import SearchBar from '../components/ui/SearchBar'
import Pagination from '../components/ui/Pagination'
import Modal from '../components/ui/Modal'
import Badge from '../components/ui/Badge'
import { useToast } from '../context/ToastContext'
import { Plus, Pencil, Trash2, Star } from 'lucide-react'

const PER_PAGE = 5
const statusVariant = { Published: 'success', Draft: 'warning', Archived: 'default' }
const emptyForm = { name: '', category: 'Templates', price: '', stock: '', status: 'Draft' }

export default function ProductsPage() {
  const [data, setData] = useState(initialProducts)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [modal, setModal] = useState(null)
  const [selected, setSelected] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const { addToast } = useToast()

  const filtered = data.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  )
  const totalPages = Math.ceil(filtered.length / PER_PAGE)
  const paged = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  const openAdd = () => { setForm(emptyForm); setModal('add') }
  const openEdit = row => { setSelected(row); setForm({ name: row.name, category: row.category, price: row.price, stock: row.stock, status: row.status }); setModal('edit') }
  const openDelete = row => { setSelected(row); setModal('delete') }
  const closeModal = () => { setModal(null); setSelected(null) }

  const handleSave = () => {
    if (modal === 'add') {
      setData(prev => [{ ...form, id: Date.now(), price: parseFloat(form.price), stock: parseInt(form.stock), sales: 0, rating: 0 }, ...prev])
      addToast('Product added successfully', 'success')
    } else {
      setData(prev => prev.map(p => p.id === selected.id ? { ...p, ...form, price: parseFloat(form.price), stock: parseInt(form.stock) } : p))
      addToast('Product updated', 'success')
    }
    closeModal()
  }

  const handleDelete = () => {
    setData(prev => prev.filter(p => p.id !== selected.id))
    addToast('Product deleted', 'error')
    closeModal()
  }

  const columns = [
    { key: 'name', label: 'Product', sortable: true,
      render: (v, row) => (
        <div>
          <p className="font-medium text-gray-900 dark:text-white text-sm">{v}</p>
          <p className="text-xs text-gray-400">{row.category}</p>
        </div>
      )
    },
    { key: 'price', label: 'Price', sortable: true, render: v => `$${v.toFixed(2)}` },
    { key: 'stock', label: 'Stock', sortable: true, render: v => v === 999 ? '∞' : v },
    { key: 'sales', label: 'Sales', sortable: true, render: v => v.toLocaleString() },
    { key: 'rating', label: 'Rating', render: v => v > 0 ? (
      <span className="flex items-center gap-1 text-amber-500 font-medium text-sm">
        <Star size={12} fill="currentColor" />{v}
      </span>
    ) : <span className="text-gray-300 text-sm">—</span> },
    { key: 'status', label: 'Status', sortable: true, render: v => <Badge variant={statusVariant[v]}>{v}</Badge> },
  ]

  return (
    <div className="space-y-4">
      <div className="card p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <h2 className="font-semibold text-gray-900 dark:text-white">Products</h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{filtered.length} total products</p>
          </div>
          <div className="flex items-center gap-3">
            <SearchBar value={search} onChange={v => { setSearch(v); setPage(1) }} placeholder="Search products..." />
            <button onClick={openAdd} className="btn-primary whitespace-nowrap">
              <Plus size={16} /> Add Product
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

      <Modal isOpen={modal === 'add' || modal === 'edit'} onClose={closeModal}
        title={modal === 'add' ? 'Add Product' : 'Edit Product'}>
        <div className="space-y-4">
          <div>
            <label className="label">Product Name</label>
            <input className="input" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Product name" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Category</label>
              <select className="input" value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                {['Templates', 'Components', 'Plugins', 'Assets'].map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Status</label>
              <select className="input" value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
                {['Draft', 'Published', 'Archived'].map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Price ($)</label>
              <input className="input" type="number" step="0.01" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} placeholder="0.00" />
            </div>
            <div>
              <label className="label">Stock</label>
              <input className="input" type="number" value={form.stock} onChange={e => setForm(f => ({ ...f, stock: e.target.value }))} placeholder="999" />
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button onClick={closeModal} className="btn-secondary">Cancel</button>
            <button onClick={handleSave} className="btn-primary">Save</button>
          </div>
        </div>
      </Modal>

      <Modal isOpen={modal === 'delete'} onClose={closeModal} title="Delete Product" size="sm">
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-5">
          Delete <strong className="text-gray-900 dark:text-white">{selected?.name}</strong>? This cannot be undone.
        </p>
        <div className="flex justify-end gap-3">
          <button onClick={closeModal} className="btn-secondary">Cancel</button>
          <button onClick={handleDelete} className="btn-danger"><Trash2 size={15} /> Delete</button>
        </div>
      </Modal>
    </div>
  )
}
