import { AnimatePresence, m } from 'framer-motion'
import { useToast } from '../lib/toast'

export function Toast() {
  const toast = useToast()
  return (
    <div className="toast-host" role="status" aria-live="polite">
      <AnimatePresence>
        {toast && (
          <m.div
            key={toast.id}
            className="toast"
            initial={{ y: 30, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
          >
            {toast.message}
          </m.div>
        )}
      </AnimatePresence>
    </div>
  )
}
