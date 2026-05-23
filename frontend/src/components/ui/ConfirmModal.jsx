import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, X } from 'lucide-react';
import Button from './Button';

export default function ConfirmModal({
  open,
  title = 'Are you sure?',
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  onConfirm,
  onCancel,
  danger = false,
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-title"
        >
          <button
            type="button"
            className="absolute inset-0 bg-surface-900/50 backdrop-blur-sm"
            onClick={onCancel}
            aria-label="Close dialog"
          />
          <motion.div
            className="relative z-10 w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
            initial={{ scale: 0.95, y: 10 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 10 }}
          >
            <button
              type="button"
              onClick={onCancel}
              className="absolute right-4 top-4 rounded-lg p-1 text-surface-900/50 hover:bg-surface-100"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="flex items-start gap-3">
              <div
                className={`rounded-full p-2 ${danger ? 'bg-red-100 text-red-600' : 'bg-brand-100 text-brand-600'}`}
              >
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <h2 id="confirm-title" className="text-lg font-bold text-surface-900">
                  {title}
                </h2>
                <p className="mt-2 text-sm text-surface-900/70">{message}</p>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <Button variant="secondary" type="button" onClick={onCancel}>
                {cancelLabel}
              </Button>
              <Button variant={danger ? 'danger' : 'primary'} type="button" onClick={onConfirm}>
                {confirmLabel}
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
