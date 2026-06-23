import { createContext, useContext, useState, useCallback } from 'react'

const ToastContext = createContext()

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const addToast = useCallback((message, type = 'info', duration = 3500) => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, message, type }])
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), duration)
  }, [])

  const removeToast = useCallback((id) => setToasts(prev => prev.filter(t => t.id !== id)), [])

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </ToastContext.Provider>
  )
}

function ToastContainer({ toasts, removeToast }) {
  if (!toasts.length) return null
  return (
    <div className="fixed bottom-5 right-5 z-[9999] flex flex-col gap-2">
      {toasts.map(t => (
        <div key={t.id} onClick={() => removeToast(t.id)}
          className={`animate-slide-up flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg cursor-pointer min-w-[280px] max-w-sm text-sm font-medium text-white
            ${t.type === 'success' ? 'bg-emerald-500' : t.type === 'error' ? 'bg-red-500' : t.type === 'warning' ? 'bg-amber-500' : 'bg-primary-600'}`}>
          <span className="flex-1">{t.message}</span>
          <span className="opacity-70 text-xs">✕</span>
        </div>
      ))}
    </div>
  )
}

export const useToast = () => useContext(ToastContext)
